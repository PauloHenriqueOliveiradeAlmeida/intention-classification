import { ConfigService } from '@nestjs/config';
import { PasswordHasher } from '../../domain/services/password-hasher';
import * as bcrypt from 'bcrypt';
export class BCryptClient implements PasswordHasher {
  constructor(private readonly configService: ConfigService) {}

  hash(password: string): string {
    return bcrypt.hashSync(
      password,
      this.configService.get<number>('BCRYPT_SALT_ROUNDS') ?? 10,
    );
  }

  matches(raw: string, hashed: string): boolean {
    return bcrypt.compareSync(raw, hashed);
  }
}
