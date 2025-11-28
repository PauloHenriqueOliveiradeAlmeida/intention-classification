import { BaseException } from 'src/shared/domain/exceptions/base.exception';
import { ErrorCode } from 'src/shared/domain/exceptions/error-code';

export class InvalidEmailException extends BaseException {
  constructor(message?: string) {
    super(ErrorCode.INVALID_INPUT, message ?? 'Formato de email inválido');
  }
}
