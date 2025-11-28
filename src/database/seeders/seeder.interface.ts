import { INestApplicationContext } from '@nestjs/common';

export type SeederConstructor = new (app: INestApplicationContext) => Seeder;
export interface Seeder {
  run: () => Promise<void>;
}
