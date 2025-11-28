import { Module } from '@nestjs/common';
import { PaymentListener } from './entrypoint/listener/financial-account.listener';
import { FinancialAccountService } from './app/service/financial-account.service';
import { FinancialAccountController } from './entrypoint/http/financial-account.controller';
import { contracts } from './app/contracts/contracts';
import { UserMongoRepository } from './infra/persistence/mongodb/repositories/user.repository';
import { MongooseModule } from '@nestjs/mongoose';
import {
  UserEntity,
  UserSchema,
} from 'src/shared/infra/persistence/mongodb/schemas/user.schema';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: UserEntity.name, schema: UserSchema }]),
  ],
  providers: [
    FinancialAccountService,
    PaymentListener,
    {
      provide: contracts.repositories.UserRepository,
      useClass: UserMongoRepository,
    },
  ],
  controllers: [FinancialAccountController],
})
export class FinancialAccountModule {}
