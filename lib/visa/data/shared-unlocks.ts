// Easier entry for travellers who hold another country's visa or residence permit.
//
// These rules are set by the destination and apply to many passports at once, so each one is
// written, sourced and dated here a single time and merged into every passport it covers
// (see withSharedUnlocks). To keep them current, re-read one page per destination, not one
// per passport.
//
// Rules for adding one:
// - The source must be an official page of the destination that states the rule.
// - `visas` and `residence` list exactly what that page accepts. If only some holders qualify
//   (a listed profession, a 10-year permit), say so in the note and don't add the unlock.
// - `newRecordFor` adds the destination to passports that have no record of their own for it.
// - A passport file must not repeat an unlock that lives here (shared-unlocks.test.ts checks).

import { flagOf, getCountry } from "../lookup";
import type { DestinationRule, Override, VisaCategory } from "../types";

const R = "2026-12-24";

type Passport = "IN" | "PK" | "PH" | "NG" | "EG" | "GB" | "US" | "IT" | "RU" | "CN" | "ZA";

const CITIZENS: Record<Passport, string> = {
  IN: "Indian",
  PK: "Pakistani",
  PH: "Philippine",
  NG: "Nigerian",
  EG: "Egyptian",
  GB: "British",
  US: "US",
  IT: "Italian",
  RU: "Russian",
  CN: "Chinese",
  ZA: "South African",
};

type BaseRecord = {
  for: readonly Passport[];
  base: VisaCategory;
  days?: number;
  fee?: string;
  processingTime?: string;
  /** `{citizens}` is replaced by the passport's adjective, e.g. "Pakistani". */
  note: string;
  source?: string;
  sourceLabel?: string;
};

export type SharedUnlock = {
  /** ISO code of the destination. Name, flag and region come from the country index. */
  code: string;
  source: string;
  sourceLabel: string;
  lastReviewed: string;
  newRecordFor?: readonly BaseRecord[];
  unlocks: ReadonlyArray<Override & { for: readonly Passport[] }>;
};

const PK_NG_EG_ZA = ["PK", "NG", "EG", "ZA"] as const;
const PK_NG_EG = ["PK", "NG", "EG"] as const;

