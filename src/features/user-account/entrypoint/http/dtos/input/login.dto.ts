import { IsDefined, IsString, Length } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class LoginDto {
  @ApiProperty({ example: 'user@example.com', description: 'User email' })
  @IsString({ message: 'Email deve ser uma string' })
  @IsDefined({ message: 'Email é obrigatório' })
  @Length(5, 255, { message: 'Email deve ter entre 5 e 255 caracteres' })
  email: string;

  @ApiProperty({ example: 'strongPa$$w0rd', description: 'User password' })
  @IsString({ message: 'Senha deve ser uma string' })
  @IsDefined({ message: 'Senha é obrigatória' })
  @Length(8, 128, { message: 'Senha deve ter entre 8 e 128 caracteres' })
  password: string;
}
