import { useTranslations } from "next-intl";
import { waLink } from "@/data/business";

/** Floating WhatsApp quick-chat button anchored to the bottom-end corner. */
export function WhatsAppFloat() {
  const t = useTranslations("cta");
  return (
    <a
      href={waLink(t("wa"))}
      target="_blank"
      rel="noopener"
      aria-label={`WhatsApp: ${t("wa")}`}
      className="fixed bottom-5 end-5 z-50 flex size-14 items-center justify-center rounded-full bg-[#1f8a4c] text-white shadow-lg transition-transform duration-200 hover:scale-105 hover:bg-[#19723e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-nila"
    >
      <svg aria-hidden="true" viewBox="0 0 24 24" className="size-7 fill-current">
        <path d="M12.04 2a9.93 9.93 0 0 0-8.45 15.16L2 22l4.98-1.56A9.94 9.94 0 1 0 12.04 2Zm5.8 14.07c-.24.68-1.4 1.3-1.94 1.38-.5.08-1.14.11-1.84-.12-.42-.14-.97-.32-1.66-.62-2.92-1.26-4.82-4.2-4.96-4.4-.15-.2-1.19-1.58-1.19-3.02 0-1.44.75-2.15 1.02-2.44.27-.29.59-.36.79-.36h.57c.18 0 .43-.07.67.51.24.59.83 2.02.9 2.17.07.15.12.32.02.52-.1.2-.15.32-.3.49-.15.17-.31.38-.44.51-.15.15-.3.31-.13.61.17.29.77 1.27 1.65 2.06 1.14 1.01 2.1 1.33 2.4 1.48.29.15.46.12.63-.07.17-.2.74-.86.94-1.15.2-.29.4-.24.67-.14.27.1 1.72.81 2.01.96.29.15.49.22.56.34.07.12.07.7-.17 1.38Z" />
      </svg>
    </a>
  );
}
