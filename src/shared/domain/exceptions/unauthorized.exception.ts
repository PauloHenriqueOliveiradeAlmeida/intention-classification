import { BaseException } from './base.exception';
import { ErrorCode } from './error-code';

export class UnauthorizedException extends BaseException {
  constructor(message?: string) {
    super(ErrorCode.UNAUTHORIZED, message ?? 'Acesso não autorizado');
  }
}
