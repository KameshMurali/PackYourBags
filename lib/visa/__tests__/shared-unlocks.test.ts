// The shared table of rules that depend on a held visa or a residence permit: how it merges into
// each passport, and what real travellers should see.

import { describe, expect, it } from "vitest";
import {
  checkVisa,
  DATASETS,
  getCountry,
  resolveDestinations,
  resolveRules,
  type CredentialCode,
  type VisaCategory,
} from "@/lib/visa";
import { SHARED_UNLOCKS } from "@/lib/visa/data/shared-unlocks";

type Traveller = { residence?: CredentialCode; visas?: CredentialCode[] };

function look(passport: string, code: string, { residence, visas = [] }: Traveller = {}) {
  const credentials = [...visas, ...(residence ? [residence] : [])];
  const found = resolveDestinations(passport, credentials, { residence: residence ?? "NONE" }).find(
    (d) => d.code === code,
  );
  if (!found) throw new Error(`${passport} has no record for ${code}`);
  return found;
}

describe("shared unlock table", () => {
  it("lists each destination once, by a known country code", () => {
    const codes = SHARED_UNLOCKS.map((e) => e.code);
    expect(codes.filter((c, i) => codes.indexOf(c) !== i)).toEqual([]);
    expect(codes.filter((c) => !getCountry(c))).toEqual([]);
  });

  it("reaches every passport it names", () => {
    const problems: string[] = [];
    for (const entry of SHARED_UNLOCKS) {
      for (const unlock of entry.unlocks) {
        for (const passport of unlock.for) {
          const rule = DATASETS[passport].find((r) => r.code === entry.code);
          if (!rule) problems.push(`${passport}/${entry.code}: no record to attach to`);
          else if (!rule.overrides?.length) problems.push(`${passport}/${entry.code}: unlock missing`);
        }
      }
      for (const record of entry.newRecordFor ?? []) {
        for (const passport of record.for) {
          const count = DATASETS[passport].filter((r) => r.code === entry.code).length;
          if (count !== 1) problems.push(`${passport}/${entry.code}: ${count} records`);
          if (!entry.unlocks.some((u) => u.for.includes(passport))) {
            problems.push(`${passport}/${entry.code}: new record without an unlock`);
          }
        }
      }
    }
    expect(problems).toEqual([]);
  });

  it("never gives one credential the same category twice for a passport and destination", () => {
    const problems: string[] = [];
    for (const [passport, rules] of Object.entries(DATASETS)) {
      for (const rule of rules) {
        const seen = new Set<string>();
        for (const o of rule.overrides ?? []) {
          const keys = [
            ...(o.visas ?? []).map((c) => `visa ${c} ${o.category}`),
            ...(o.residence ?? []).map((c) => `residence ${c} ${o.category}`),
          ];
          for (const key of keys) {
            if (seen.has(key)) problems.push(`${passport}/${rule.code}: ${key}`);
            seen.add(key);
          }
        }
      }
    }
    expect(problems).toEqual([]);
  });

  it("leaves no unfilled placeholder in any note", () => {
    const notes = Object.values(DATASETS).flatMap((rules) =>
      rules.flatMap((r) => [r.note, ...(r.overrides ?? []).map((o) => o.note)]),
    );
    expect(notes.filter((n) => n?.includes("{"))).toEqual([]);
  });
});

