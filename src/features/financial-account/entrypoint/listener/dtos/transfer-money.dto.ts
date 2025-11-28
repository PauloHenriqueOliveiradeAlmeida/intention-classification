import { IsDefined, IsString } from 'class-validator';

export class transferMoneyDto {
  @IsDefined()
  @IsString()
  to: string;

  @IsDefined()
  amount: string;
}
