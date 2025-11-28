import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import type { Model } from 'mongoose';
import { IntentionEntity } from '../schemas/intention.schema';
import { IntentionRepository } from '../../../../app/contracts/repositories';
import { Intention, IntentionName } from '../../../../domain';

@Injectable()
export class MongoIntentionRepository implements IntentionRepository {
  constructor(
    @InjectModel(IntentionEntity.name)
    private readonly model: Model<IntentionEntity>,
  ) {}

  async save<T extends object>(intention: Intention<T>) {
    const created = new this.model({
      name: intention.name,
      input: intention.input,
    });
    await created.save();
    return intention;
  }

  async get<T extends object>(intentionName: IntentionName) {
    const intention = await this.model.findOne({ name: intentionName }).exec();
    if (!intention) return null;
    return new Intention<T>(
      IntentionName[intention.name as keyof typeof IntentionName],
      intention.input as T,
    );
  }

  async getAll<T extends object>() {
    const intentions = await this.model.find();
    return intentions.map(
      (intention) =>
        new Intention(
          IntentionName[intention.name as keyof typeof IntentionName],
          intention.input as T,
        ),
    );
  }
}
