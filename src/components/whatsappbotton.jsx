
import { MessageCircle } from 'lucide-react';

const SCHOOL_PHONE = '';

export default function WhatsAppButton() {
  if (!SCHOOL_PHONE) return null;

  return (
    <a
      className="whatsapp-button"
      href={`https://wa.me/${SCHOOL_PHONE}`}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with Grace and Mercy School"
    >
      <MessageCircle size={26} />
    </a>
  );
}
