import { User } from 'src/features/financial-account/domain/entities/user';
import { Guid } from 'src/shared/domain/value-objects/guid';

export const UserRepositoryName = 'UserRepository';
export interface UserRepository {
  save(user: User): Promise<User>;
  getById(userId: Guid): Promise<User | null>;
  getByName(name: string): Promise<User | null>;
  getAll(): Promise<User[]>;
}
