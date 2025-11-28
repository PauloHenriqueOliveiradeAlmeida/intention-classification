import { Inject, Injectable } from '@nestjs/common';
import { contracts } from '../contracts/contracts';
import type { UserRepository } from '../contracts/repositories/user.repository';
import { Email } from '../../domain/value-objects/email';
import { JwtService } from '@nestjs/jwt';
import { NotFoundException } from '../../../../shared/domain/exceptions/not-found.exception';
import { InvalidInputException } from 'src/shared/domain/exceptions/invalid-input.exception';

@Injectable()
export class UserAccountService {
  constructor(
    @Inject(contracts.repositories.UserRepository)
    private readonly userRepository: UserRepository,
    private readonly jwtService: JwtService,
  ) {}

  async login(email: Email, password: string) {
    const user = await this.userRepository.getByEmail(email);
    if (!user)
      throw new NotFoundException(
        `Usuário com email ${email.toString()} não encontrado`,
      );

    if (!user.isValidPassword(password))
      throw new InvalidInputException('Senha inválida');

    const token = this.jwtService.sign({
      sub: user.id.toString(),
    });

    return token;
  }
}
