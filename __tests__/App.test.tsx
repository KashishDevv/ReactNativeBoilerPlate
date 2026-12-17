/**
 * Runs the real app — navigation, store, RTK Query — against a fake server.
 *
 * @format
 */

import React from 'react';
import ReactTestRenderer, {
  act,
  type ReactTestInstance,
  type ReactTestRenderer as Renderer,
} from 'react-test-renderer';
import { Text } from 'react-native';
import App from '../App';
import { store } from '@/app/store';
import { logout } from '@/features/auth/authSlice';
import { strings } from '@/constants/strings';

const PEOPLE = Array.from({ length: 30 }, (_, i) => ({
  id: i + 1,
  firstName: `First${i + 1}`,
  lastName: `${String.fromCharCode(65 + Math.floor(i / 6))}last${i + 1}`,
  email: `p${i + 1}@example.com`,
  company: { title: 'Engineer', name: 'Acme', department: 'R&D' },
}));

type Server = (url: URL) => { status: number; body: unknown } | 'offline';

const normalServer: Server = url => {
  if (url.pathname === '/auth/login') {
    return {
      status: 200,
      body: { ...PEOPLE[0], accessToken: 'access', refreshToken: 'refresh' },
    };
  }
  if (url.pathname === '/auth/me') {
    return { status: 200, body: PEOPLE[0] };
  }
  if (url.pathname === '/users' || url.pathname === '/users/search') {
    const q = url.searchParams.get('q');
    const skip = Number(url.searchParams.get('skip'));
    const limit = Number(url.searchParams.get('limit'));
    const all = PEOPLE.filter(p => !q || p.firstName.includes(q));
    return {
      status: 200,
      body: { users: all.slice(skip, skip + limit), total: all.length, skip, limit },
    };
  }
  const person = PEOPLE.find(p => url.pathname === `/users/${p.id}`);
  return person ? { status: 200, body: person } : { status: 404, body: {} };
};

let server: Server = normalServer;
let app: Renderer;

const settle = (ms = 0) =>
  act(async () => {
    await new Promise<void>(resolve => setTimeout(resolve, ms));
  });

async function until(check: () => boolean, label: string) {
  for (let i = 0; i < 60; i++) {
    if (check()) {
      return;
    }
    await settle(25);
  }
  throw new Error(`Timed out waiting for: ${label}`);
}

const flatten = (node: unknown): string =>
  Array.isArray(node)
    ? node.map(flatten).join('')
    : typeof node === 'string' || typeof node === 'number'
      ? String(node)
      : React.isValidElement<{ children?: unknown }>(node)
        ? flatten(node.props.children)
        : '';

const hasText = (text: string) =>
  app.root
    .findAllByType(Text)
    .some(node => flatten(node.props.children).includes(text));

const seeText = (text: string) => until(() => hasText(text), `text "${text}"`);

function pressable(label: string): ReactTestInstance | undefined {
  return app.root.findAll(
    n =>
      typeof n.props.onPress === 'function' &&
      (n.props.accessibilityLabel === label || n.props.title === label),
  )[0];
}

async function press(label: string) {
  await until(() => !!pressable(label), `button "${label}"`);
  await act(async () => {
    pressable(label)!.props.onPress({ nativeEvent: {} });
  });
}

async function type(label: string, text: string) {
  const find = () =>
    app.root.findAll(
      n =>
        typeof n.props.onChangeText === 'function' &&
        (n.props.accessibilityLabel === label || n.props.label === label),
    )[0];
  await until(() => !!find(), `input "${label}"`);
  await act(async () => find().props.onChangeText(text));
}

async function signIn() {
  await type(strings.auth.usernameLabel, 'emilys');
  await type(strings.auth.passwordLabel, 'emilyspass');
  await press(strings.auth.loginCta);
  await seeText(strings.users.title);
}

beforeEach(async () => {
  server = normalServer;
  globalThis.fetch = jest.fn(async (request: Request) => {
    const reply = server(new URL(request.url));
    if (reply === 'offline') {
      throw new TypeError('Network request failed');
    }
    return new Response(JSON.stringify(reply.body), {
      status: reply.status,
      headers: { 'Content-Type': 'application/json' },
    });
  }) as unknown as typeof fetch;
  await act(async () => {
    app = ReactTestRenderer.create(<App />);
  });
  await seeText(strings.auth.loginTitle);
});

afterEach(async () => {
  await act(async () => {
    await store.dispatch(logout());
  });
  await act(async () => app.unmount());
});

it('validates the sign-in form before calling the server', async () => {
  await press(strings.auth.loginCta);
  await seeText(strings.validation.usernameRequired);
  await seeText(strings.validation.passwordRequired);
  expect(globalThis.fetch).not.toHaveBeenCalled();
});

it('shows rejected credentials inline and clears them on edit', async () => {
  server = () => ({ status: 400, body: {} });
  await type(strings.auth.usernameLabel, 'emilys');
  await type(strings.auth.passwordLabel, 'wrongpass');
  await press(strings.auth.loginCta);
  await seeText(strings.auth.loginInvalid);
  await type(strings.auth.passwordLabel, 'wrongpass2');
  expect(hasText(strings.auth.loginInvalid)).toBe(false);
});

it('goes from sign-in to the directory, a profile and back', async () => {
  await signIn();
  await seeText('30 people');
  await press('First1 Alast1, Engineer');
  await seeText(strings.detail.department);
  await press(strings.common.back);
  await until(() => !hasText(strings.detail.department), 'profile to close');
});

it('searches, and offers a way out of an empty result', async () => {
  await signIn();
  await seeText('30 people');
  await press(strings.users.searchOpen);
  await type(strings.users.searchPlaceholder, 'zzz');
  await seeText(strings.users.emptySearchTitle);
  await press(strings.users.clearSearch);
  await seeText('30 people');
});

it('explains a failed load and recovers on retry', async () => {
  server = url => (url.pathname === '/users' ? 'offline' : normalServer(url));
  await signIn();
  await seeText(strings.users.errorTitle);
  await seeText('Network unavailable');
  server = normalServer;
  await press(strings.common.retry);
  await seeText('30 people');
});

it('keeps loaded people when the next page fails', async () => {
  server = url =>
    url.searchParams.get('skip') === '25'
      ? { status: 500, body: {} }
      : normalServer(url);
  await signIn();
  await seeText('30 people');
  const list = () =>
    app.root.findAll(n => typeof n.props.onEndReached === 'function')[0];
  await act(async () => list().props.onEndReached());
  await seeText(strings.users.moreError);
  expect(hasText('Alast1')).toBe(true);

  server = normalServer;
  await press(strings.common.retry);
  await until(() => !hasText(strings.users.moreError), 'error to clear');
  expect(
    list().props.data.filter((i: { type: string }) => i.type === 'person'),
  ).toHaveLength(30);
});

it('says when a profile no longer exists', async () => {
  server = url =>
    url.pathname === '/users/1' ? { status: 404, body: {} } : normalServer(url);
  await signIn();
  await press('First1 Alast1, Engineer');
  await seeText(strings.detail.notFoundTitle);
});

it('shows the account and signs out', async () => {
  await signIn();
  await press(strings.tabs.me);
  await seeText('First1 Alast1');
  await press(strings.tabs.more);
  await seeText(strings.settings.about);
  await act(async () => {
    await store.dispatch(logout());
  });
  await seeText(strings.auth.loginTitle);
});
