import { User } from 'src/features/user-account/domain/entities/user';
import { Email } from 'src/features/user-account/domain/value-objects/email';

export const UserRepositoryName = 'UserRepository';
export interface UserRepository {
  getByEmail(email: Email): Promise<User | null>;
}
