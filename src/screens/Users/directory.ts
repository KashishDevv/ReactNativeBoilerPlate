import type { User } from '@/types/user';

type RowPosition = 'first' | 'middle' | 'last' | 'only';

export type DirectoryItem =
  | { type: 'letter'; key: string; letter: string }
  | { type: 'person'; key: string; user: User; position: RowPosition };

function sectionLetter(user: User): string {
  const letter = user.lastName.trim().charAt(0).toUpperCase();
  return /\p{L}/u.test(letter) ? letter : '#';
}

/** Flattens people (already sorted by last name) into A–Z grouped rows. */
export function buildDirectory(users: User[]): DirectoryItem[] {
  return users.flatMap((user, i): DirectoryItem[] => {
    const letter = sectionLetter(user);
    const isFirst = i === 0 || sectionLetter(users[i - 1]) !== letter;
    const isLast =
      i === users.length - 1 || sectionLetter(users[i + 1]) !== letter;
    const position = isFirst
      ? isLast
        ? 'only'
        : 'first'
      : isLast
        ? 'last'
        : 'middle';
    const row: DirectoryItem = {
      type: 'person',
      key: `user-${user.id}`,
      user,
      position,
    };
    return isFirst
      ? [{ type: 'letter', key: `letter-${letter}-${user.id}`, letter }, row]
      : [row];
  });
}
