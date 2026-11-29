import schema from '../../ml/schema/nlu_schema.json';

export type IntentId = (typeof schema.intents)[number]['id'];
export type SlotName = (typeof schema.slots)[number];

export interface NluResult {
  intent: IntentId;
  confidence: number;
  /** Slot values are spans copied from the utterance, not resolved values. */
  slots: Partial<Record<SlotName, string>>;
  engine: 'tflite' | 'rules';
}

/** Parses text into an intent and slots. It never performs the action itself. */
export interface NluEngine {
  parse(utterance: string): Promise<NluResult>;
}

export const nluSchema = schema;
