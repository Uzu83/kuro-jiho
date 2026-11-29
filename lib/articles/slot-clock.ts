import { ARTICLE_SLOTS, type ArticleSlot } from "@/lib/article-schema";
import { formatCalendarDate, jstDate } from "@/lib/kuro/dates";

const SLOT_CLOCK: Record<ArticleSlot, string> = {
  "07": "7時",
  "12": "12時",
  "17": "17時",
  "20": "20時",
};

export function slotClock(slot: ArticleSlot): string {
  return SLOT_CLOCK[slot];
}

/** 公開の暦日と枠時刻。例: 「2026年12月1日 7時」 */
export function formatPublishedSlotLabel(publishedAt: string, slot: string): string | null {
  if (!(ARTICLE_SLOTS as readonly string[]).includes(slot)) {
    return null;
  }
  const date = new Date(publishedAt);
  if (Number.isNaN(date.getTime())) {
    return null;
  }
  return `${formatCalendarDate(jstDate(date))} ${slotClock(slot as ArticleSlot)}`;
}
