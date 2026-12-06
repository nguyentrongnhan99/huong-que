import { permanentRedirect } from 'next/navigation';

export default function Refill() {
  permanentRedirect('/about#gallery-gom');
}
