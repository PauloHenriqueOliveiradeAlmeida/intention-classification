import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { UserRepository } from 'src/features/financial-account/app/contracts/repositories/user.repository';
import { User } from 'src/features/financial-account/domain/entities/user';
import { Currency } from 'src/features/financial-account/domain/value-objects/currency';
import { Guid } from 'src/shared/domain/value-objects/guid';
import { UserEntity } from 'src/shared/infra/persistence/mongodb/schemas/user.schema';

export class UserMongoRepository implements UserRepository {
  constructor(
    @InjectModel(UserEntity.name)
    private readonly model: Model<UserEntity>,
  ) {}
  async save(user: User): Promise<User> {
    await this.model.findOneAndUpdate(
      {
        id: user.id.toString(),
      },
      {
        name: user.name,
        balance: user.balance.toCents(),
      },
      { upsert: true },
    );

    return new User(user.id, user.name, user.balance);
  }

  async getById(userId: Guid): Promise<User | null> {
    const user = await this.model.findOne({ id: userId.toString() }).exec();
    if (!user) return null;

    return new User(
      new Guid(user.id as string),
      user.name,
      Currency.fromRawString(user.balance.toString()),
    );
  }

  async getByName(name: string): Promise<User | null> {
    const user = await this.model
      .findOne({ name: { $regex: new RegExp(name, 'i') } })
      .exec();
    if (!user) return null;

    return new User(
      new Guid(user.id as string),
      user.name,
      Currency.fromRawString(user.balance.toString()),
    );
  }

  async getAll(): Promise<User[]> {
    const users = await this.model.find().exec();
    return users.map(
      (user) =>
        new User(
          new Guid(user.id as string),
          user.name,
          Currency.fromRawString(user.balance.toString()),
        ),
    );
  }
}
