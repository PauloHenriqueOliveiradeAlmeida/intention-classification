import { Intention } from 'src/features/chat/domain';

export const IAiModelName = 'IAiModel';

export interface IAiModel<T extends object> {
  getIntention(messages: string[]): Promise<Intention<T>>;
}
