export class BaseException extends Error {
  public readonly code: number;
  constructor(
    code: number,
    message?: string,
    defaultMessage = 'Erro inesperado',
  ) {
    super(message ?? defaultMessage);
    this.code = code;
    Object.setPrototypeOf(this, new.target.prototype);
  }
}