export const SHARED_UNLOCKS: readonly SharedUnlock[] = [
  // Caucasus and Central Asia
  {
    code: "AZ",
    source: "https://mfa.gov.az/en/category/visa/asan-visa",
    sourceLabel: "Ministry of Foreign Affairs of Azerbaijan — ASAN Visa and airport visas",
    lastReviewed: R,
    newRecordFor: [
      {
        for: ["US", "GB", "IT", "PK", "ZA"],
        base: "evisa",
        days: 30,
        processingTime: "3 working days",
        note: "{citizens} citizens can apply for a single-entry ASAN e-Visa at evisa.gov.az, for a stay of up to 30 days. Only nationalities on the e-visa list are eligible.",
        source: "https://evisa.gov.az/en/countries",
        sourceLabel: "ASAN Visa portal, Azerbaijan — countries eligible for the e-visa",
      },
      {
        for: ["NG"],
        base: "visa-required",
        note: "Nigeria is not on Azerbaijan's e-visa list, so apply for a visa at an Azerbaijani embassy or consulate before you travel.",
        source: "https://evisa.gov.az/en/countries",
        sourceLabel: "ASAN Visa portal, Azerbaijan — countries eligible for the e-visa",
      },
    ],
    unlocks: [
      {
        for: ["US", "GB", "IT", "PK", "ZA", "NG", "EG", "IN"],
        residence: ["AE"],
        category: "visa-on-arrival",
        days: 30,
        note: "UAE residents of any nationality can get a single-entry visa for up to 30 days at Azerbaijan's international airports. Your UAE residence visa must be valid for more than 6 months; carry it with your passport. Airports only, not land borders.",
      },
    ],
  },
  {
    code: "GE",
    source: "https://uae.mfa.gov.ge/en/visa-information",
    sourceLabel:
      "Ministry of Foreign Affairs of Georgia (Government Ordinance No 256); one-year rule for Gulf permits from the Ministry of Internal Affairs, 24 Apr 2025",
    lastReviewed: R,
    newRecordFor: [
      {
        for: ["NG"],
        base: "visa-required",
        note: "Visa required. A Georgian e-Visa needs a Schengen or OECD visa or residence permit, and holders of those can enter visa-free anyway. Otherwise apply at a Georgian embassy or consulate. Tourists need health and accident insurance of at least GEL 30,000.",
        source: "https://www.evisa.gov.ge/geovisa/countries/index.html",
        sourceLabel: "Georgia e-Visa portal (Ministry of Foreign Affairs of Georgia)",
      },
    ],
    unlocks: [
      {
        for: ["PK", "NG"],
        visas: ["US", "UK", "SCHENGEN", "CA", "AU", "JP"],
        residence: ["US", "UK", "SCHENGEN", "CA", "AU", "JP"],
        category: "visa-free",
        days: 90,
        note: "Visa-free for up to 90 days in any 180 with a visa or residence permit of the US, UK, a Schengen state, Canada, Australia, Japan or another listed country, valid on the day you enter. Tourists need health and accident insurance of at least GEL 30,000.",
      },
      {
        for: ["PK", "NG"],
        visas: ["AE"],
        residence: ["AE"],
        category: "visa-free",
        days: 90,
        note: "Visa-free for up to 90 days in any 180. For {citizens} citizens the UAE document must be a residence permit or a multiple-entry visa with at least 1 year of validity left on the day you enter. Tourists need health and accident insurance of at least GEL 30,000.",
      },
    ],
  },
  {
    code: "AM",
    source:
      "https://www.mfa.am/filemanager/consular/visa/2025/2026-06-30-LIST-OF-COUNTRIES-TEMPORARY-VISA-EXEMPTION.pdf",
    sourceLabel:
      "Ministry of Foreign Affairs of Armenia — temporary visa exemption list; conditions at mfa.am/en/visa",
    lastReviewed: R,
    newRecordFor: [
      {
        for: ["ZA"],
        base: "evisa",
        note: "South Africa is not on Armenia's list of nationalities that can only apply at an Armenian mission with an invitation, so apply for an e-Visa at evisa.mfa.am. A temporary exemption (1 July 2026 to 1 July 2027) lets South Africans with certain residence permits enter without a visa.",
      },
    ],
    unlocks: [
      {
        for: ["ZA"],
        residence: ["AE", "US", "SCHENGEN"],
        category: "visa-free",
        days: 180,
        note: "Temporary, 1 July 2026 to 1 July 2027: a residence permit from the UAE, US, an EU or Schengen state (also Bahrain, Qatar, Saudi Arabia, Kuwait or Oman) valid 6+ months on entry. Up to 180 days in one year. The permit must be a physical card or passport sticker with Latin-script details.",
      },
    ],
  },
  {
    code: "UZ",
    source: "https://uzembassy.ae/en/info-for-foreigners",
    sourceLabel: "Embassy of Uzbekistan in the UAE; Cabinet of Ministers Resolution No 1050 (lex.uz)",
    lastReviewed: R,
    newRecordFor: [
      {
        for: ["EG"],
        base: "evisa",
        note: "Egypt is on Uzbekistan's e-visa list: apply at e-visa.gov.uz before you travel.",
        source: "https://gov.uz/en/mfa/pages/o-zbekiston-respublikasi-vizasi",
        sourceLabel: "Ministry of Foreign Affairs of Uzbekistan — visa rules",
      },
      {
        for: ["PK", "NG", "ZA"],
        base: "visa-required",
        note: "{citizens} citizens are on neither Uzbekistan's visa-free list nor its e-visa list, so apply for a visa at an Uzbek embassy or consulate before you travel.",
        source: "https://gov.uz/en/mfa/pages/o-zbekiston-respublikasi-vizasi",
        sourceLabel: "Ministry of Foreign Affairs of Uzbekistan — visa rules",
      },
    ],
    unlocks: [
      {
        for: ["PK", "NG", "EG", "ZA", "IN"],
        residence: ["AE"],
        category: "visa-free",
        days: 30,
        note: "UAE residents can enter without a visa for 30 days. Show the original UAE residence visa, valid for at least 90 days when you enter, and a national passport valid for at least 180 days. Holders of refugee or other travel documents don't qualify.",
      },
      {
        for: ["IN"],
        visas: ["US", "UK", "SCHENGEN", "CA", "AU", "JP"],
        category: "visa-free",
        days: 30,
        note: "Since 1 Sep 2026 Indian citizens with a valid multiple-entry business or tourist visa from the US, UK, a Schengen country, Canada, Australia, Japan, South Korea or New Zealand can enter visa-free for up to 30 days, within that visa's validity. You need an onward ticket. Residence permits aren't mentioned.",
        source:
          "https://uza.uz/en/posts/entry-to-uzbekistan-has-been-simplified-for-foreign-nationals-with-internationally-recognized-visas_903478",
        sourceLabel: "UzA, Uzbekistan's national news agency; also India's Ministry of External Affairs (mea.gov.in)",
        lastReviewed: R,
      },
    ],
  },

  // Middle East and North Africa
  {
    code: "SA",
    source:
      "https://cdn.mt.gov.sa/mtportal/mt-fe-production/content/policies-regulations/documents/tourism-regulations/Tourist-Visa-Regulations-En-V012.pdf",
    sourceLabel: "Ministry of Tourism, Saudi Arabia — Tourist Visa Regulations",
    lastReviewed: R,
    newRecordFor: [
      {
        for: ["PK"],
        base: "visa-required",
        note: "Pakistan is not among the nationalities eligible for the standard Saudi tourist eVisa: the official portal tells other nationalities to contact the nearest Saudi embassy.",
        source: "https://visa.visitsaudi.com/",
        sourceLabel: "Saudi eVisa portal (Saudi Tourism Authority, official tourist visa website)",
      },
    ],
    unlocks: [
      {
        for: ["PK", "EG"],
        visas: ["US", "UK", "SCHENGEN"],
        residence: ["US", "UK", "SCHENGEN"],
        category: "evisa",
        days: 90,
        note: "Tourist eVisa with a valid US, UK or Schengen tourist or business visa already used at least once to enter that country, or permanent residence (not a temporary permit) in the US, UK or an EU state. Multiple entry: up to 90 days; single entry: up to 30. Apply before you travel rather than counting on a visa on arrival.",
      },
      {
        for: ["PK", "NG", "EG"],
        residence: ["AE"],
        category: "evisa",
        days: 90,
        note: "Residents of the UAE and other Gulf states can get the tourist eVisa whatever their nationality, if the residence visa is valid for at least 3 months. Multiple entry: up to 90 days; single entry: up to 30. Apply before you travel rather than counting on a visa on arrival.",
      },
    ],
  },
  {
    code: "MA",
    source: "https://www.acces-maroc.ma/assets/docs/Conditions%20utilisation%20eVisa%20-%20An.pdf",
    sourceLabel: "Ministry of Foreign Affairs of Morocco — eVisa conditions and visa checker (Accès Maroc)",
    lastReviewed: R,
    newRecordFor: [
      {
        for: ["PK", "NG"],
        base: "visa-required",
        note: "{citizens} citizens need a visa from a Moroccan embassy or consulate, unless they qualify for the eVisa through a residence permit or a multiple-entry visa from a listed country.",
      },
    ],
    unlocks: [
      {
        for: ["PK", "NG"],
        visas: ["SCHENGEN", "US", "UK", "CA", "AU", "JP"],
        residence: ["AE", "SCHENGEN", "US", "UK", "CA", "AU", "JP"],
        category: "evisa",
        days: 30,
        note: "eVisa (single entry, 30-day stay) with a residence permit valid 180+ days from the UAE, EU, US, UK, Canada, Australia, Japan, Norway, Switzerland or New Zealand, or a non-electronic, multiple-entry visa valid 90+ days from the Schengen area, US, UK, Canada, Australia, Japan, Ireland, Norway or New Zealand.",
      },
    ],
  },

  // Europe
  {
    code: "AL",
    source: "https://punetejashtme.gov.al/en/regjimi-i-vizave-per-te-huajt/",
    sourceLabel: "Ministry for Europe and Foreign Affairs of Albania — visa regime for foreigners",
    lastReviewed: R,
    newRecordFor: [
      {
        for: PK_NG_EG_ZA,
        base: "visa-required",
        note: "{citizens} ordinary passports are not on Albania's visa-exempt list. Apply through e-visa.al or an Albanian mission. Holders of a 10-year UAE residence permit with at least 1 year left can enter without a visa; ordinary UAE residence visas don't count.",
      },
    ],
    unlocks: [
      {
        for: PK_NG_EG_ZA,
        visas: ["SCHENGEN", "US", "UK"],
        residence: ["SCHENGEN", "US", "UK"],
        category: "visa-free",
        note: "Visa-free with a valid residence permit, or a multiple-entry visa you have already used in the issuing country, from a Schengen or EU state, the US or the UK. Electronic documents are accepted. Leave Albania at least 3 days before the document expires.",
      },
    ],
  },
  {
    code: "RS",
    source: "https://mfa.gov.rs/en/citizens/travel-serbia/visa-requirements",
    sourceLabel: "Ministry of Foreign Affairs of Serbia — visa requirements",
    lastReviewed: R,
    newRecordFor: [
      {
        for: PK_NG_EG_ZA,
        base: "visa-required",
        note: "{citizens} ordinary passports need a visa for Serbia, unless you hold a Schengen, EU, UK or US visa or a Schengen, EU or US residence permit.",
      },
    ],
    unlocks: [
      {
        for: PK_NG_EG_ZA,
        visas: ["SCHENGEN", "US", "UK"],
        residence: ["SCHENGEN", "US"],
        category: "visa-free",
        days: 90,
        note: "Visa-free for up to 90 days in 6 months, within the validity of your Schengen, EU, UK or US visa, or your Schengen, EU or US residence permit. A UK residence permit is not on Serbia's list. Emergency travel documents don't qualify.",
      },
    ],
  },
  {
    code: "ME",
    source: "https://www.sluzbenilist.me/propisi/399550/download",
    sourceLabel: "Official Gazette of Montenegro — Decree on the Visa Regime (No 158/2026, applies from 1 Nov 2026)",
    lastReviewed: R,
    newRecordFor: [
      {
        for: PK_NG_EG_ZA,
        base: "visa-required",
        note: "{citizens} citizens are not on Montenegro's visa-free lists, so a visa is needed before you travel, unless you hold a visa or residence permit from a listed country.",
      },
    ],
    unlocks: [
      {
        for: [...PK_NG_EG_ZA, "RU"],
        visas: ["SCHENGEN", "US", "UK", "CA", "AU", "JP"],
        residence: ["SCHENGEN", "US", "UK", "CA", "AU", "JP"],
        category: "visa-free",
        days: 30,
        note: "Visa-free for up to 30 days, and no longer than your document is valid, with a valid visa or residence permit from a Schengen state, the US, UK, Canada, Australia, Japan, Ireland or New Zealand. Some Montenegrin embassy pages still show a shorter list, so carry the decree if your document is Canadian, Australian or Japanese.",
      },
    ],
  },
  {
    code: "MK",
    source: "https://mfa.gov.mk/en-GB/konzularni-uslugi/informacii-za-vlez-vo-rsm",
    sourceLabel: "Ministry of Foreign Affairs of North Macedonia — entry information",
    lastReviewed: R,
    newRecordFor: [
      {
        for: PK_NG_EG_ZA,
        base: "visa-required",
        note: "{citizens} citizens need a visa, unless they hold an EU or Schengen residence permit or a multiple-entry Schengen visa. A temporary rule also accepts multiple-entry US, UK and Canadian visas until 31 Dec 2026; no extension had been announced on 24 Dec 2026, so check before you travel.",
      },
    ],
    unlocks: [
      {
        for: PK_NG_EG_ZA,
        visas: ["SCHENGEN"],
        residence: ["SCHENGEN"],
        category: "visa-free",
        days: 15,
        note: "Visa-free for up to 15 days per entry (90 days in any 180 in total) with an EU or Schengen residence permit, or a multiple-entry Schengen C visa valid at least 5 days beyond your stay.",
      },
    ],
  },
  {
    code: "BA",
    source: "https://fipa.vijeceministara.gov.ba/en/visasinformation-for-visitors",
    sourceLabel: "Foreign Investment Promotion Agency of Bosnia and Herzegovina (Council of Ministers) — visas",
    lastReviewed: R,
    newRecordFor: [
      {
        for: PK_NG_EG_ZA,
        base: "visa-required",
        note: "{citizens} ordinary passports need a visa for Bosnia and Herzegovina, unless you hold a multiple-entry visa or residence permit from a Schengen or EU state or the US. UK visas and permits are not accepted.",
      },
    ],
    unlocks: [
      {
        for: PK_NG_EG_ZA,
        visas: ["SCHENGEN", "US"],
        residence: ["SCHENGEN", "US"],
        category: "visa-free",
        days: 30,
        note: "Visa-free with a valid multiple-entry visa or a residence permit from a Schengen or EU state or the US: up to 30 days per stay and 90 days in any 180 in total, within the document's validity.",
      },
    ],
  },
  {
    code: "XK",
    source: "https://ambasadat.net/visas",
    sourceLabel: "Embassies of the Republic of Kosovo — visas",
    lastReviewed: R,
    newRecordFor: [
      {
        for: PK_NG_EG_ZA,
        base: "visa-required",
        note: "{citizens} ordinary passports are not on Kosovo's visa-exempt list, so a visa is needed, unless you hold a multiple-entry Schengen visa or a biometric Schengen residence permit.",
      },
    ],
    unlocks: [
      {
        for: PK_NG_EG_ZA,
        visas: ["SCHENGEN"],
        residence: ["SCHENGEN"],
        category: "visa-free",
        days: 15,
        note: "Visa-free for up to 15 days with a valid multiple-entry Schengen visa or a biometric residence permit from a Schengen state. All foreigners must register their stay within 3 days of arrival.",
      },
    ],
  },
  {
    code: "MD",
    source: "https://www.mfa.gov.md/en/node/1289",
    sourceLabel: "Ministry of Foreign Affairs of Moldova — countries whose citizens need a visa",
    lastReviewed: R,
    newRecordFor: [
      {
        for: ["ZA"],
        base: "visa-required",
        note: "South African citizens need a visa for Moldova, unless they hold a visa or residence permit from an EU or Schengen state, the UK, US or Canada.",
      },
    ],
    unlocks: [
      {
        for: ["ZA"],
        visas: ["SCHENGEN", "US", "UK", "CA"],
        residence: ["SCHENGEN", "US", "UK", "CA"],
        category: "visa-free",
        note: "South Africans can enter without a visa while they hold a valid residence permit or visa (not a transit visa) from an EU or Schengen state, the UK, the US or Canada. The ministry's page doesn't state a maximum stay.",
      },
    ],
  },
  {
    code: "CY",
    source: "https://cyprusinuk.com/visa-information/",
    sourceLabel: "High Commission of Cyprus in the UK; visa-required list from Regulation (EU) 2018/1806, Annex I",
    lastReviewed: R,
    newRecordFor: [
      {
        for: PK_NG_EG_ZA,
        base: "visa-required",
        note: "{citizens} citizens need a visa. Cyprus is in the EU but outside the Schengen Area, so it issues its own visas.",
      },
    ],
    unlocks: [
      {
        for: PK_NG_EG_ZA,
        visas: ["SCHENGEN"],
        residence: ["SCHENGEN"],
        category: "visa-free",
        days: 90,
        note: "Visa-free for up to 90 days in any 180 with a valid Schengen visa for two or multiple entries, or a residence permit from a Schengen state. A single-entry Schengen visa doesn't count.",
      },
    ],
  },

  // Americas
  {
    code: "CA",
    source:
      "https://www.canada.ca/en/immigration-refugees-citizenship/services/visit-canada/eta/eligibility.html",
    sourceLabel: "Immigration, Refugees and Citizenship Canada — eTA eligibility",
    lastReviewed: R,
    unlocks: [
      {
        for: [...PK_NG_EG_ZA, "IN", "CN", "RU"],
        residence: ["US"],
        category: "visa-free",
        note: "Lawful permanent residents of the US, whatever their nationality, need neither a visa nor an eTA to visit Canada. Carry your valid passport and your green card or equivalent proof of status, however you travel.",
      },
    ],
  },
  {
    code: "MX",
    source: "https://www.inm.gob.mx/gobmx/word/index.php/paises-requieren-visa-para-mexico/",
    sourceLabel:
      "National Migration Institute of Mexico (INM); multiple-entry condition from the Secretariat of Foreign Affairs",
    lastReviewed: R,
    newRecordFor: [
      {
        for: PK_NG_EG_ZA,
        base: "visa-required",
        note: "{citizens} citizens are on Mexico's list of nationalities that need a visa. Apply at a Mexican consulate, unless you hold a visa or permanent residence from a listed country.",
      },
    ],
    unlocks: [
      {
        for: PK_NG_EG_ZA,
        visas: ["US", "CA", "JP", "UK", "SCHENGEN"],
        residence: ["US", "CA", "JP", "UK", "SCHENGEN"],
        category: "visa-free",
        days: 180,
        note: "No Mexican visa needed for up to 180 days, without paid work, with a valid multiple-entry visa from the US, Canada, Japan, the UK or a Schengen country, or permanent residence (not a temporary permit) in one of them.",
      },
    ],
  },
  {
    code: "DO",
    source: "https://www.godominicanrepublic.com/travel/entry-requirements",
    sourceLabel: "Ministry of Tourism of the Dominican Republic — entry requirements",
    lastReviewed: R,
    newRecordFor: [
      {
        for: PK_NG_EG,
        base: "visa-required",
        note: "{citizens} citizens need a visa, unless they hold a visa from, or live legally in, the US, Canada, the UK or a Schengen country.",
        source: "https://nld.mirex.gob.do/consular/amsterdam/listado-de-paises-y-condiciones-de-visado/",
        sourceLabel: "Dominican consular service in Amsterdam (Ministry of Foreign Affairs) — visa conditions by country",
      },
    ],
    unlocks: [
      {
        for: PK_NG_EG,
        visas: ["US", "CA", "UK", "SCHENGEN"],
        residence: ["US", "CA", "UK", "SCHENGEN"],
        category: "visa-free",
        days: 30,
        note: "Any nationality can visit for tourism with a valid visa from, or legal residence in, the US, Canada, the UK or the Schengen area. One Dominican embassy says the visa must be multiple-entry. Complete the online E-TICKET form. Staying beyond 30 days costs an extra fee on departure.",
      },
    ],
  },
  {
    code: "PA",
    source: "https://embassyofpanama.org/visas-1",
    sourceLabel: "Embassy of Panama in the United States — visas (Executive Decrees 521/2018 and 196/2024)",
    lastReviewed: R,
    newRecordFor: [
      {
        for: PK_NG_EG,
        base: "visa-required",
        processingTime: "Up to 60 business days",
        note: "{citizens} citizens need an authorised visa, applied for in person at a Panamanian consulate, unless they hold a valid visa from a listed country.",
      },
    ],
    unlocks: [
      {
        for: PK_NG_EG,
        visas: ["US", "CA", "UK", "AU", "JP", "SCHENGEN"],
        residence: ["US"],
        category: "visa-free",
        days: 30,
        note: "Up to 30 days with a valid visa from the US, Canada, the UK, Australia, Japan, South Korea, Singapore or an EU state (Swiss, Norwegian and Icelandic visas aren't named), or a US green card. You need a passport valid 3+ months, US$500 in funds and a return ticket. Airlines may still ask for a multiple-entry visa.",
      },
    ],
  },
  {
    code: "CR",
    source: "https://www.embajadadecostarica.org/wp-content/uploads/2026/03/Excepciones-de-visa-Ingreso.pdf",
    sourceLabel: "Embassy of Costa Rica — exceptions to the entry visa",
    lastReviewed: R,
    newRecordFor: [
      {
        for: PK_NG_EG,
        base: "visa-required",
        note: "{citizens} citizens need a visa for Costa Rica, unless they hold a qualifying visa or residence permit.",
        source:
          "https://www.unoosa.org/documents/documents/pdf/UN/Costa_Rica_-_countries_that_require_visa_translated_extract_1.pdf",
        sourceLabel: "Costa Rica's General Directorate of Migration, visa guidelines of October 2023 (copy published by the UN)",
      },
    ],
    unlocks: [
      {
        for: PK_NG_EG,
        visas: ["US", "CA", "SCHENGEN"],
        residence: ["US", "CA", "UK", "SCHENGEN"],
        category: "visa-free",
        days: 30,
        note: "No visa for up to 30 days with a multiple-entry US, Canadian or Schengen (C or D) visa, or a multiple-entry residence permit from the US, Canada, the UK or an EU or Schengen state. US C1, C2 and C3 transit visas and UK visas don't count. European permits given for refugee or asylum status don't count.",
      },
    ],
  },
  {
    code: "BZ",
    source: "https://immigration.gov.bz/visa/visa-who-qualify/",
    sourceLabel: "Belize Immigration Department — who needs a visa",
    lastReviewed: R,
    newRecordFor: [
      {
        for: PK_NG_EG,
        base: "visa-required",
        note: "{citizens} citizens need a visa for Belize, unless they hold a multiple-entry US, Canadian or Schengen visa or US or Canadian permanent residence.",
      },
    ],
    unlocks: [
      {
        for: PK_NG_EG,
        visas: ["US", "CA", "SCHENGEN"],
        residence: ["US", "CA"],
        category: "visa-free",
        days: 30,
        note: "No visa for visits of up to 30 days with a valid multiple-entry visa from the US, Canada or the Schengen area, or a US or Canadian Permanent Residence Card.",
      },
    ],
  },
  {
    code: "AG",
    source: "https://immigration.gov.ag/visa-services/visa-on-arrival/",
    sourceLabel: "Department of Immigration, Antigua and Barbuda — visa on arrival",
    lastReviewed: R,
    newRecordFor: [
      {
        for: PK_NG_EG,
        base: "evisa",
        note: "{citizens} citizens are not on the visa-exempt list and apply for a visa on the government's eVisa portal before they travel.",
        source: "https://immigration.gov.ag/visa-services/countries-exempt-from-visa/",
        sourceLabel: "Department of Immigration, Antigua and Barbuda — countries exempt from visa",
      },
    ],
    unlocks: [
      {
        for: PK_NG_EG,
        visas: ["US", "CA", "UK", "SCHENGEN"],
        residence: ["US", "CA", "UK"],
        category: "visa-on-arrival",
        days: 30,
        note: "Single-entry tourist visa on arrival (US$100 per person, up to 30 days) with a valid US, Canadian, UK or Schengen visa, a US or Canadian permanent resident card, or UK residence. You need a passport valid 6+ months, a return ticket and enough funds.",
      },
    ],
  },
  {
    code: "BS",
    source: "https://www.bahamas.com/entry-requirements",
    sourceLabel: "Ministry of Tourism of The Bahamas; confirmed by its missions in Washington and Ottawa",
    lastReviewed: R,
    newRecordFor: [
      {
        for: PK_NG_EG,
        base: "visa-required",
        note: "{citizens} citizens must get a visa before travelling to The Bahamas. US and Canadian permanent residents are the exception.",
        source: "https://www.immigration.gov.bs/entry-requirements/before-your-arrival/",
        sourceLabel: "Department of Immigration, The Bahamas — entry requirements",
      },
    ],
    unlocks: [
      {
        for: PK_NG_EG,
        residence: ["US", "CA"],
        category: "visa-free",
        days: 30,
        note: "No visa for up to 30 days for US permanent residents (original green card) and Canadian permanent residents (PR card), with a national passport. A US or Canadian visa is not enough. The Department of Immigration's own page doesn't mention this, so confirm before you book.",
      },
    ],
  },

  // Asia-Pacific
  {
    code: "JP",
    source: "https://www.mofa.go.jp/j_info/visit/visa/visaonline.html",
    sourceLabel: "Ministry of Foreign Affairs of Japan — JAPAN eVISA (list as of 15 May 2026)",
    lastReviewed: R,
    newRecordFor: [
      {
        for: PK_NG_EG,
        base: "visa-required",
        note: "{citizens} citizens are not among the nationalities exempt from a Japanese visa: apply at the Japanese embassy or consulate covering where you live.",
        source: "https://www.mofa.go.jp/j_info/visit/visa/short/novisa.html",
        sourceLabel: "Ministry of Foreign Affairs of Japan — Exemption of Visa (Short-Term Stay)",
      },
    ],
    unlocks: [
      {
        for: PK_NG_EG,
        residence: ["AE", "US", "UK", "CA", "AU"],
        category: "evisa",
        days: 90,
        note: "Residents of the UAE, US, UK, Canada or Australia can apply for a single-entry JAPAN eVISA, for tourism only, up to 90 days (from the UAE, through an accredited agency). Show the visa issuance notice live on your phone at the airport: PDFs, screenshots and printouts are not accepted.",
      },
    ],
  },
  {
    code: "NZ",
    source: "https://immigration.govt.nz/visas/australian-resident-visa",
    sourceLabel: "Immigration New Zealand — Australian Resident Visa and NZeTA",
    lastReviewed: R,
    newRecordFor: [
      {
        for: PK_NG_EG,
        base: "visa-required",
        note: "{citizens} citizens are not on Immigration New Zealand's visa waiver list, so apply for a Visitor Visa online before you travel.",
        source:
          "https://www.immigration.govt.nz/visit/what-you-need-to-visit-new-zealand/visa-waiver-countries-and-territories/",
        sourceLabel: "Immigration New Zealand — visa waiver countries and territories",
      },
    ],
    unlocks: [
      {
        for: [...PK_NG_EG, "IN", "PH", "CN"],
        residence: ["AU"],
        category: "eta",
        note: "Australian permanent residents (not temporary residents) can travel on an NZeTA and are normally given an Australian Resident Visa on arrival. You need a current Australian Permanent Resident Visa or Resident Return Visa linked to your passport, and must be of good character.",
      },
    ],
  },
];

