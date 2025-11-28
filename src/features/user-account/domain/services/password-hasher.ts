export const PasswordHasherName = 'PasswordHasher';
export interface PasswordHasher {
  hash(password: string): string;
  matches(raw: string, hashed: string): boolean;
}
