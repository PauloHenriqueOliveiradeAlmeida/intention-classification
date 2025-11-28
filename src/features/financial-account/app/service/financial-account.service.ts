import { Inject, Injectable } from '@nestjs/common';
import { Currency } from '../../domain/value-objects/currency';
import type { UserRepository } from '../contracts/repositories/user.repository';
import { Guid } from 'src/shared/domain/value-objects/guid';
import { contracts } from '../contracts/contracts';
import { NotFoundException } from '../../../../shared/domain/exceptions/not-found.exception';
import { InvalidInputException } from 'src/shared/domain/exceptions/invalid-input.exception';

@Injectable()
export class FinancialAccountService {
  constructor(
    @Inject(contracts.repositories.UserRepository)
    private readonly userRepository: UserRepository,
  ) {}

  async getAccountBalance(userId: Guid) {
    const user = await this.userRepository.getById(userId);
    if (!user) throw new NotFoundException(userId.toString());
    return user.balance;
  }

  async transfer(userId: Guid, to: string, amount: Currency) {
    const fromUser = await this.userRepository.getById(userId);
    if (!fromUser)
      throw new NotFoundException('Usuário remetente não encontrado');

    const toUser = await this.userRepository.getByName(to);
    if (!toUser)
      throw new NotFoundException('Usuário destinatário não encontrado');

    if (fromUser.equals(toUser))
      throw new InvalidInputException(
        'Transferência para si mesmo não permitida',
      );

    fromUser.removeFunds(amount);
    toUser.addFunds(amount);

    await this.userRepository.save(fromUser);
    await this.userRepository.save(toUser);
  }
}
