import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Request } from 'express';
import { Observable } from 'rxjs';

type TokenPayload = { sub: string };
type RequestWithUserId = Request & { userId: string };

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(private readonly jwtService: JwtService) {}
  canActivate(
    context: ExecutionContext,
  ): boolean | Promise<boolean> | Observable<boolean> {
    const request: RequestWithUserId = context.switchToHttp().getRequest();

    const [, token = ''] = request.headers.authorization?.split(' ') ?? [];

    try {
      const payload: TokenPayload = this.jwtService.verify(token, {});

      request.userId = payload.sub;

      return true;
    } catch {
      return false;
    }
  }
}
