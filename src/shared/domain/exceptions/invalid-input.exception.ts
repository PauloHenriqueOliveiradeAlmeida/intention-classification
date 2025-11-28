import { BaseException } from './base.exception';
import { ErrorCode } from './error-code';

export class InvalidInputException extends BaseException {
  constructor(message?: string) {
    super(ErrorCode.INVALID_INPUT, message ?? 'Entrada inválida');
  }
}
