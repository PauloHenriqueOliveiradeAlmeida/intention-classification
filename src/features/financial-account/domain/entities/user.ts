import { Guid } from 'src/shared/domain/value-objects/guid';
import { Currency } from '../value-objects/currency';
import { UnauthorizedException } from 'src/shared/domain/exceptions/unauthorized.exception';

export class User {
  constructor(
    public readonly id: Guid,
    public readonly name: string,
    private _balance: Currency,
  ) {}

  get balance(): Currency {
    return this._balance;
  }
  addFunds(amount: Currency) {
    this._balance = this._balance.add(amount);
  }

  removeFunds(amount: Currency) {
    if (this._balance.lessThan(amount))
      throw new UnauthorizedException('Usuário não possui fundos suficientes');
    this._balance = this._balance.sub(amount);
  }

  equals(other: User): boolean {
    return this.id.equals(other.id);
  }
}
