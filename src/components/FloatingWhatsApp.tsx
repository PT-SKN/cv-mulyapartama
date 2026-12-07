import { salam, waLink } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./icons";

export default function FloatingWhatsApp() {
  return (
    <a
      href={waLink(`${salam}, saya mau tanya part.`)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat WhatsApp"
      className="fab"
    >
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  );
}
