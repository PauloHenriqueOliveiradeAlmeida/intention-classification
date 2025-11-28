import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpStatus,
} from '@nestjs/common';
import { Response } from 'express';
import { BaseException } from '../../domain/exceptions/base.exception';
import { ErrorCode } from '../../domain/exceptions/error-code';

@Catch(BaseException)
export class AppExceptionFilter implements ExceptionFilter {
  catch(exception: BaseException, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();

    const status = this.mapCodeToHttpStatus(exception.code);
    const message = exception.message;

    response.status(status).json({
      message,
    });
  }

  private mapCodeToHttpStatus(code: ErrorCode): HttpStatus {
    const codes: Record<ErrorCode, HttpStatus> = {
      [ErrorCode.UNAUTHORIZED]: HttpStatus.UNAUTHORIZED,
      [ErrorCode.INVALID_INPUT]: HttpStatus.UNPROCESSABLE_ENTITY,
      [ErrorCode.NOT_FOUND]: HttpStatus.NOT_FOUND,
      [ErrorCode.SERVER_ERROR]: HttpStatus.INTERNAL_SERVER_ERROR,
    };

    return codes[code] ?? HttpStatus.INTERNAL_SERVER_ERROR;
  }
}
