import assert from "node:assert/strict";
import { test } from "node:test";
import { getAllPosts, newestFirst } from "../lib/blog";
import { locales } from "../lib/i18n/config";

const post = (slug: string, date: string, order = 0) => ({ slug, date, order });

test("posts are listed newest first, same-day posts by order, other ties by slug", () => {
  const sorted = [
    post("a-older", "2026-01-01"),
    post("b-part-two", "2026-12-02", 2),
    post("c-part-one", "2026-12-02", 1),
    post("d-newest", "2026-12-03"),
    post("e-same-day-no-order", "2026-01-01"),
  ].sort(newestFirst);
  assert.deepEqual(sorted.map((p) => p.slug), ["d-newest", "c-part-one", "b-part-two", "a-older", "e-same-day-no-order"]);
});

test("TCA series: part 1 is listed above part 2 (published the same day) in every locale", async () => {
  for (const locale of locales) {
    const slugs = (await getAllPosts(locale)).map((p) => p.slug);
    const [one, two] = ["tca-for-ai-agents", "tca-ai-agents-in-practice"].map((s) => slugs.indexOf(s));
    assert.ok(one >= 0 && one < two, `${locale}: ${slugs.join(", ")}`);
  }
});
