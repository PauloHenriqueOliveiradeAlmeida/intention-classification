import { INestApplicationContext } from '@nestjs/common';
import { contracts } from 'src/features/chat/app/contracts/contracts';
import { IntentionRepository } from 'src/features/chat/app/contracts/repositories';
import { Intention, IntentionName } from 'src/features/chat/domain';
import { Seeder } from './seeder.interface';

export class IntentionSeeder implements Seeder {
  constructor(private readonly app: INestApplicationContext) {}
  async run() {
    const repo = this.app.get<IntentionRepository>(
      contracts.repositories.IntentionRepository,
    );

    const seeds: Intention<object>[] = [
      new Intention(IntentionName.TRANSFER_MONEY, {
        from: {
          type: 'string',
          maxLength: 100,
          minLength: 1,
        },
        to: {
          type: 'string',
          maxLength: 100,
          minLength: 1,
        },
        amount: {
          type: 'string',
          minimum: 0,
          currency: 'BRL',
        },
      }),
    ];

    for (const s of seeds) {
      try {
        await repo.save(s);
      } catch (e) {
        console.log(e);
      }
    }
  }
}
