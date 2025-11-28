import { INestApplicationContext } from '@nestjs/common';
import { Model } from 'mongoose';
import { Guid } from 'src/shared/domain/value-objects/guid';
import { UserEntity } from 'src/shared/infra/persistence/mongodb/schemas/user.schema';
import { Seeder } from './seeder.interface';
import { ConfigService } from '@nestjs/config';
import { BCryptClient } from 'src/features/user-account/infra/hash/bcrypt-client';

export class UserSeeder implements Seeder {
  constructor(private readonly app: INestApplicationContext) {}
  async run() {
    const configService = this.app.get<ConfigService>(ConfigService);
    const model = this.app.get<Model<UserEntity>>(UserEntity.name + 'Model');
    const passwordHasher = new BCryptClient(configService);

    const seeds: UserEntity[] = [
      {
        id: Guid.generate().toString(),
        balance: 10000,
        email: 'text@example.com',
        name: 'Carlos',
        password: passwordHasher.hash('Testando123'),
      },
      {
        id: Guid.generate().toString(),
        balance: 10000,
        email: 'test@example.com',
        name: 'Roberto',
        password: passwordHasher.hash('Testando123'),
      },
    ];

    for (const s of seeds) {
      const created = await model.create(s);
      await created.save();
    }
  }
}
