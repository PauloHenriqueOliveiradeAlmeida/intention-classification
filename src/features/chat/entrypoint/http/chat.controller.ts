import {
  Body,
  Controller,
  HttpCode,
  HttpStatus,
  Post,
  UseGuards,
} from '@nestjs/common';
import { ChatService } from '../../app/service/chat.service';
import { ActionDto } from './dtos/input/action.dto';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { AuthGuard } from 'src/shared/entrypoint/guards/auth.guard';
import { Guid } from 'src/shared/domain/value-objects/guid';
import { UserId } from 'src/shared/entrypoint/decorators/user-id.decorator';

@ApiTags('Chat')
@ApiBearerAuth('bearer')
@UseGuards(AuthGuard)
@Controller()
export class ChatController<T extends object> {
  constructor(private readonly chatService: ChatService<T>) {}

  @Post('action')
  @ApiOperation({ summary: 'Execute an action based on a user message' })
  @ApiResponse({ status: 200, description: 'Action executed successfully' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @HttpCode(HttpStatus.OK)
  async action(@UserId() userId: Guid, @Body() action: ActionDto) {
    const result = await this.chatService.callAction(action.message, userId);
    return result;
  }
}
