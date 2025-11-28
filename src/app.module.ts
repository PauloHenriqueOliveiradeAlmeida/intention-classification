import { Module } from '@nestjs/common';
import { ChatModule } from './features/chat/chat.module';
import { FinancialAccountModule } from './features/financial-account/financial-account.module';
import { MongooseModule } from '@nestjs/mongoose';
import { ConfigModule } from '@nestjs/config';
import { EventEmitterModule } from '@nestjs/event-emitter';
import { JwtModule } from '@nestjs/jwt';
import { UserAccountModule } from './features/user-account/user-account.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    JwtModule.register({
      secret: process.env.JWT_SECRET,
      signOptions: {
        expiresIn: (process.env.JWT_EXPIRES_IN as `${number}`) ?? '1h',
      },
      global: true,
    }),
    EventEmitterModule.forRoot(),
    MongooseModule.forRoot(process.env.MONGODB_URI ?? ''),
    ChatModule,
    FinancialAccountModule,
    UserAccountModule,
  ],
})
export class AppModule {}