describe("what travellers see", () => {
  const cases: Array<[string, string, Traveller, VisaCategory, number | undefined]> = [
    // A UAE residence visa gets any of these passports a visa at Azerbaijan's airports.
    ["US", "AZ", {}, "evisa", 30],
    ["US", "AZ", { residence: "AE" }, "visa-on-arrival", 30],
    ["GB", "AZ", { residence: "AE" }, "visa-on-arrival", 30],
    ["IT", "AZ", { residence: "AE" }, "visa-on-arrival", 30],
    ["IN", "AZ", { residence: "AE" }, "visa-on-arrival", 30],
    ["NG", "AZ", {}, "visa-required", undefined],
    ["EG", "AZ", { residence: "AE" }, "visa-on-arrival", 30],
    // Residence, not a visit visa.
    ["PK", "AZ", { visas: ["AE"] }, "evisa", 30],
    // Pakistan and Georgia: visa-free, where the site used to say e-visa.
    ["PK", "GE", {}, "visa-required", undefined],
    ["PK", "GE", { visas: ["US"] }, "visa-free", 90],
    ["PK", "GE", { residence: "AE" }, "visa-free", 90],
    // Serbia takes a UK visa but not a UK residence permit; Bosnia takes neither.
    ["NG", "RS", { visas: ["UK"] }, "visa-free", 90],
    ["NG", "RS", { residence: "UK" }, "visa-required", undefined],
    ["NG", "BA", { visas: ["UK"] }, "visa-required", undefined],
    ["NG", "BA", { visas: ["SCHENGEN"] }, "visa-free", 30],
    // Costa Rica takes UK residence but not a UK visa.
    ["EG", "CR", { visas: ["UK"] }, "visa-required", undefined],
    ["EG", "CR", { residence: "UK" }, "visa-free", 30],
    // Canada: a green card, not a US visa.
    ["ZA", "CA", { residence: "US" }, "visa-free", undefined],
    ["ZA", "CA", { visas: ["US"] }, "visa-required", undefined],
    // Moldova's exemption covers South Africans only, Armenia's leaves Nigerians out.
    ["ZA", "MD", { visas: ["US"] }, "visa-free", undefined],
    ["ZA", "AM", { residence: "AE" }, "visa-free", 180],
    // Not extended past 31 Dec 2026, so US visas must not unlock North Macedonia.
    ["PK", "MK", { visas: ["US"] }, "visa-required", undefined],
    ["PK", "MK", { visas: ["SCHENGEN"] }, "visa-free", 15],
    // Only the 10-year UAE permit counts in Albania, so UAE residence alone doesn't unlock it.
    ["PK", "AL", { residence: "AE" }, "visa-required", undefined],
    ["ZA", "JP", { residence: "AU" }, "evisa", 90],
    ["ZA", "MA", { residence: "AE" }, "evisa", 30],
    ["EG", "SA", { residence: "AE" }, "evisa", 90],
    ["EG", "SA", { residence: "CA" }, "visa-required", undefined],
    ["IN", "UZ", { visas: ["US"] }, "visa-free", 30],
    ["IN", "UZ", { residence: "US" }, "evisa", undefined],
    // Malaysia's visa-free entry for Indian passports ends on 31 Dec 2026.
    ["IN", "MY", {}, "evisa", undefined],
    // India's foreign ministry no longer lists visa on arrival in Egypt for these visas.
    ["IN", "EG", { visas: ["US"] }, "evisa", undefined],
    ["RU", "ME", { visas: ["CA"] }, "visa-free", 30],
  ];

  it.each(cases)("%s passport to %s with %o: %s", (passport, code, traveller, category, days) => {
    const d = look(passport, code, traveller);
    expect([d.effective, d.effectiveDays]).toEqual([category, days]);
  });

  it("doesn't list Moldova or Armenia unlocks for passports their rules leave out", () => {
    for (const [passport, code] of [["PK", "MD"], ["NG", "MD"], ["EG", "MD"], ["NG", "AM"]]) {
      expect(DATASETS[passport].some((r) => r.code === code), `${passport}/${code}`).toBe(false);
    }
  });
});

describe("the page a result links to", () => {
  it("is the unlock's own source while the unlock applies, and the base source otherwise", () => {
    const base = look("NG", "AZ");
    const unlocked = look("NG", "AZ", { residence: "AE" });
    expect(base.source).toContain("evisa.gov.az");
    expect(unlocked.source).toContain("mfa.gov.az");
    expect(unlocked.lastReviewed).toBe("2026-12-24");
  });

  it("stays the record's source when an unlock doesn't name one", () => {
    const [d] = resolveRules(
      [
        {
          code: "GE",
          name: "Georgia",
          flag: "🇬🇪",
          region: "Caucasus",
          base: "evisa",
          source: "https://example.gov/base",
          lastReviewed: "2026-10-08",
          overrides: [{ visas: ["US"], category: "visa-free" }],
        },
      ],
      ["US"],
      { residence: "NONE" },
    );
    expect(d.effective).toBe("visa-free");
    expect(d.source).toBe("https://example.gov/base");
    expect(d.lastReviewed).toBe("2026-10-08");
  });

  it("reaches the assistant's answer too", () => {
    const check = checkVisa({ passport: "Nigeria", destination: "Azerbaijan", residence: "AE" });
    expect(check.status === "verified" && check.destination.source).toContain("mfa.gov.az");
  });
});
