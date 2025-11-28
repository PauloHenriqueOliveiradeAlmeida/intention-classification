import { IAiModelName } from './ai/aimodel.interface';
import { IntentionRepositoryName } from './repositories';

export const contracts = {
  ai: {
    [IAiModelName]: IAiModelName,
  },
  repositories: {
    [IntentionRepositoryName]: IntentionRepositoryName,
  },
};