function fill(note: string, passport: Passport) {
  return note.replaceAll("{citizens}", CITIZENS[passport]);
}

function overridesFor(entry: SharedUnlock, passport: Passport): Override[] {
  return entry.unlocks
    .filter((u) => u.for.includes(passport))
    .map(({ for: _passports, note, ...rule }) => ({
      source: entry.source,
      sourceLabel: entry.sourceLabel,
      lastReviewed: entry.lastReviewed,
      ...rule,
      ...(note ? { note: fill(note, passport) } : {}),
    }));
}

/** A passport's own records plus the shared unlocks that cover it. */
export function withSharedUnlocks(
  code: string,
  own: readonly DestinationRule[],
): readonly DestinationRule[] {
  const passport = code as Passport;
  const merged = own.map((rule) => {
    const entry = SHARED_UNLOCKS.find((e) => e.code === rule.code);
    const overrides = entry ? overridesFor(entry, passport) : [];
    return overrides.length > 0
      ? { ...rule, overrides: [...(rule.overrides ?? []), ...overrides] }
      : rule;
  });

  const known = new Set(own.map((rule) => rule.code));
  for (const entry of SHARED_UNLOCKS) {
    const record = entry.newRecordFor?.find((r) => r.for.includes(passport));
    const country = getCountry(entry.code);
    if (!record || !country || known.has(entry.code)) continue;
    const { for: _passports, note, ...base } = record;
    merged.push({
      code: entry.code,
      name: country.name,
      flag: flagOf(entry.code),
      region: country.region,
      source: entry.source,
      sourceLabel: entry.sourceLabel,
      lastReviewed: entry.lastReviewed,
      ...base,
      note: fill(note, passport),
      overrides: overridesFor(entry, passport),
    });
  }
  return merged;
}
