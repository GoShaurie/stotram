// Registry of all stotram source files. Static JSON imports keep every page
// prerendered; to add a stotram, drop its file in data/stotrams/ and list it here.
import { StotramSchema, type Stotram } from "./schema";
import shivaTandava from "@/data/stotrams/shiva-tandava-stotram.json";
import shivaPanchakshara from "@/data/stotrams/shiva-panchakshara-stotram.json";
import vedasaraShivaStava from "@/data/stotrams/vedasara-shiva-stava.json";
import kalabhairavaAshtakam from "@/data/stotrams/kalabhairava-ashtakam.json";
import rudrashtakam from "@/data/stotrams/rudrashtakam.json";
import shriHariStotram from "@/data/stotrams/shri-hari-stotram.json";
import mahamrityunjayaMantra from "@/data/stotrams/mahamrityunjaya-mantra.json";
import karacharanaKritamVa from "@/data/stotrams/karacharana-kritam-va.json";
import manojavamHanumanShloka from "@/data/stotrams/manojavam-hanuman-shloka.json";
import shantakaramVishnuShloka from "@/data/stotrams/shantakaram-vishnu-shloka.json";
import vishnuSahasranama from "@/data/stotrams/vishnu-sahasranama.json";
import nasadiyaSukta from "@/data/stotrams/nasadiya-sukta.json";
import gayatriMantra from "@/data/stotrams/gayatri-mantra.json";
import madhurashtakam from "@/data/stotrams/madhurashtakam.json";
import vakratundaMahakaya from "@/data/stotrams/vakratunda-mahakaya.json";
import ranganathashtakam from "@/data/stotrams/ranganathashtakam.json";
import omDyauhShanti from "@/data/stotrams/om-dyauh-shanti.json";
import sarveBhavantuSukhinah from "@/data/stotrams/sarve-bhavantu-sukhinah.json";
import omApavitrahPavitroVa from "@/data/stotrams/om-apavitrah-pavitro-va.json";
import omSarveshamSwastirBhavatu from "@/data/stotrams/om-sarvesham-swastir-bhavatu.json";
import mahalakshmiAshtakam from "@/data/stotrams/mahalakshmi-ashtakam.json";
import hanumanChalisa from "@/data/stotrams/hanuman-chalisa.json";
import mahishasuraMardini from "@/data/stotrams/mahishasura-mardini-stotram.json";
import purushaSuktam from "@/data/stotrams/purusha-suktam.json";

const SOURCES: unknown[] = [shivaTandava, shivaPanchakshara, vedasaraShivaStava, kalabhairavaAshtakam, rudrashtakam, shriHariStotram, mahamrityunjayaMantra, karacharanaKritamVa, manojavamHanumanShloka, shantakaramVishnuShloka, vishnuSahasranama, nasadiyaSukta, gayatriMantra, madhurashtakam, vakratundaMahakaya, ranganathashtakam, omDyauhShanti, sarveBhavantuSukhinah, omApavitrahPavitroVa, omSarveshamSwastirBhavatu, mahalakshmiAshtakam, hanumanChalisa, mahishasuraMardini, purushaSuktam];

const stotrams: Stotram[] = SOURCES.map((raw) => {
  const parsed = StotramSchema.safeParse(raw);
  if (!parsed.success) {
    const id = (raw as { id?: string }).id ?? "unknown";
    throw new Error(`Invalid stotram source '${id}':\n${parsed.error.message}`);
  }
  // Verses still being generated (a skeleton with no translation yet) are not shown.
  return { ...parsed.data, verses: parsed.data.verses.filter((v) => v.translations.en.lines.length > 0) };
});

export function listStotrams(): Stotram[] {
  return stotrams;
}

export function getStotram(id: string): Stotram | undefined {
  return stotrams.find((s) => s.id === id);
}
