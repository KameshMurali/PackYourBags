# Visa rule check, 24 December 2026

Which destinations are easier to enter if you already hold another country's visa or residence
permit? Every rule below was read on the destination's official page on 24 December 2026.

## How it works now

These rules are set by the destination and cover many passports at once. They now live in one table,
`lib/visa/data/shared-unlocks.ts`, and are merged into each passport's records. To refresh them,
re-read one page per destination instead of one per passport. Conditions (multiple entry, minimum
validity, must have been used) are in each rule's note.

## Rules added or extended

| Destination | Passports | Residence that counts | Visas that count | Result | Source |
| --- | --- | --- | --- | --- | --- |
| Azerbaijan | US, GB, IT, PK, ZA, NG, EG, IN | UAE | none | visa on arrival, 30 days | [page](https://mfa.gov.az/en/category/visa/asan-visa) |
| Georgia | PK, NG | US, UK, Schengen, Canada, Australia, Japan | US, UK, Schengen, Canada, Australia, Japan | no visa, 90 days | [page](https://uae.mfa.gov.ge/en/visa-information) |
| Georgia | PK, NG | UAE | UAE | no visa, 90 days | [page](https://uae.mfa.gov.ge/en/visa-information) |
| Armenia | ZA | UAE, US, Schengen | none | no visa, 180 days | [page](https://www.mfa.am/filemanager/consular/visa/2025/2026-06-30-LIST-OF-COUNTRIES-TEMPORARY-VISA-EXEMPTION.pdf) |
| Uzbekistan | PK, NG, EG, ZA, IN | UAE | none | no visa, 30 days | [page](https://uzembassy.ae/en/info-for-foreigners) |
| Uzbekistan | IN | none | US, UK, Schengen, Canada, Australia, Japan | no visa, 30 days | [page](https://uza.uz/en/posts/entry-to-uzbekistan-has-been-simplified-for-foreign-nationals-with-internationally-recognized-visas_903478) |
| Saudi Arabia | PK, EG | US, UK, Schengen | US, UK, Schengen | e-visa, 90 days | [page](https://cdn.mt.gov.sa/mtportal/mt-fe-production/content/policies-regulations/documents/tourism-regulations/Tourist-Visa-Regulations-En-V012.pdf) |
| Saudi Arabia | PK, NG, EG | UAE | none | e-visa, 90 days | [page](https://cdn.mt.gov.sa/mtportal/mt-fe-production/content/policies-regulations/documents/tourism-regulations/Tourist-Visa-Regulations-En-V012.pdf) |
| Morocco | PK, NG | UAE, Schengen, US, UK, Canada, Australia, Japan | Schengen, US, UK, Canada, Australia, Japan | e-visa, 30 days | [page](https://www.acces-maroc.ma/assets/docs/Conditions%20utilisation%20eVisa%20-%20An.pdf) |
| Albania | PK, NG, EG, ZA | Schengen, US, UK | Schengen, US, UK | no visa | [page](https://punetejashtme.gov.al/en/regjimi-i-vizave-per-te-huajt/) |
| Serbia | PK, NG, EG, ZA | Schengen, US | Schengen, US, UK | no visa, 90 days | [page](https://mfa.gov.rs/en/citizens/travel-serbia/visa-requirements) |
| Montenegro | PK, NG, EG, ZA, RU | Schengen, US, UK, Canada, Australia, Japan | Schengen, US, UK, Canada, Australia, Japan | no visa, 30 days | [page](https://www.sluzbenilist.me/propisi/399550/download) |
| North Macedonia | PK, NG, EG, ZA | Schengen | Schengen | no visa, 15 days | [page](https://mfa.gov.mk/en-GB/konzularni-uslugi/informacii-za-vlez-vo-rsm) |
| Bosnia and Herzegovina | PK, NG, EG, ZA | Schengen, US | Schengen, US | no visa, 30 days | [page](https://fipa.vijeceministara.gov.ba/en/visasinformation-for-visitors) |
| Kosovo | PK, NG, EG, ZA | Schengen | Schengen | no visa, 15 days | [page](https://ambasadat.net/visas) |
| Moldova | ZA | Schengen, US, UK, Canada | Schengen, US, UK, Canada | no visa | [page](https://www.mfa.gov.md/en/node/1289) |
| Cyprus | PK, NG, EG, ZA | Schengen | Schengen | no visa, 90 days | [page](https://cyprusinuk.com/visa-information/) |
| Canada | PK, NG, EG, ZA, IN, CN, RU | US | none | no visa | [page](https://www.canada.ca/en/immigration-refugees-citizenship/services/visit-canada/eta/eligibility.html) |
| Mexico | PK, NG, EG, ZA | US, Canada, Japan, UK, Schengen | US, Canada, Japan, UK, Schengen | no visa, 180 days | [page](https://www.inm.gob.mx/gobmx/word/index.php/paises-requieren-visa-para-mexico/) |
| Dominican Republic | PK, NG, EG | US, Canada, UK, Schengen | US, Canada, UK, Schengen | no visa, 30 days | [page](https://www.godominicanrepublic.com/travel/entry-requirements) |
| Panama | PK, NG, EG | US | US, Canada, UK, Australia, Japan, Schengen | no visa, 30 days | [page](https://embassyofpanama.org/visas-1) |
| Costa Rica | PK, NG, EG | US, Canada, UK, Schengen | US, Canada, Schengen | no visa, 30 days | [page](https://www.embajadadecostarica.org/wp-content/uploads/2026/03/Excepciones-de-visa-Ingreso.pdf) |
| Belize | PK, NG, EG | US, Canada | US, Canada, Schengen | no visa, 30 days | [page](https://immigration.gov.bz/visa/visa-who-qualify/) |
| Antigua and Barbuda | PK, NG, EG | US, Canada, UK | US, Canada, UK, Schengen | visa on arrival, 30 days | [page](https://immigration.gov.ag/visa-services/visa-on-arrival/) |
| Bahamas | PK, NG, EG | US, Canada | none | no visa, 30 days | [page](https://www.bahamas.com/entry-requirements) |
| Japan | PK, NG, EG | UAE, US, UK, Canada, Australia | none | e-visa, 90 days | [page](https://www.mofa.go.jp/j_info/visit/visa/visaonline.html) |
| New Zealand | PK, NG, EG, IN, PH, CN | Australia | none | travel authorisation | [page](https://immigration.govt.nz/visas/australian-resident-visa) |

## Other corrections

| Passport | Destination | Was | Now |
| --- | --- | --- | --- |
| Pakistan | Georgia | e-visa with a US, UK, Schengen, Canadian, Australian or Japanese visa or permit | no visa, 90 days |
| India | Egypt | visa on arrival with a US, UK, Schengen or UAE visa | e-visa, with a guarantee letter from an authorised Egyptian tourism company and a confirmed return ticket. [India's foreign ministry](https://www.mea.gov.in/vffin.htm) lists visa on arrival only for organised tour groups |
| Nigeria | Saudi Arabia | any US, UK or Schengen residence | permanent residence only; UAE residence added |
| South Africa | Morocco | held visas only | residence permits too, including the UAE; 30 days |
| South Africa, Philippines, China | Japan | missing some residences | Australia added (and US, UK, Canada for the Philippines and China) |
| Russia | Montenegro | shorter list | Schengen residence, and Canadian, Australian and Japanese documents, added |
| US, UK, Italy, South Africa | South Korea | K-ETA exemption to 31 Dec 2026 | to 31 Dec 2027 (South Africans still need a K-ETA) |
| UK, Italy | China | visa-free to 31 Dec 2026 | to 31 Dec 2028 |
| Russia | China | visa-free to 31 Dec 2027 | to 31 Dec 2028 |
| US, UK | Schengen Area | ETIAS "not yet in operation" | still not in operation; planned for April to June 2027 |

## Rules that would have expired on 31 December 2026

| Passport | Destination | What changed | Source |
| --- | --- | --- | --- |
| India | Malaysia | visa-free entry ends; a visa is needed from 1 Jan 2027 (now shown as e-visa) | [page](https://www.kln.gov.my/web/ind_new-delhi/post/-9) |
| India | Ireland | travel on a UK visa is only confirmed to 31 Dec 2026; note now says so | [page](https://www.irishimmigration.ie/wp-content/uploads/2026/10/Irish-Short-Stay-Visa-Waiver-Programme-October-2026.pdf) |
| Pakistan, Nigeria, Egypt, South Africa | North Macedonia | US, UK and Canadian visas never unlocked it here; the note no longer reads as current after 31 Dec | [page](https://mfa.gov.mk/en-GB/konzularni-uslugi/informacii-za-vlez-vo-rsm) |
| China | Brazil | visa-free extended to 31 Dec 2028 | [page](https://www.gov.br/turismo/pt-br/assuntos/noticias/extensao-da-isencao-reciproca-de-vistos-entre-brasil-e-china-nota-conjunta-mtur-mre) |
| China | Philippines | visa-free extended to 15 Jan 2028 | [press report of the ministry's statement](https://mb.com.ph/2026/11/23/dfa-extends-14-day-visa-free-entry-for-chinese-nationals-until-january-2028) |
| China | South Korea | tour-group scheme extended to 31 Dec 2027 | [press report](https://en.edaily.co.kr/news/eda202611265122/) |
| US, UK | Dominican Republic | shorter passport validity accepted to 31 Dec 2027 | [page](https://www.godominicanrepublic.com/travel/entry-requirements) |
| Russia | South Korea | K-ETA exemption list now runs to 31 Dec 2027; Russia still not on it | Korean foreign ministry notice, 24 Nov 2026 |

China's reduced visa fees for US and Nigerian applicants: extended to 31 Dec 2027 by the embassy in
the UK, but no 2027 notice was found from the missions in the US or Nigeria, so the notes say only
what those missions confirm.

## Not confirmed, so not on the site

- **Egypt** for Pakistani, Nigerian and South African passports: the official visa-on-arrival portal shows its rules only inside an application.
- **Jordan** for Pakistani and Nigerian passports: only the state news agency (26 Jan 2025) states it, and it doesn't say how the visa is issued.
- **Philippines e-visa** by place of residence: no official page names the nationalities it accepts.
- **Kuwait, Kyrgyzstan, Tunisia, São Tomé, Guatemala, El Salvador, Honduras, Nicaragua, Peru, Cuba**: press or outdated texts only.
- **Belarus**: official pages disagree with each other.
- **South Africa's new ETA** is reported to cover Nigerian, Egyptian and Pakistani passports; not confirmed.

## Weaker spots in what was added

- **Egypt's e-visa for Indians:** the guarantee letter is on India's foreign ministry page; the FAQ on Egypt's own portal doesn't mention it.
- **The Bahamas:** the tourism ministry and two missions state the rule; the immigration department's page doesn't mention it.
- **Costa Rica:** which passports need a visa comes from the October 2023 list; the November 2025 list couldn't be read.
- **Italy and the K-ETA:** the notice extends the exemption for all currently exempt countries without naming Italy.
- **Saudi Arabia:** travellers reported trouble boarding for a visa on arrival in July 2026, so the notes say to get the e-visa first.
- **UAE entry for South Africans:** UAE pages disagree on whether visas count as well as residence; the site stays with residence only.

## Check again soon

- **North Macedonia, first week of January:** its rule for US, UK and Canadian visas covers 2026 only. It has been renewed every year; on 24 Dec no 2027 decision was published.
- **Ireland, first week of January:** whether the UK-visa route for Indian passports is extended.
- **China's visa fees, January:** notices from the missions in the US and Nigeria.
- **Azerbaijan, 15 Feb 2027:** the rule for residents of the other Gulf states ends. The UAE rule has no end date.
- **Armenia, 1 Jul 2027:** the residence-permit exemption ends.
- **Schengen Area, spring 2027:** ETIAS start date.
