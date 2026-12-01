import { describe, expect, it } from "vitest";
import en from "../../messages/en.json";
import fr from "../../messages/fr.json";

// Replaces tests/I18nTest.php: both locales must stay in sync.
const locales = { fr, en } as Record<string, Record<string, string>>;

const placeholders = (message: string) =>
  [...message.matchAll(/\{(\w+)/g)].map((m) => m[1]).sort();
const tags = (message: string) =>
  [...message.matchAll(/<(\w+)>/g)].map((m) => m[1]).sort();

describe("messages", () => {
  it("fr and en have the same keys", () => {
    expect(Object.keys(en).sort()).toEqual(Object.keys(fr).sort());
  });

  it.each(Object.entries(locales))("%s has no empty message", (_, messages) => {
    const empty = Object.entries(messages).filter(([, value]) => !value.trim());
    expect(empty).toEqual([]);
  });

  it.each(Object.keys(fr))(
    "%s uses the same placeholders and tags in fr and en",
    (key) => {
      const frMessage = (fr as Record<string, string>)[key];
      const enMessage = (en as Record<string, string>)[key];
      expect(placeholders(enMessage)).toEqual(placeholders(frMessage));
      expect(tags(enMessage)).toEqual(tags(frMessage));
    },
  );
});
