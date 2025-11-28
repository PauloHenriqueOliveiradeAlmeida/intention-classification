import { Injectable } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';
import { IntentionName } from 'src/features/chat/domain';
import { transferMoneyDto } from './dtos/transfer-money.dto';
import { FinancialAccountService } from '../../app/service/financial-account.service';
import { UserId } from 'src/shared/entrypoint/decorators/user-id.decorator';
import { Guid } from 'src/shared/domain/value-objects/guid';
import { Currency } from '../../domain/value-objects/currency';

@Injectable()
export class PaymentListener {
  constructor(
    private readonly financialAccountService: FinancialAccountService,
  ) {}

  @OnEvent(IntentionName.TRANSFER_MONEY)
  async transferMoney(@UserId() userId: Guid, transfer: transferMoneyDto) {
    await this.financialAccountService.transfer(
      userId,
      transfer.to,
      Currency.from(transfer.amount),
    );
  }
}
