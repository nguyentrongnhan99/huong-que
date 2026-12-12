import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

export type SupportSemanticCandidate = { id: string; text: string };

type Model = {
  vocabulary: ReadonlyMap<string, number>;
  weights: Int8Array;
  candidateVectors: Map<string, Float32Array>;
};

const dimensions = 128;
const rows = 105_879;
const maxTokens = 512;
const maxCachedCandidates = 256;
let pretrainedModel: Promise<Model | null> | undefined;

async function loadModel(): Promise<Model> {
  const [tokenizerFile, weightsFile] = await Promise.all([
    readFile(join(process.cwd(), 'src/lib/support-model-assets/tokenizer.json'), 'utf8'),
    readFile(join(process.cwd(), 'src/lib/support-model-assets/model.safetensors')),
  ]);

  const tokenizer = JSON.parse(tokenizerFile);
  const headerLength = Number(weightsFile.readBigUInt64LE());
  if (headerLength < 1 || headerLength > 1024) throw new Error('Invalid model header');

  const offset = 8 + headerLength;
  const header = JSON.parse(weightsFile.toString('utf8', 8, offset)).embeddings;
  if (tokenizer.model?.type !== 'WordPiece' || header?.dtype !== 'I8' ||
      header.shape[0] !== rows || header.shape[1] !== dimensions ||
      header.data_offsets[0] !== 0 || header.data_offsets[1] !== rows * dimensions ||
      weightsFile.length !== offset + rows * dimensions) {
    throw new Error('Invalid support model assets');
  }

  return {
    vocabulary: new Map<string, number>(Object.entries(tokenizer.model.vocab)),
    weights: new Int8Array(weightsFile.buffer, weightsFile.byteOffset + offset, rows * dimensions),
    candidateVectors: new Map(),
  };
}

function wordPieces(word: string, vocabulary: Model['vocabulary']): number[] {
  if (word.length > 100) return [];

  const pieces: number[] = [];
  let start = 0;
  while (start < word.length) {
    let end = word.length;
    let id: number | undefined;
    while (end > start && id === undefined) {
      const fragment = word.slice(start, end);
      id = vocabulary.get(start === 0 ? fragment : `##${fragment}`);
      if (id === undefined) end--;
    }

    if (id === undefined) return [];
    pieces.push(id);
    start = end;
  }
  return pieces;
}

function embed(text: string, { vocabulary, weights }: Model): Float32Array | null {
  const words = text.slice(0, 4000).toLowerCase().normalize('NFD')
    .replace(/\p{Mn}/gu, '')
    .replace(/[\p{Cc}\p{Cf}]/gu, value => /\s/u.test(value) ? ' ' : '')
    .replace(/([\p{P}\p{Script=Han}\x21-\x2F\x3A-\x40\x5B-\x60\x7B-\x7E])/gu, ' $1 ')
    .trim().split(/\s+/u);

  // These learned vectors use sum pooling followed by unit normalization.
  // The model's global quantization scale cancels during normalization.
  const vector = new Float32Array(dimensions);
  let count = 0;
  for (const word of words) {
    for (const id of wordPieces(word, vocabulary)) {
      if (count === maxTokens) break;
      const row = id * dimensions;
      for (let column = 0; column < dimensions; column++) vector[column] += weights[row + column];
      count++;
    }
    if (count === maxTokens) break;
  }

  const norm = Math.sqrt(vector.reduce((sum, value) => sum + value * value, 0));
  return norm > 0 ? vector.map(value => value / norm) : null;
}

/** Scores local candidate text with learned multilingual embeddings. Cosine scores are not probabilities. */
export async function rankSupportSemantically(query: string, candidates: readonly SupportSemanticCandidate[]) {
  pretrainedModel ??= loadModel().catch(() => {
    console.warn('Local support model could not be loaded');
    return null;
  });
  const model = await pretrainedModel;
  if (!model) return null;

  const queryVector = embed(query, model);
  if (!queryVector) return null;

  return candidates.flatMap(({ id, text }) => {
    const vector = model.candidateVectors.get(text) ?? embed(text, model);
    if (!vector) return [];
    if (model.candidateVectors.size < maxCachedCandidates) model.candidateVectors.set(text, vector);
    const score = vector.reduce((sum, value, index) => sum + value * queryVector[index], 0);
    return [{ id, score }];
  }).sort((first, second) => second.score - first.score);
}
