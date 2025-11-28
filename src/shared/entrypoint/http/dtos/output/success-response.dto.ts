import { ApiProperty } from '@nestjs/swagger';
import { IsDefined, IsString } from 'class-validator';

export class SuccessResponseDto<T> {
  @ApiProperty()
  @IsString()
  @IsDefined()
  message: string;

  @ApiProperty({ required: false })
  data?: T;

  constructor(message: string, data?: T) {
    this.message = message;
    this.data = data;
  }
}
