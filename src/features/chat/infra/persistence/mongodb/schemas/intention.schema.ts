import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { IntentionName } from 'src/features/chat/domain';

@Schema({ collection: 'intentions', timestamps: true })
export class IntentionEntity {
  @Prop({ required: true, enum: IntentionName, unique: true })
  name: string;

  @Prop({ type: Object, required: true })
  input: Record<string, any>;

  @Prop()
  createdAt?: Date;

  @Prop()
  updatedAt?: Date;
}

export const IntentionSchema = SchemaFactory.createForClass(IntentionEntity);
