import * as Keychain from 'react-native-keychain';

const SERVICE = 'ReactNativeBoilerPlate.auth';
const TOKEN_USERNAME = 'accessToken';
const REFRESH_USERNAME = 'refreshToken';

export async function setAccessToken(token: string): Promise<void> {
  await Keychain.setGenericPassword(TOKEN_USERNAME, token, {
    service: `${SERVICE}.access`,
    accessible: Keychain.ACCESSIBLE.WHEN_UNLOCKED_THIS_DEVICE_ONLY,
  });
}

export async function getAccessToken(): Promise<string | null> {
  const result = await Keychain.getGenericPassword({
    service: `${SERVICE}.access`,
  });
  if (!result) {
    return null;
  }
  return result.password;
}

export async function setRefreshToken(token: string): Promise<void> {
  await Keychain.setGenericPassword(REFRESH_USERNAME, token, {
    service: `${SERVICE}.refresh`,
    accessible: Keychain.ACCESSIBLE.WHEN_UNLOCKED_THIS_DEVICE_ONLY,
  });
}

export async function getRefreshToken(): Promise<string | null> {
  const result = await Keychain.getGenericPassword({
    service: `${SERVICE}.refresh`,
  });
  if (!result) {
    return null;
  }
  return result.password;
}

export async function setTokens(tokens: {
  accessToken: string;
  refreshToken: string;
}): Promise<void> {
  await setAccessToken(tokens.accessToken);
  await setRefreshToken(tokens.refreshToken);
}

export async function clearTokens(): Promise<void> {
  await Keychain.resetGenericPassword({ service: `${SERVICE}.access` });
  await Keychain.resetGenericPassword({ service: `${SERVICE}.refresh` });
}
