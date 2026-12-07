import { siteConfig } from "@/config/site";
import { generalMessage, waLink } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./icons";

export default function WhatsAppNumber({
  className = "",
  iconClassName = "h-5 w-5",
}: {
  className?: string;
  iconClassName?: string;
}) {
  return (
    <a
      href={waLink(generalMessage)}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-2 font-semibold hover:underline ${className}`}
    >
      <WhatsAppIcon className={`${iconClassName} shrink-0 text-wa-dark`} />
      <span>{siteConfig.whatsappTampil}</span>
    </a>
  );
}
