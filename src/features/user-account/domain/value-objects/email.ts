import { InvalidEmailException } from '../exceptions/invalid-email.exception';

export class Email {
  constructor(private readonly value: string) {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))
      throw new InvalidEmailException();
  }

  toString(): string {
    return this.value;
  }
}
