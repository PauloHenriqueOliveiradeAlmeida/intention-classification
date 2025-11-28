import { BaseException } from './base.exception';
import { ErrorCode } from './error-code';

export class NotFoundException extends BaseException {
  constructor(message?: string) {
    super(ErrorCode.NOT_FOUND, message ?? 'Registro não encontrado');
  }
}
