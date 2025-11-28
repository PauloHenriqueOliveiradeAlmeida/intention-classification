import { ApiProperty } from '@nestjs/swagger';
import { IsDefined, IsString, Length } from 'class-validator';

export class ActionDto {
  @ApiProperty({ required: true })
  @IsDefined({ message: 'Mensagem é obrigatório' })
  @IsString({ message: 'Mensagem deve ser uma string' })
  @Length(1, 5000, { message: 'Mensagem deve ter entre 1 e 5000 caracteres' })
  message: string;
}
