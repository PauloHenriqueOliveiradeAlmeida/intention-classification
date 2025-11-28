import { Inject, Injectable } from '@nestjs/common';
import type { IAiModel } from '../contracts/ai/aimodel.interface';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { contracts } from '../contracts/contracts';
import { Guid } from 'src/shared/domain/value-objects/guid';

@Injectable()
export class ChatService<T extends object> {
  constructor(
    private readonly eventEmitter: EventEmitter2,
    @Inject(contracts.ai.IAiModel) private readonly aiModel: IAiModel<T>,
  ) {}

  async callAction(message: string, userId: Guid) {
    const intention = await this.aiModel.getIntention([message]);

    this.eventEmitter.emit(intention.name.toString(), userId, intention.input);
  }
}
