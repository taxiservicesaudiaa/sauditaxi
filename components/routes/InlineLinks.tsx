import Link from "next/link";
import { getArPathForEnPathLight } from "@/data/translations/ar-index";

/**
 * Renders copy that contains in-sentence links written as [label](/path). On Arabic pages the
 * English path is swapped for its Arabic page when one exists, so links stay in the same language.
 */
export function InlineLinks({ text, ar = false, light = false }: { text: string; ar?: boolean; light?: boolean }) {
  const parts: React.ReactNode[] = [];
  const re = /\[([^\]]+)\]\((\/[^)\s]*)\)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    const href = ar ? getArPathForEnPathLight(m[2]) ?? m[2] : m[2];
    parts.push(
      <Link
        key={m.index}
        href={href}
        className={`font-semibold underline underline-offset-4 ${light ? "text-white decoration-brass hover:text-brass" : "text-midnight decoration-brass/60 hover:text-brass"}`}
      >
        {m[1]}
      </Link>
    );
    last = m.index + m[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts}</>;
}
