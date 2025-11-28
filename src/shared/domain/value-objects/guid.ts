import { InvalidInputException } from '../exceptions/invalid-input.exception';

export class Guid {
  constructor(private readonly value: string) {
    if (
      !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/.test(
        value,
      )
    )
      throw new InvalidInputException('Formato de GUID inválido');
  }

  toString(): string {
    return this.value;
  }

  static generate(): Guid {
    return new Guid(crypto.randomUUID());
  }

  equals(other: Guid): boolean {
    return this.value === other.value;
  }
}
