import { validatePassword, validateUsername } from './loginValidation';
import { strings } from '@/constants/strings';

describe('validateUsername', () => {
  it.each([
    ['', strings.validation.usernameRequired],
    ['   ', strings.validation.usernameRequired],
    ['two words', strings.validation.usernameSpaces],
    ['a'.repeat(65), strings.validation.usernameLong],
    ['  emilys  ', undefined],
  ])('%p → %p', (input, expected) => {
    expect(validateUsername(input)).toBe(expected);
  });
});

describe('validatePassword', () => {
  it.each([
    ['', strings.validation.passwordRequired],
    ['short', strings.validation.passwordShort],
    ['a'.repeat(129), strings.validation.passwordLong],
    ['secret', undefined],
  ])('%p → %p', (input, expected) => {
    expect(validatePassword(input)).toBe(expected);
  });

  it('counts spaces instead of trimming them', () => {
    expect(validatePassword('  ab  ')).toBeUndefined();
  });
});
