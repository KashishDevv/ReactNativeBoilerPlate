import { strings } from '@/constants/strings';

export const USERNAME_MAX = 64;
export const PASSWORD_MAX = 128;
const PASSWORD_MIN = 6;

export function validateUsername(username: string): string | undefined {
  const trimmed = username.trim();
  if (!trimmed) {
    return strings.validation.usernameRequired;
  }
  if (/\s/.test(trimmed)) {
    return strings.validation.usernameSpaces;
  }
  if (trimmed.length > USERNAME_MAX) {
    return strings.validation.usernameLong;
  }
  return undefined;
}

/** Passwords are never trimmed: leading and trailing spaces are significant. */
export function validatePassword(password: string): string | undefined {
  if (!password) {
    return strings.validation.passwordRequired;
  }
  if (password.length < PASSWORD_MIN) {
    return strings.validation.passwordShort;
  }
  if (password.length > PASSWORD_MAX) {
    return strings.validation.passwordLong;
  }
  return undefined;
}
