import { Inject, Injectable } from '@nestjs/common';
import { IAiModel } from '../../app/contracts/ai/aimodel.interface';
import { Intention } from '../../domain';
import { GenerativeModel, GoogleGenerativeAI } from '@google/generative-ai';
import type { IntentionRepository } from '../../app/contracts/repositories';
import { contracts } from '../../app/contracts/contracts';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class GeminiClient<T extends object> implements IAiModel<T> {
  private readonly ai: GoogleGenerativeAI;
  private readonly aiModel: GenerativeModel;
  private readonly intentions: Intention<T>[] = [];

  constructor(
    @Inject(contracts.repositories.IntentionRepository)
    private readonly intentionRepository: IntentionRepository,
    config: ConfigService,
  ) {
    this.ai = new GoogleGenerativeAI(
      config.get<string>('GEMINI_API_KEY') ?? '',
    );
    this.aiModel = this.ai.getGenerativeModel({ model: 'gemini-2.5-flash' });
    void this.fillIntentions();
  }
  async getIntention(messages: string[]) {
    const { response } = await this.aiModel.generateContent({
      contents: [
        {
          role: '',
          parts: [
            'Based on the provided schemas, build the most consistent JSON with the prompt that will be provided',
            `Schemas: ${JSON.stringify(this.intentions)}`,
            'Return only the JSON in the response',
            ...messages,
          ].map((text) => ({ text })),
        },
      ],
    });

    const result = JSON.parse(
      response.candidates?.[0].content.parts[0].text
        ?.replaceAll('```', '')
        .replace('json', '') ?? '{}',
    ) as Intention<T>;

    return new Intention(result.name, result.input);
  }

  private async fillIntentions() {
    const savedIntentions = await this.intentionRepository.getAll<T>();
    this.intentions.push(...savedIntentions);
  }
}
