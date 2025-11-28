import { NestFactory } from '@nestjs/core';
import { AppModule } from 'src/app.module';
import { IntentionSeeder } from './intention';
import { SeederConstructor } from './seeder.interface';
import { UserSeeder } from './user';

const seeders: SeederConstructor[] = [IntentionSeeder, UserSeeder];

async function run() {
  const app = await NestFactory.createApplicationContext(AppModule);
  try {
    for (const s of seeders) {
      const seeder = new s(app);
      await seeder.run();
    }
    console.log('Seeding completed.');
  } catch (error) {
    console.error('Seeding failed:', error);
    process.exit(1);
  } finally {
    await app.close();
  }
}

void run();
