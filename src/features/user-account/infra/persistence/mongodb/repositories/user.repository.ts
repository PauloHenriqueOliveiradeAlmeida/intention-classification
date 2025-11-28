import { Inject } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import type { UserRepository } from 'src/features/user-account/app/contracts/repositories/user.repository';
import { User } from 'src/features/user-account/domain/entities/user';
import type { PasswordHasher } from 'src/features/user-account/domain/services/password-hasher';
import { domainServices } from 'src/features/user-account/domain/services/services';
import { Email } from 'src/features/user-account/domain/value-objects/email';
import { Guid } from 'src/shared/domain/value-objects/guid';
import { UserEntity } from 'src/shared/infra/persistence/mongodb/schemas/user.schema';

export class UserMongoRepository implements UserRepository {
  constructor(
    @InjectModel(UserEntity.name) private readonly model: Model<UserEntity>,
    @Inject(domainServices.PasswordHasher)
    private readonly passwordHasher: PasswordHasher,
  ) {}

  async getByEmail(email: Email): Promise<User | null> {
    const user = await this.model.findOne({ email });
    if (!user) return null;

    return new User(
      this.passwordHasher,
      new Guid(user.id),
      user.name,
      new Email(user.email),
      user.password,
    );
  }
}
