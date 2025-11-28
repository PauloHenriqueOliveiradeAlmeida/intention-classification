import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import {
  UserEntity,
  UserSchema,
} from 'src/shared/infra/persistence/mongodb/schemas/user.schema';
import { UserAccountService } from './app/service/user-account.service';
import { contracts } from './app/contracts/contracts';
import { UserMongoRepository } from './infra/persistence/mongodb/repositories/user.repository';
import { domainServices } from './domain/services/services';
import { BCryptClient } from './infra/hash/bcrypt-client';
import { UserAccountController } from './entrypoint/http/user-account.controller';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: UserEntity.name, schema: UserSchema }]),
  ],
  providers: [
    UserAccountService,
    {
      provide: contracts.repositories.UserRepository,
      useClass: UserMongoRepository,
    },
    { provide: domainServices.PasswordHasher, useClass: BCryptClient },
  ],
  controllers: [UserAccountController],
})
export class UserAccountModule {}
