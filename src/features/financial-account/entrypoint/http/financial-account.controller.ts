import {
  Controller,
  HttpCode,
  HttpStatus,
  Sse,
  UseGuards,
} from '@nestjs/common';
import { FinancialAccountService } from '../../app/service/financial-account.service';
import { interval, map } from 'rxjs';
import { SuccessResponseDto } from 'src/shared/entrypoint/http/dtos/output/success-response.dto';
import { UserId } from '../../../../shared/entrypoint/decorators/user-id.decorator';
import { Guid } from 'src/shared/domain/value-objects/guid';
import { AuthGuard } from '../../../../shared/entrypoint/guards/auth.guard';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';

@ApiTags('Financial Account')
@ApiBearerAuth('bearer')
@UseGuards(AuthGuard)
@Controller('account')
export class FinancialAccountController {
  constructor(
    private readonly financialAccountService: FinancialAccountService,
  ) {}

  @Sse('balance')
  @ApiOperation({ summary: "Stream user's account balance via SSE" })
  @ApiResponse({
    status: 200,
    description: 'SSE stream of balances',
    type: SuccessResponseDto,
  })
  @HttpCode(HttpStatus.OK)
  async getAccountBalance(@UserId() userId: Guid) {
    const balance =
      await this.financialAccountService.getAccountBalance(userId);
    return interval(100).pipe(
      map(
        () =>
          new SuccessResponseDto('Balance fetched successfully', {
            balance: balance.toFormattedString(),
          }),
      ),
    );
  }
}
