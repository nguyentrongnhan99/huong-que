import type { SupportBlock } from '@/lib/support-content';

export function SupportBlocks({ body }: { body: SupportBlock[] }) {
  return <>{body.map(block => typeof block === 'string'
    ? <p key={block}>{block}</p>
    : <ul key={block[0]}>{block.map(item => <li key={item}>{item}</li>)}</ul>)}</>;
}
