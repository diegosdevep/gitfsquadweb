import { Gift } from 'lucide-react';

function GroupIcon({ emoji, size = 22 }) {
  return emoji ? emoji : <Gift size={size} strokeWidth={2} />;
}

export default GroupIcon;
