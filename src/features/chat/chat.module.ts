import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ChatController } from './entrypoint/http/chat.controller';
import { ChatService } from './app/service/chat.service';
import {
  IntentionEntity,
  IntentionSchema,
} from './infra/persistence/mongodb/schemas/intention.schema';
import { MongoIntentionRepository } from './infra/persistence/mongodb/repositories/intention.repository';
import { contracts } from './app/contracts/contracts';
import { GeminiClient } from './infra/ai/gemini-client';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: IntentionEntity.name, schema: IntentionSchema },
    ]),
  ],
  controllers: [ChatController],
  providers: [
    ChatService,
    {
      provide: contracts.repositories.IntentionRepository,
      useClass: MongoIntentionRepository,
    },
    { provide: contracts.ai.IAiModel, useClass: GeminiClient },
  ],
})
export class ChatModule {}
