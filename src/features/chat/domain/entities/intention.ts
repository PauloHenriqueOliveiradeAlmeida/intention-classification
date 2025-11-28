export class Intention<T extends object> {
  constructor(
    public readonly name: IntentionName,
    public readonly input: T,
  ) {}
}

export enum IntentionName {
  TRANSFER_MONEY = 'TRANSFER_MONEY',
}
