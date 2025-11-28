import { Intention, IntentionName } from 'src/features/chat/domain';

export const IntentionRepositoryName = 'IntentionRepository';

export interface IntentionRepository {
  save<T extends object>(intention: Intention<T>): Promise<Intention<T>>;
  get<T extends object>(
    intentionName: IntentionName,
  ): Promise<Intention<T> | null>;
  getAll<T extends object>(): Promise<Intention<T>[]>;
}
