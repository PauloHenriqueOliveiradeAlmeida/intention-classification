import { InvalidInputException } from 'src/shared/domain/exceptions/invalid-input.exception';

export class Currency {
  private constructor(
    private readonly reals: number,
    private readonly cents: number,
  ) {
    if (cents < 0 || cents > 99)
      throw new InvalidInputException('Centavos devem estar entre 0 e 99');

    if (reals < 0) throw new InvalidInputException('Reais devem ser positivos');
  }

  static from(value: string | number): Currency {
    if (typeof value === 'number') return Currency.fromNumber(value);

    if ([',', '.'].includes(value)) return Currency.fromFormattedString(value);
    return Currency.fromRawString(value);
  }

  static fromFormattedString(value: string, separator = ','): Currency {
    const [reals, cents] = value.split(separator);
    return new Currency(+reals, +cents);
  }

  static fromRawString(value: string): Currency {
    const reals = value.slice(0, -2);
    const cents = value.slice(-2);
    return new Currency(+reals, +cents);
  }

  static fromNumber(value: number): Currency {
    const reals = Math.floor(value).toString();
    const cents = Math.round((value % 1) * 100)
      .toString()
      .padStart(2, '0');
    return new Currency(+reals, +cents);
  }

  static fromCents(cents: number): Currency {
    const reals = Math.floor(cents / 100).toString();
    const centsPart = (cents % 100).toString().padStart(2, '0');
    return new Currency(+reals, +centsPart);
  }

  toFormattedString(separator = ','): string {
    return `${this.reals}${separator}${this.cents.toString().padStart(2, '0')}`;
  }

  toDouble(): number {
    return Number(this.reals) + Number(this.cents) / 100;
  }

  toCents(): number {
    return Number(this.reals) * 100 + Number(this.cents);
  }

  add(other: Currency): Currency {
    const totalCents = this.toCents() + other.toCents();
    return Currency.fromCents(totalCents);
  }

  sub(other: Currency): Currency {
    const totalCents = this.toCents() - other.toCents();
    if (totalCents < 0)
      throw new InvalidInputException('Resultado negativo não é permitido');
    return Currency.fromCents(totalCents);
  }

  lessThan(other: Currency): boolean {
    return this.toCents() < other.toCents();
  }

  greaterThan(other: Currency): boolean {
    return this.toCents() > other.toCents();
  }

  equals(other: Currency): boolean {
    return this.toCents() === other.toCents();
  }
}
