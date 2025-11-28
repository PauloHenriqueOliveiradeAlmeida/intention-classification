import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { Guid } from 'src/shared/domain/value-objects/guid';

type RequestWithUserId = { userId: Guid };

export const UserId = createParamDecorator(
  (_data: string, ctx: ExecutionContext) => {
    const request: RequestWithUserId = ctx.switchToHttp().getRequest();

    return request.userId;
  },
);
