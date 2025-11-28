import { Body, Controller, HttpCode, HttpStatus, Post } from '@nestjs/common';
import { LoginDto } from './dtos/input/login.dto';
import { UserAccountService } from '../../app/service/user-account.service';
import { SuccessResponseDto } from 'src/shared/entrypoint/http/dtos/output/success-response.dto';
import { Email } from '../../domain/value-objects/email';
import { ApiBody, ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';

@ApiTags('User Account')
@Controller('user-account')
export class UserAccountController {
  constructor(private readonly userAccountService: UserAccountService) {}

  @Post('login')
  @ApiOperation({ summary: 'Authenticate user and return JWT token' })
  @ApiBody({ type: LoginDto })
  @ApiResponse({
    status: 200,
    description: 'Login successful',
    type: SuccessResponseDto,
  })
  @HttpCode(HttpStatus.OK)
  @ApiResponse({ status: 400, description: 'Validation error' })
  async login(@Body() login: LoginDto) {
    const token = await this.userAccountService.login(
      new Email(login.email),
      login.password,
    );
    return new SuccessResponseDto('Login successful', { token });
  }
}
