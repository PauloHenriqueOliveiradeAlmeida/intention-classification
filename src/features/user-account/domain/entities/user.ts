import { Guid } from 'src/shared/domain/value-objects/guid';
import { Email } from '../value-objects/email';
import { PasswordHasher } from '../services/password-hasher';

export class User {
  constructor(
    private readonly passwordHasher: PasswordHasher,
    public readonly id: Guid,
    public readonly name: string,
    public readonly email: Email,
    public readonly hashedPassword: string,
  ) {}

  static fromRawPassword(
    passwordHasher: PasswordHasher,
    id: Guid,
    name: string,
    email: Email,
    password: string,
  ) {
    return new User(
      passwordHasher,
      id,
      name,
      email,
      passwordHasher.hash(password),
    );
  }

  isValidPassword(password: string): boolean {
    return this.passwordHasher.matches(password, this.hashedPassword);
  }
}
