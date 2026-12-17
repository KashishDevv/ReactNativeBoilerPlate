import { buildDirectory } from './directory';
import type { User } from '@/types/user';

const person = (id: number, lastName: string): User => ({
  id,
  firstName: 'Test',
  lastName,
  email: 't@example.com',
});

describe('buildDirectory', () => {
  it('groups people under their last-name initial', () => {
    const items = buildDirectory([
      person(1, 'Adams'),
      person(2, 'Allen'),
      person(3, 'avery'),
      person(4, 'Brown'),
      person(5, '9lives'),
    ]);
    expect(
      items.map(i => (i.type === 'letter' ? i.letter : i.position)),
    ).toEqual(['A', 'first', 'middle', 'last', 'B', 'only', '#', 'only']);
  });

  it('handles an empty list', () => {
    expect(buildDirectory([])).toEqual([]);
  });
});
