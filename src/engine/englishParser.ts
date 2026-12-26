import { TAG_DATABASE } from '../data/tags';
import type { TagCategory } from '../types';

export interface ResolvedTag {
  tag: string;
  ja: string;
  category: TagCategory;
}

export interface EnglishPhraseRule {
  pattern: RegExp;
  tags: ResolvedTag[];
  priority: number;
  modifierOnly?: boolean;
}

export interface RawMatch {
  start: number;
  end: number;
  sourceText: string;
  tags: ResolvedTag[];
  priority: number;
  modifierOnly?: boolean;
}

const tagLookup = new Map<string, ResolvedTag>();
for (const entry of TAG_DATABASE) {
  tagLookup.set(entry.tag.toLowerCase(), {
    tag: entry.tag,
    ja: entry.ja,
    category: entry.category,
  });
}

function t(tagName: string, fallbackJa?: string, fallbackCat: TagCategory = 'quality'): ResolvedTag {
  const found = tagLookup.get(tagName.toLowerCase());
  if (found) return found;
  return { tag: tagName, ja: fallbackJa ?? tagName, category: fallbackCat };
}

function escapeRegex(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * Curated English natural-language phrase rules mapping idiomatic English
 * descriptions, compound phrases, and inflections to Stable Diffusion tags.
 */
export const ENGLISH_PHRASE_RULES: EnglishPhraseRule[] = [
  // ================= COMPOUND SCENES & MULTI-CONCEPT =================
  { pattern: /\bwhite sundress\b/gi, tags: [t('white dress'), t('sundress')], priority: 96 },
  { pattern: /\bsunset beach\b/gi, tags: [t('sunset'), t('beach')], priority: 96 },
  { pattern: /\bcyberpunk alley\b/gi, tags: [t('cyberpunk city'), t('alley')], priority: 96 },
  { pattern: /\bstarry night(?:\s+sky)?\b/gi, tags: [t('starry sky'), t('night')], priority: 94 },
  { pattern: /\brainy night\b/gi, tags: [t('rain'), t('night')], priority: 94 },
  { pattern: /\bsnowy night\b/gi, tags: [t('snow'), t('night')], priority: 94 },
  { pattern: /\bsunlit classroom\b/gi, tags: [t('sunlit classroom', '日差しの教室', 'background'), t('sunlight', '日差し', 'background')], priority: 95 },
  { pattern: /\bmoonlit forest\b/gi, tags: [t('moonlight'), t('forest')], priority: 94 },
  { pattern: /\bcherry blossom(?:s)?\b|\bsakura\b/gi, tags: [t('cherry blossoms')], priority: 92 },
  { pattern: /\bfalling (?:cherry )?petals\b/gi, tags: [t('falling petals')], priority: 94 },
  { pattern: /\bautumn (?:maple )?leaves\b|\bfalling (?:autumn )?leaves\b/gi, tags: [t('autumn leaves')], priority: 93 },
  { pattern: /\bsurrounded by (?:blooming )?flowers\b/gi, tags: [t('surrounded by flowers')], priority: 94 },
  { pattern: /\bhydrangea bouquet\b|\bbouquet of hydrangeas?\b/gi, tags: [t('hydrangea'), t('bouquet')], priority: 94 },
  { pattern: /\brose bouquet\b|\bbouquet of roses?\b/gi, tags: [t('rose'), t('bouquet')], priority: 94 },
  { pattern: /\bsunflower bouquet\b|\bbouquet of sunflowers?\b/gi, tags: [t('sunflower'), t('bouquet')], priority: 94 },
  { pattern: /\bwater lil(?:y|ies)\b/gi, tags: [t('lotus')], priority: 92 },
  { pattern: /\b(?:red )?spider lil(?:y|ies)\b|\blycoris\b/gi, tags: [t('red spider lily')], priority: 93 },
  { pattern: /\bfour[- ]leaf clover\b/gi, tags: [t('four-leaf clover')], priority: 93 },
  { pattern: /\btangerines?\b|\bmikan\b|\bmandarin oranges?\b|\borange fruit\b/gi, tags: [t('orange (fruit)')], priority: 92 },
  { pattern: /\bcherry tomato(?:es)?\b/gi, tags: [t('tomato')], priority: 92 },
  { pattern: /\bdaikon(?: radish)?\b/gi, tags: [t('radish')], priority: 92 },
  { pattern: /\baubergines?\b/gi, tags: [t('eggplant')], priority: 91 },
  { pattern: /\bleeks?\b|\bscallions?\b/gi, tags: [t('green onion')], priority: 91 },
  { pattern: /\bhouseplants?\b/gi, tags: [t('potted plant')], priority: 91 },
  { pattern: /\bafter (?:the )?rain\b/gi, tags: [t('after rain', '雨上がり', 'background')], priority: 92 },

  // ================= CHARACTERS & PEOPLE =================
  { pattern: /\byoung girl\b/gi, tags: [t('1girl'), t('young girl', '若い少女', 'character')], priority: 92 },
  { pattern: /\blittle girl\b/gi, tags: [t('1girl'), t('child')], priority: 92 },
  { pattern: /\byoung boy\b/gi, tags: [t('1boy'), t('young boy', '若い少年', 'character')], priority: 92 },
  { pattern: /\blittle boy\b/gi, tags: [t('1boy'), t('child')], priority: 92 },
  { pattern: /\byoung woman\b/gi, tags: [t('1girl'), t('young woman')], priority: 92 },
  { pattern: /\byoung man\b/gi, tags: [t('1boy'), t('young man')], priority: 92 },
  { pattern: /\bold man\b|\belderly man\b/gi, tags: [t('1boy'), t('old man')], priority: 92 },
  { pattern: /\bold woman\b|\belderly woman\b/gi, tags: [t('1girl'), t('old woman')], priority: 92 },
  { pattern: /\b(?:two|2)\s+girls\b/gi, tags: [t('2girls')], priority: 92 },
  { pattern: /\b(?:two|2)\s+boys\b/gi, tags: [t('2boys')], priority: 92 },
  { pattern: /\b(?:a\s+)?boy\s+and\s+(?:a\s+)?girl\b|\b(?:a\s+)?girl\s+and\s+(?:a\s+)?boy\b/gi, tags: [t('1girl 1boy')], priority: 93 },
  { pattern: /\bmultiple girls\b|\bgroup of girls\b|\bseveral girls\b/gi, tags: [t('multiple girls')], priority: 91 },
  { pattern: /\bmultiple boys\b|\bgroup of boys\b|\bseveral boys\b/gi, tags: [t('multiple boys')], priority: 91 },
  { pattern: /\bschoolgirl\b/gi, tags: [t('1girl'), t('school uniform')], priority: 92 },
  { pattern: /\bschoolboy\b/gi, tags: [t('1boy'), t('school uniform')], priority: 92 },
  { pattern: /\bshrine maiden\b/gi, tags: [t('miko')], priority: 92 },
  { pattern: /\bmagical girl\b/gi, tags: [t('magical girl')], priority: 92 },
  { pattern: /\bfox girl\b|\bfoxgirl\b/gi, tags: [t('fox girl')], priority: 92 },
  { pattern: /\bcat girl\b|\bcatgirl\b/gi, tags: [t('cat girl')], priority: 92 },
  { pattern: /\bwolf girl\b|\bwolfgirl\b/gi, tags: [t('wolf girl')], priority: 92 },
  { pattern: /\bdog girl\b|\bdoggirl\b/gi, tags: [t('dog girl')], priority: 92 },
  { pattern: /\bbunny girl\b/gi, tags: [t('bunny girl')], priority: 92 },
  { pattern: /\bdragon girl\b/gi, tags: [t('dragon girl')], priority: 92 },
  { pattern: /\bdemon girl\b/gi, tags: [t('demon girl')], priority: 92 },
  { pattern: /\boni girl\b/gi, tags: [t('oni girl')], priority: 92 },
  { pattern: /\belementary school(?:er| student)?\b|\bschoolchild(?:ren)?\b|\bgrade schooler\b/gi, tags: [t('elementary school student')], priority: 93 },
  { pattern: /\bmiddle school(?:er| student)?\b|\bjunior high(?: school)? student\b/gi, tags: [t('middle school student')], priority: 93 },
  { pattern: /\bhigh school(?:er| student)?\b/gi, tags: [t('high school student')], priority: 93 },
  { pattern: /\bcollege student\b|\buniversity student\b/gi, tags: [t('college student')], priority: 93 },
  { pattern: /\bkindergartener\b|\bpreschooler\b/gi, tags: [t('kindergartener')], priority: 92 },
  { pattern: /\bclassmates?\b|\bschoolmates?\b/gi, tags: [t('classmate')], priority: 89 },
  { pattern: /\bteachers?\b|\bprofessors?\b/gi, tags: [t('teacher')], priority: 88 },
  { pattern: /\boffice lady\b/gi, tags: [t('office lady')], priority: 91 },
  { pattern: /\boffice worker\b|\bsalaryman\b/gi, tags: [t('office worker')], priority: 89 },
  { pattern: /\botaku\b|\bnerds?\b|\bgeeks?\b/gi, tags: [t('otaku')], priority: 91 },
  { pattern: /\bprogrammers?\b|\bsoftware engineers?\b|\bengineers?\b|\bcoders?\b/gi, tags: [t('programmer')], priority: 91 },
  { pattern: /\bmanga artists?\b|\bmangaka\b/gi, tags: [t('manga artist')], priority: 92 },
  { pattern: /\bphotographers?\b|\bcameram[ae]n\b/gi, tags: [t('photographer')], priority: 91 },
  { pattern: /\bsoccer players?\b|\bfootball players?\b|\bfootballers?\b/gi, tags: [t('soccer player')], priority: 92 },
  { pattern: /\bbaseball players?\b/gi, tags: [t('baseball player')], priority: 92 },
  { pattern: /\btennis players?\b/gi, tags: [t('tennis player')], priority: 92 },
  { pattern: /\bswimmers?\b/gi, tags: [t('swimmer')], priority: 91 },
  { pattern: /\bmartial artists?\b/gi, tags: [t('martial artist')], priority: 92 },
  { pattern: /\bathletes?\b|\bsports players?\b/gi, tags: [t('athlete')], priority: 91 },
  { pattern: /\bsecretar(?:y|ies)\b/gi, tags: [t('secretary')], priority: 91 },
  { pattern: /\bceo\b|\bchief executives?\b/gi, tags: [t('ceo')], priority: 91 },
  { pattern: /\bexecutives?\b/gi, tags: [t('executive')], priority: 90 },
  { pattern: /\breceptionists?\b/gi, tags: [t('receptionist')], priority: 91 },
  { pattern: /\bcleaners?\b|\bjanitors?\b|\bcustodians?\b/gi, tags: [t('cleaner')], priority: 91 },
  { pattern: /\bconstruction workers?\b|\bbuilders?\b/gi, tags: [t('construction worker'), t('hard hat'), t('safety vest')], priority: 93 },
  { pattern: /\bcarpenters?\b/gi, tags: [t('carpenter')], priority: 91 },
  { pattern: /\bmechanics?\b/gi, tags: [t('mechanic')], priority: 91 },
  { pattern: /\bfarmers?\b/gi, tags: [t('farmer')], priority: 91 },
  { pattern: /\bfisherm[ae]n\b/gi, tags: [t('fisherman')], priority: 91 },
  { pattern: /\btaxi drivers?\b|\bcab drivers?\b/gi, tags: [t('taxi driver')], priority: 92 },
  { pattern: /\btruck drivers?\b|\btruckers?\b/gi, tags: [t('truck driver')], priority: 92 },
  { pattern: /\btrain drivers?\b/gi, tags: [t('train driver')], priority: 92 },
  { pattern: /\btrain conductors?\b/gi, tags: [t('train conductor')], priority: 92 },
  { pattern: /\bdrivers?\b|\bchauffeurs?\b/gi, tags: [t('driver')], priority: 89 },
  { pattern: /\bflight attendants?\b|\bcabin crew\b|\bstewardess(?:es)?\b/gi, tags: [t('flight attendant')], priority: 92 },
  { pattern: /\bairline pilots?\b|\bpilots?\b/gi, tags: [t('pilot')], priority: 91 },
  { pattern: /\bsoldiers?\b|\bjsdf\b/gi, tags: [t('soldier'), t('military uniform')], priority: 92 },
  { pattern: /\bpolice officers?\b|\bpolicewomen\b|\bpolicewoman\b|\bcops?\b/gi, tags: [t('police officer'), t('police uniform')], priority: 92 },
  { pattern: /\bfirefighters?\b|\bfirem[ae]n\b/gi, tags: [t('firefighter'), t('firefighter uniform')], priority: 92 },
  { pattern: /\bsecurity guards?\b/gi, tags: [t('security guard'), t('security uniform')], priority: 92 },
  { pattern: /\bparamedics?\b/gi, tags: [t('paramedic')], priority: 91 },
  { pattern: /\bjudges?\b/gi, tags: [t('judge')], priority: 90 },
  { pattern: /\blawyers?\b|\battorneys?\b/gi, tags: [t('lawyer')], priority: 91 },
  { pattern: /\bmailm[ae]n\b|\bpostm[ae]n\b|\bdelivery workers?\b/gi, tags: [t('mailman')], priority: 92 },
  { pattern: /\bbaristas?\b/gi, tags: [t('barista')], priority: 91 },
  { pattern: /\bhairdressers?\b|\bhairstylists?\b|\bbarbers?\b/gi, tags: [t('hairdresser')], priority: 91 },
  { pattern: /\bdetectives?\b/gi, tags: [t('detective')], priority: 91 },
  { pattern: /\bfortune tellers?\b/gi, tags: [t('fortune teller')], priority: 92 },
  { pattern: /\bhard hats?\b|\bsafety helmets?\b/gi, tags: [t('hard hat')], priority: 92 },
  { pattern: /\bsafety vests?\b|\breflective vests?\b/gi, tags: [t('safety vest')], priority: 92 },
  { pattern: /\bcamouflage uniforms?\b|\bcamo uniforms?\b/gi, tags: [t('camouflage uniform')], priority: 92 },
  { pattern: /\bheadsets?\b/gi, tags: [t('headset')], priority: 90 },
  { pattern: /\bwizards?\b|\bsorcerers?\b|\bsorceress(?:es)?\b/gi, tags: [t('mage')], priority: 87 },
  { pattern: /\bpaladins?\b/gi, tags: [t('knight')], priority: 87 },
  { pattern: /\bkunoichi\b|\bfemale ninja\b/gi, tags: [t('kunoichi')], priority: 91 },
  { pattern: /\bshinobi\b/gi, tags: [t('ninja')], priority: 87 },
  { pattern: /\bcyborgs?\b/gi, tags: [t('android')], priority: 87 },
  { pattern: /\bkittens?\b/gi, tags: [t('cat')], priority: 84 },
  { pattern: /\bpupp(?:y|ies)\b/gi, tags: [t('dog')], priority: 84 },
  { pattern: /\bbunn(?:y|ies)\b/gi, tags: [t('rabbit')], priority: 84 },
  { pattern: /\bravens?\b/gi, tags: [t('raven')], priority: 86 },
  { pattern: /\bserpents?\b/gi, tags: [t('snake')], priority: 84 },
  { pattern: /\blone\b|\balone\b|\bsolitary\b/gi, tags: [t('solo')], priority: 82 },
  { pattern: /\bgirl\b/gi, tags: [t('1girl')], priority: 81 },
  { pattern: /\bwoman\b|\blady\b/gi, tags: [t('1girl'), t('woman', '女性', 'character')], priority: 81 },
  { pattern: /\bboy\b/gi, tags: [t('1boy')], priority: 81 },
  { pattern: /\bman\b/gi, tags: [t('1boy'), t('man', '男性', 'character')], priority: 81 },

  // ================= HAIR, EYES, EARS, TAILS, WINGS =================
  { pattern: /\bsilver[- ]haired\b/gi, tags: [t('silver hair')], priority: 95 },
  { pattern: /\bwhite[- ]haired\b/gi, tags: [t('white hair')], priority: 95 },
  { pattern: /\bblack[- ]haired\b|\bdark[- ]haired\b/gi, tags: [t('black hair')], priority: 95 },
  { pattern: /\bblonde?[- ]haired\b|\bgolden[- ]haired\b|\bblonde? hair\b/gi, tags: [t('blonde hair')], priority: 95 },
  { pattern: /\bpink[- ]haired\b|\bpink hair\b/gi, tags: [t('pink hair')], priority: 95 },
  { pattern: /\blight blue[- ]haired\b|\baqua[- ]haired\b/gi, tags: [t('light blue hair')], priority: 95 },
  { pattern: /\bblue[- ]haired\b|\bblue hair\b/gi, tags: [t('blue hair')], priority: 95 },
  { pattern: /\bred[- ]haired\b|\bcrimson[- ]haired\b|\bred hair\b/gi, tags: [t('red hair')], priority: 95 },
  { pattern: /\bbrown[- ]haired\b|\bchestnut[- ]haired\b|\bbrown hair\b/gi, tags: [t('brown hair')], priority: 95 },
  { pattern: /\bgreen[- ]haired\b|\bgreen hair\b/gi, tags: [t('green hair')], priority: 95 },
  { pattern: /\bpurple[- ]haired\b|\bviolet[- ]haired\b|\bpurple hair\b/gi, tags: [t('purple hair')], priority: 95 },
  { pattern: /\borange[- ]haired\b|\bginger[- ]haired\b|\borange hair\b/gi, tags: [t('orange hair')], priority: 95 },
  { pattern: /\bgr[ae]y[- ]haired\b|\bgr[ae]y hair\b/gi, tags: [t('grey hair')], priority: 95 },
  { pattern: /\bflowing hair\b|\bwindblown hair\b|\bhair (?:blowing|fluttering) in the wind\b/gi, tags: [t('floating hair')], priority: 94 },
  { pattern: /\btwin[- ]?tails\b|\bpigtails\b/gi, tags: [t('twintails')], priority: 92 },
  { pattern: /\bbraided hair\b|\bbraids\b/gi, tags: [t('braid')], priority: 90 },
  { pattern: /\bblue[- ]eyed\b/gi, tags: [t('blue eyes')], priority: 95 },
  { pattern: /\bred[- ]eyed\b|\bcrimson[- ]eyed\b/gi, tags: [t('red eyes')], priority: 95 },
  { pattern: /\bgreen[- ]eyed\b|\bemerald[- ]eyed\b|\bemerald eyes\b/gi, tags: [t('green eyes')], priority: 95 },
  { pattern: /\bgolden[- ]eyed\b|\byellow[- ]eyed\b|\byellow eyes\b/gi, tags: [t('golden eyes')], priority: 95 },
  { pattern: /\bpurple[- ]eyed\b|\bviolet[- ]eyed\b|\bviolet eyes\b/gi, tags: [t('purple eyes')], priority: 95 },
  { pattern: /\bpink[- ]eyed\b/gi, tags: [t('pink eyes')], priority: 95 },
  { pattern: /\bbrown[- ]eyed\b/gi, tags: [t('brown eyes')], priority: 95 },
  { pattern: /\bamber[- ]eyed\b/gi, tags: [t('amber eyes')], priority: 95 },
  { pattern: /\baqua[- ]eyed\b|\bcyan eyes\b/gi, tags: [t('aqua eyes')], priority: 95 },
  { pattern: /\bgr[ae]y[- ]eyed\b|\bsilver eyes\b/gi, tags: [t('grey eyes')], priority: 95 },
  { pattern: /\bodd eyes\b|\bmismatched eyes\b/gi, tags: [t('heterochromia')], priority: 93 },
  { pattern: /\bblushing\b|\brosy cheeks\b|\bflushed cheeks\b/gi, tags: [t('blush')], priority: 90 },
  { pattern: /\belf ears\b|\bpointed ears\b/gi, tags: [t('pointy ears')], priority: 93 },
  { pattern: /\bbunny ears\b/gi, tags: [t('rabbit ears')], priority: 93 },
  { pattern: /\bfluffy tails?\b/gi, tags: [t('fluffy tail')], priority: 94 },
  { pattern: /\bwagging(?: her| his| its)? tail\b|\btail wagging\b/gi, tags: [t('wagging tail')], priority: 94 },
  { pattern: /\bfox tails?\b/gi, tags: [t('fox tail')], priority: 93 },
  { pattern: /\bcat tails?\b/gi, tags: [t('cat tail')], priority: 93 },
  { pattern: /\bwolf tails?\b/gi, tags: [t('wolf tail')], priority: 93 },
  { pattern: /\bdog tails?\b/gi, tags: [t('dog tail')], priority: 93 },
  { pattern: /\bdragon tails?\b/gi, tags: [t('dragon tail')], priority: 93 },
  { pattern: /\bdemon tails?\b|\bdevil tails?\b/gi, tags: [t('demon tail')], priority: 93 },
  { pattern: /\bnine[- ]tailed\b|\bnine tails\b/gi, tags: [t('nine tails')], priority: 93 },
  { pattern: /\bdevil horns\b/gi, tags: [t('demon horns')], priority: 93 },
  { pattern: /\bwhite wings\b|\bangelic wings\b/gi, tags: [t('angel wings')], priority: 93 },
  { pattern: /\bdemonic wings\b/gi, tags: [t('demon wings')], priority: 93 },
  { pattern: /\beyeglasses\b|\bspectacles\b/gi, tags: [t('glasses')], priority: 90 },
  { pattern: /\bround glasses\b/gi, tags: [t('round eyewear')], priority: 92 },
  { pattern: /\bslender\b|\bskinny\b|\bslim\b/gi, tags: [t('slender'), t('skinny')], priority: 90 },
  { pattern: /\baverage build\b/gi, tags: [t('average build')], priority: 91 },
  { pattern: /\bcurvy\b|\bchubby\b|\bplump\b/gi, tags: [t('curvy'), t('chubby')], priority: 90 },
  { pattern: /\bmuscular\b|\btoned\b/gi, tags: [t('muscular'), t('toned')], priority: 90 },
  { pattern: /\blarge build\b|\bheavyset\b/gi, tags: [t('large build'), t('heavy')], priority: 91 },
  { pattern: /\bbaby\b|\binfant\b/gi, tags: [t('baby')], priority: 90 },
  { pattern: /\btoddler\b/gi, tags: [t('toddler')], priority: 90 },
  { pattern: /\bteenager\b|\bteen\b/gi, tags: [t('teenager')], priority: 90 },
  { pattern: /\bmiddle[- ]aged\b/gi, tags: [t('middle aged')], priority: 91 },
  { pattern: /\belderly\b/gi, tags: [t('elderly')], priority: 90 },
  { pattern: /\bbusiness suit\b/gi, tags: [t('business suit')], priority: 91 },
  { pattern: /\bintellectual\b/gi, tags: [t('intellectual')], priority: 90 },
  { pattern: /\bathletic\b|\bsporty\b/gi, tags: [t('athletic'), t('sporty')], priority: 90 },
  { pattern: /\bglamorous\b/gi, tags: [t('glamorous')], priority: 90 },
  { pattern: /\bnightlife\b/gi, tags: [t('nightlife')], priority: 90 },
  { pattern: /\bhostess\b/gi, tags: [t('hostess')], priority: 90 },
  { pattern: /\bbald\b|\bskinhead\b/gi, tags: [t('bald')], priority: 90 },
  { pattern: /\bbuzz cut\b|\bcrew cut\b/gi, tags: [t('buzz cut')], priority: 91 },
  { pattern: /\bstubble\b/gi, tags: [t('stubble')], priority: 90 },
  { pattern: /\bmoust?ache\b/gi, tags: [t('mustache')], priority: 90 },
  { pattern: /\bgoatee\b/gi, tags: [t('goatee')], priority: 90 },
  { pattern: /\bbeard(?:ed)?\b/gi, tags: [t('beard')], priority: 90 },
  { pattern: /\bfreckles?\b/gi, tags: [t('freckles')], priority: 90 },
  { pattern: /\bfacial scar\b/gi, tags: [t('facial scar')], priority: 92 },

  // ================= CLOTHING & SCHOOL ITEMS =================
  { pattern: /\brandoseru\b/gi, tags: [t('randoseru')], priority: 92 },
  { pattern: /\byellow cap\b|\bschool hat\b|\byellow hat\b/gi, tags: [t('yellow cap')], priority: 92 },
  { pattern: /\bgym uniform\b|\bpe uniform\b/gi, tags: [t('gym uniform')], priority: 92 },
  { pattern: /\buwabaki\b|\bindoor shoes\b/gi, tags: [t('uwabaki')], priority: 91 },
  { pattern: /\btextbooks?\b/gi, tags: [t('textbook')], priority: 89 },
  { pattern: /\bnotebooks?\b/gi, tags: [t('notebook')], priority: 88 },
  { pattern: /\bqipao\b/gi, tags: [t('china dress')], priority: 90 },
  { pattern: /\bcloak\b/gi, tags: [t('cape')], priority: 85 },
  { pattern: /\bparka\b/gi, tags: [t('hoodie')], priority: 86 },
  { pattern: /\btights\b|\bstockings\b/gi, tags: [t('pantyhose')], priority: 86 },
  { pattern: /\bheadband\b/gi, tags: [t('hairband')], priority: 86 },
  { pattern: /\bpendant\b/gi, tags: [t('necklace')], priority: 85 },
  { pattern: /\bplush(?:ie)?\b|\bstuffed toy\b|\bteddy bear\b/gi, tags: [t('holding plushie')], priority: 84 },
  { pattern: /\bschool desk\b|\bdesks?\b/gi, tags: [t('desk')], priority: 87 },
  { pattern: /\bblackboard\b|\bchalkboard\b/gi, tags: [t('blackboard')], priority: 89 },

  // ================= EXPRESSIONS, POSES & ACTIONS =================
  { pattern: /\bsmiling (?:cheerfully|happily|joyfully)\b|\b(?:cheerful|happy|joyful) smile\b/gi, tags: [t('smile'), t('happy')], priority: 94 },
  { pattern: /\bsmiling (?:gently|softly|warmly|sweetly|faintly)\b|\b(?:gentle|soft|warm|sweet|faint) smile\b/gi, tags: [t('gentle smile')], priority: 94 },
  { pattern: /\bsmiling (?:brightly|widely)\b|\b(?:bright|big|wide) smile\b/gi, tags: [t('smile'), t('grin')], priority: 94 },
  { pattern: /\bsmiling shyly\b|\bshy smile\b/gi, tags: [t('smile'), t('shy')], priority: 94 },
  { pattern: /\bsmiling confidently\b|\bconfident smile\b/gi, tags: [t('smile'), t('confident')], priority: 94 },
  { pattern: /\bsmiling\b|\bsmiles\b|\bsmile\b/gi, tags: [t('smile')], priority: 87 },
  { pattern: /\blaughing\b|\blaughs\b|\bgiggling\b/gi, tags: [t('laughing')], priority: 88 },
  { pattern: /\bcrying\b|\bweeping\b|\bsobbing\b|\bteary[- ]eyed\b/gi, tags: [t('crying')], priority: 88 },
  { pattern: /\bwinking\b|\bwinks\b/gi, tags: [t('wink')], priority: 88 },
  { pattern: /\bpouting\b|\bpouts\b/gi, tags: [t('pout')], priority: 88 },
  { pattern: /\bgrinning\b|\bgrins\b/gi, tags: [t('grin')], priority: 88 },
  { pattern: /\bsmirking\b|\bsmirks\b/gi, tags: [t('smirk')], priority: 88 },
  { pattern: /\bcheerfully\b|\bcheerful\b|\bhappily\b|\bjoyfully\b|\bjoyful\b/gi, tags: [t('happy')], priority: 84 },
  { pattern: /\bemotionless\b|\bblank expression\b/gi, tags: [t('expressionless')], priority: 89 },
  { pattern: /\bdrowsy\b/gi, tags: [t('sleepy')], priority: 86 },
  { pattern: /\blooking at (?:the )?(?:viewer|camera)\b|\bstaring at (?:the )?(?:viewer|camera)\b|\beye contact\b/gi, tags: [t('looking at viewer')], priority: 94 },
  { pattern: /\blooking back(?: over (?:her|his|their) shoulder)?\b|\bglancing back\b/gi, tags: [t('looking back')], priority: 94 },
  { pattern: /\blooking up\b|\bgazing up\b/gi, tags: [t('looking up')], priority: 92 },
  { pattern: /\blooking down\b|\bgazing down\b/gi, tags: [t('looking down')], priority: 92 },
  { pattern: /\blooking away\b|\blooking aside\b/gi, tags: [t('looking away')], priority: 92 },
  { pattern: /\blooking to the side\b/gi, tags: [t('looking to the side')], priority: 92 },
  { pattern: /\blooking out (?:the |a )?window\b/gi, tags: [t('looking outside', '外を見ている', 'pose'), t('window')], priority: 93 },
  { pattern: /\beyes closed\b|\bclosing (?:her|his|their) eyes\b/gi, tags: [t('closed eyes')], priority: 92 },
  { pattern: /\btilting (?:her|his|their) head\b/gi, tags: [t('head tilt')], priority: 92 },
  { pattern: /\bholding hands\b/gi, tags: [t('holding hands')], priority: 95 },
  { pattern: /\bholding (?:her |his |its )?own tail\b/gi, tags: [t('holding own tail')], priority: 95 },
  { pattern: /\breading(?:\s+a\s+book)?\b/gi, tags: [t('reading'), t('holding book')], priority: 90 },
  { pattern: /\bsitting on (?:a |the )?chair\b/gi, tags: [t('sitting on chair')], priority: 92 },
  { pattern: /\bsitting\b|\bsits\b|\bseated\b/gi, tags: [t('sitting')], priority: 85 },
  { pattern: /\bstanding\b|\bstands\b/gi, tags: [t('standing')], priority: 85 },
  { pattern: /\bwalking\b|\bwalks\b|\bstrolling\b/gi, tags: [t('walking')], priority: 85 },
  { pattern: /\brunning\b|\bruns\b|\bsprinting\b/gi, tags: [t('running')], priority: 85 },
  { pattern: /\bjumping\b|\bjumps\b|\bleaping\b/gi, tags: [t('jumping')], priority: 85 },
  { pattern: /\bfloating\b|\blevitating\b|\bhovering\b/gi, tags: [t('floating')], priority: 85 },
  { pattern: /\bflying\b|\bsoaring\b/gi, tags: [t('flying')], priority: 85 },
  { pattern: /\bdancing\b|\btwirl(?:ing)?\b/gi, tags: [t('dancing')], priority: 85 },
  { pattern: /\bsleeping\b|\basleep\b|\bnapping\b/gi, tags: [t('sleeping')], priority: 85 },
  { pattern: /\blying down\b|\blaying down\b|\breclining\b/gi, tags: [t('lying')], priority: 88 },
  { pattern: /\bcrouching\b/gi, tags: [t('squatting')], priority: 86 },
  { pattern: /\bembracing\b/gi, tags: [t('hugging')], priority: 86 },
  { pattern: /\bwaving(?: (?:her|his|their) hand)?\b/gi, tags: [t('waving')], priority: 88 },
  { pattern: /\bcasting (?:a )?(?:spell|magic)\b/gi, tags: [t('casting spell')], priority: 91 },
  { pattern: /\breaching out(?: (?:her|his|their) hand)?\b|\boutstretched hand\b/gi, tags: [t('reaching out')], priority: 91 },
  { pattern: /\bcrossing (?:her|his|their) arms\b/gi, tags: [t('arms crossed')], priority: 91 },
  { pattern: /\bv[- ]sign\b/gi, tags: [t('peace sign')], priority: 88 },

  // ================= CAMERA & COMPOSITION =================
  { pattern: /\bclose[- ]?up(?:\s+shot)?\b/gi, tags: [t('close-up')], priority: 92 },
  { pattern: /\bfull[- ]?body(?:\s+shot)?\b/gi, tags: [t('full body')], priority: 92 },
  { pattern: /\bupper[- ]?body(?:\s+shot)?\b|\bbust shot\b|\bwaist[- ]?up\b/gi, tags: [t('upper body')], priority: 92 },
  { pattern: /\bwide[- ]?angle(?:\s+shot)?\b|\bwide shot\b/gi, tags: [t('wide shot')], priority: 92 },
  { pattern: /\blow[- ]?angle(?:\s+shot)?\b/gi, tags: [t('from below')], priority: 92 },
  { pattern: /\bhigh[- ]?angle(?:\s+shot)?\b|\bbird'?s[- ]?eye view\b/gi, tags: [t('from above')], priority: 92 },
  { pattern: /\bback view\b/gi, tags: [t('from behind')], priority: 90 },
  { pattern: /\bside profile\b|\bin profile\b/gi, tags: [t('profile')], priority: 90 },
  { pattern: /\bside view\b/gi, tags: [t('from side')], priority: 90 },

  // ================= BACKGROUNDS, WEATHER & LIGHTING =================
  { pattern: /\bafter school\b/gi, tags: [t('after school')], priority: 90 },
  { pattern: /\bwoods\b/gi, tags: [t('forest')], priority: 84 },
  { pattern: /\bseaside\b/gi, tags: [t('beach')], priority: 86 },
  { pattern: /\bsea\b/gi, tags: [t('ocean')], priority: 82 },
  { pattern: /\bcathedral\b/gi, tags: [t('church')], priority: 86 },
  { pattern: /\bcastle\b/gi, tags: [t('fantasy castle')], priority: 85 },
  { pattern: /\bdawn\b/gi, tags: [t('sunrise')], priority: 86 },
  { pattern: /\bdusk\b/gi, tags: [t('sunset')], priority: 86 },
  { pattern: /\bdaytime\b/gi, tags: [t('day')], priority: 84 },
  { pattern: /\bhot spring\b/gi, tags: [t('onsen')], priority: 89 },
  { pattern: /\bbookshelf\b|\bbookshelves\b/gi, tags: [t('library')], priority: 85 },
  { pattern: /\bplayground\b/gi, tags: [t('playground')], priority: 89 },
  { pattern: /\btyphoons?\b|\bcyclones?\b/gi, tags: [t('typhoon')], priority: 92 },
  { pattern: /\bhurricanes?\b/gi, tags: [t('hurricane')], priority: 92 },
  { pattern: /\bthunderstorms?\b/gi, tags: [t('thunderstorm')], priority: 92 },
  { pattern: /\bstrong winds?\b|\bgale\b/gi, tags: [t('strong wind')], priority: 92 },
  { pattern: /\bheavy rain\b|\bdownpour\b|\bpouring rain\b/gi, tags: [t('heavy rain')], priority: 93 },
  { pattern: /\brain shower\b|\bsunshower\b/gi, tags: [t('rain shower')], priority: 92 },
  { pattern: /\bdrizzle\b|\blight rain\b/gi, tags: [t('drizzle')], priority: 90 },
  { pattern: /\brainy season\b/gi, tags: [t('rainy season')], priority: 92 },
  { pattern: /\bdouble rainbow\b/gi, tags: [t('double rainbow')], priority: 93 },
  { pattern: /\bmorning mist\b/gi, tags: [t('mist'), t('morning')], priority: 92 },
  { pattern: /\bblizzard\b|\bsnowstorm\b/gi, tags: [t('blizzard')], priority: 92 },
  { pattern: /\bmeteor shower\b/gi, tags: [t('meteor shower')], priority: 93 },
  { pattern: /\bshooting stars?\b/gi, tags: [t('shooting star')], priority: 92 },
  { pattern: /\bclear sky\b/gi, tags: [t('clear sky')], priority: 91 },
  { pattern: /\bovercast(?:\s+sky)?\b/gi, tags: [t('overcast')], priority: 90 },
  { pattern: /\bdark clouds?\b|\bstorm clouds?\b|\brain clouds?\b/gi, tags: [t('dark clouds')], priority: 91 },
  { pattern: /\bwet street\b|\bwet road\b|\bwet pavement\b/gi, tags: [t('wet street')], priority: 91 },
  { pattern: /\bpuddles?\b/gi, tags: [t('puddle')], priority: 89 },
  { pattern: /\bdrinking coffee\b/gi, tags: [t('drinking coffee')], priority: 93 },
  { pattern: /\blooking at (?:a |her |his |the )?(?:smart)?phone\b/gi, tags: [t('looking at phone')], priority: 93 },
  { pattern: /\briding (?:a )?(?:bicycle|bike)\b|\bcycling\b/gi, tags: [t('riding bicycle')], priority: 92 },
  { pattern: /\bclear umbrella\b|\btransparent umbrella\b|\bvinyl umbrella\b/gi, tags: [t('clear umbrella')], priority: 92 },
  { pattern: /\btrain station\b/gi, tags: [t('train station')], priority: 91 },
  { pattern: /\brailroad crossing\b|\btrain tracks\b/gi, tags: [t('railroad crossing')], priority: 91 },
  { pattern: /\bconvenience store\b/gi, tags: [t('convenience store')], priority: 91 },
  { pattern: /\bshopping street\b/gi, tags: [t('shopping street')], priority: 91 },
  { pattern: /\bnight view\b|\bcity lights\b/gi, tags: [t('night view')], priority: 90 },
  { pattern: /\brain(?:ing|fall)?\b/gi, tags: [t('rain')], priority: 82 },
  { pattern: /\bsnow(?:ing|fall)?\b/gi, tags: [t('snow')], priority: 82 },
  { pattern: /\bflames?\b/gi, tags: [t('fire')], priority: 83 },
  { pattern: /\bthunder\b/gi, tags: [t('lightning')], priority: 84 },
  { pattern: /\bgolden hour(?:\s+lighting|\s+light)?\b/gi, tags: [t('golden hour')], priority: 93 },
  { pattern: /\bsunlight filtering through (?:the )?(?:trees|leaves)\b/gi, tags: [t('dappled sunlight')], priority: 94 },
  { pattern: /\bsunbeams?\b|\bgod rays\b|\blight rays\b|\brays of (?:sun)?light\b|\bshafts of light\b/gi, tags: [t('sunbeams')], priority: 92 },
  { pattern: /\bmoonbeams?\b/gi, tags: [t('moonlight')], priority: 90 },
  { pattern: /\bbacklit\b|\brim light(?:ing)?\b/gi, tags: [t('backlighting')], priority: 92 },
  { pattern: /\bdramatic rim lighting\b/gi, tags: [t('dramatic lighting'), t('backlighting')], priority: 95 },
  { pattern: /\bsoft volumetric lighting\b/gi, tags: [t('soft lighting'), t('volumetric lighting')], priority: 95 },
  { pattern: /\bvolumetric light(?:ing)?\b/gi, tags: [t('volumetric lighting')], priority: 92 },
  { pattern: /\bsoft light(?:ing)?\b/gi, tags: [t('soft lighting')], priority: 91 },
  { pattern: /\bwarm light(?:ing)?\b/gi, tags: [t('warm lighting', 'あたたかい光', 'background')], priority: 90 },
  { pattern: /\bneon lights?\b|\bneon glow\b/gi, tags: [t('neon lights')], priority: 91 },
  { pattern: /\bblurred background\b|\bshallow depth of field\b/gi, tags: [t('depth of field')], priority: 92 },

  // ================= QUALITY & ART STYLES =================
  { pattern: /\b(?:highly|extremely|ultra|hyper|very)[- ]detailed\b/gi, tags: [t('ultra-detailed')], priority: 93 },
  { pattern: /\bintricately detailed\b/gi, tags: [t('intricate details')], priority: 93 },
  { pattern: /\bhigh quality\b|\btop quality\b/gi, tags: [t('best quality')], priority: 92 },
  { pattern: /\bhigh resolution\b|\bhigh[- ]?res\b|\b8k\b|\b4k\b/gi, tags: [t('highres')], priority: 91 },
  { pattern: /\banime[- ]?(?:style|illustration|aesthetic|art)\b/gi, tags: [t('anime style')], priority: 93 },
  { pattern: /\bwatercolor(?:\s+(?:painting|style|illustration|art))?\b/gi, tags: [t('watercolor')], priority: 92 },
  { pattern: /\boil painting(?:\s+style)?\b/gi, tags: [t('oil painting')], priority: 92 },
  { pattern: /\bink wash painting(?:\s+style)?\b|\bsumi-e\b/gi, tags: [t('ink wash painting')], priority: 93 },
  { pattern: /\bpixel art(?:\s+style)?\b/gi, tags: [t('pixel art')], priority: 92 },
  { pattern: /\bphoto[- ]?realistic\b|\bhyperrealistic\b|\brealistic\b/gi, tags: [t('photorealistic')], priority: 91 },
  { pattern: /\bcinematic composition\b/gi, tags: [t('cinematic'), t('cinematic composition', '映画的な構図', 'pose')], priority: 93 },
  { pattern: /\bblack and white\b/gi, tags: [t('monochrome')], priority: 92 },
  { pattern: /\bvivid colors\b/gi, tags: [t('vibrant colors')], priority: 91 },
  { pattern: /\bsoft colors\b|\bpastel palette\b/gi, tags: [t('pastel colors')], priority: 91 },
  { pattern: /\bwarm tones\b|\bwarm palette\b/gi, tags: [t('warm colors')], priority: 90 },
  { pattern: /\bcool tones\b|\bcool palette\b/gi, tags: [t('cool colors')], priority: 90 },
  { pattern: /\bice cream\b/gi, tags: [t('ice cream', 'アイスクリーム', 'clothing')], priority: 89 },
  { pattern: /\bpark bench\b/gi, tags: [t('park'), t('bench', 'ベンチ', 'background')], priority: 89 },

  // ================= MEDICAL, SCIENCE, GENETICS & LABORATORY =================
  { pattern: /\bdouble helix\b|\bdna helix\b|\bdna strand\b/gi, tags: [t('double helix'), t('dna')], priority: 95 },
  { pattern: /\bgene editing\b|\bcrispr\b/gi, tags: [t('gene editing')], priority: 94 },
  { pattern: /\bgenetic engineering\b|\bbiotechnology\b/gi, tags: [t('genetic engineering')], priority: 94 },
  { pattern: /\bgenes?\b/gi, tags: [t('gene'), t('dna')], priority: 91 },
  { pattern: /\bdna\b/gi, tags: [t('dna')], priority: 92 },
  { pattern: /\bgenetics?\b/gi, tags: [t('genetics')], priority: 91 },
  { pattern: /\bchromosomes?\b/gi, tags: [t('chromosome')], priority: 91 },
  { pattern: /\bgenomes?\b/gi, tags: [t('genome')], priority: 91 },
  { pattern: /\bred blood cells?\b/gi, tags: [t('red blood cell')], priority: 93 },
  { pattern: /\bwhite blood cells?\b/gi, tags: [t('white blood cell')], priority: 93 },
  { pattern: /\bnerve cells?\b|\bneurons?\b/gi, tags: [t('neuron')], priority: 92 },
  { pattern: /\bstem cells?\b/gi, tags: [t('stem cell')], priority: 92 },
  { pattern: /\banatomical heart\b/gi, tags: [t('anatomical heart')], priority: 92 },
  { pattern: /\bspecimen jars?\b/gi, tags: [t('specimen jar')], priority: 92 },
  { pattern: /\blooking through (?:a |the )?microscope\b|\busing (?:a |the )?microscope\b/gi, tags: [t('looking through microscope'), t('microscope')], priority: 95 },
  { pattern: /\bconducting (?:an? )?experiments?\b|\bscience experiments?\b/gi, tags: [t('conducting experiment')], priority: 93 },
  { pattern: /\bexamining\b|\binspecting\b|\bresearching\b/gi, tags: [t('examining')], priority: 86 },
  { pattern: /\blab coat\b|\bwhite coat\b|\bdoctor'?s coat\b/gi, tags: [t('lab coat')], priority: 94 },
  { pattern: /\btest tubes?\b/gi, tags: [t('test tube')], priority: 92 },
  { pattern: /\berlenmeyer flask\b|\bconical flask\b|\bflasks?\b/gi, tags: [t('flask')], priority: 92 },
  { pattern: /\bbeakers?\b/gi, tags: [t('beaker')], priority: 91 },
  { pattern: /\bpetri dish(?:es)?\b|\bculture dish(?:es)?\b/gi, tags: [t('petri dish')], priority: 93 },
  { pattern: /\bpipettes?\b|\bmicropipettes?\b|\bdropper\b/gi, tags: [t('pipette')], priority: 91 },
  { pattern: /\bcentrifuges?\b/gi, tags: [t('centrifuge')], priority: 91 },
  { pattern: /\bscience lab(?:oratory)?\b|\bchemistry lab\b|\bbiology lab\b/gi, tags: [t('science lab')], priority: 93 },
  { pattern: /\bresearch lab(?:oratory)?\b|\blaboratory\b|\blab\b/gi, tags: [t('laboratory')], priority: 90 },
  { pattern: /\bchemical formulas?\b|\bstructural formulas?\b/gi, tags: [t('chemical formula')], priority: 93 },
  { pattern: /\bperiodic table\b/gi, tags: [t('periodic table')], priority: 93 },
  { pattern: /\bmath blackboard\b|\bchalkboard equations?\b|\bmathematical formulas?\b/gi, tags: [t('math blackboard')], priority: 94 },
  { pattern: /\bhospital beds?\b/gi, tags: [t('hospital bed')], priority: 94 },
  { pattern: /\bhospital rooms?\b/gi, tags: [t('hospital room')], priority: 93 },
  { pattern: /\boperating rooms?\b|\bsurgery rooms?\b/gi, tags: [t('operating room')], priority: 93 },
  { pattern: /\bexamination rooms?\b|\bclinic rooms?\b/gi, tags: [t('examination room')], priority: 93 },
  { pattern: /\bsurgical masks?\b|\bmedical masks?\b|\bface masks?\b/gi, tags: [t('surgical mask')], priority: 93 },
  { pattern: /\bmedical eyepatch\b|\bwhite eyepatch\b/gi, tags: [t('medical eyepatch')], priority: 93 },
  { pattern: /\biv drips?\b|\biv stands?\b|\bintravenous drip\b/gi, tags: [t('iv drip')], priority: 93 },
  { pattern: /\bfirst aid kits?\b|\bmedical kits?\b/gi, tags: [t('first aid kit')], priority: 93 },
  { pattern: /\bplaster casts?\b|\barm casts?\b|\bleg casts?\b/gi, tags: [t('plaster cast')], priority: 92 },
  { pattern: /\bband[- ]?aids?\b|\badhesive bandages?\b/gi, tags: [t('bandaid')], priority: 92 },
  { pattern: /\bx[- ]?rays?\b|\bradiographs?\b/gi, tags: [t('x-ray')], priority: 92 },
  { pattern: /\belectrocardiograms?\b|\becg\b|\bekg\b|\bheart monitors?\b/gi, tags: [t('electrocardiogram')], priority: 93 },
  { pattern: /\bmedicine capsules?\b|\bcapsules?\b/gi, tags: [t('medicine capsule')], priority: 90 },
  { pattern: /\bdoctors?\b|\bphysicians?\b/gi, tags: [t('doctor')], priority: 90 },
  { pattern: /\bsurgeons?\b/gi, tags: [t('surgeon')], priority: 90 },
  { pattern: /\bnurses?\b/gi, tags: [t('nurse')], priority: 90 },
  { pattern: /\bscientists?\b/gi, tags: [t('scientist')], priority: 91 },
  { pattern: /\bresearchers?\b/gi, tags: [t('researcher')], priority: 91 },

  // ================= WILDLIFE, FISH, BIRDS, ANIMALS & INSECTS =================
  { pattern: /\brainbow trout\b/gi, tags: [t('rainbow trout')], priority: 95 },
  { pattern: /\b(?:brook|brown) trout\b|\btrout\b/gi, tags: [t('trout')], priority: 92 },
  { pattern: /\bschool of fish\b|\bshoal of fish\b/gi, tags: [t('school of fish')], priority: 94 },
  { pattern: /\bflock of migratory birds\b/gi, tags: [t('flock of birds'), t('migratory birds')], priority: 95 },
  { pattern: /\bflock of birds\b/gi, tags: [t('flock of birds')], priority: 94 },
  { pattern: /\bmigratory birds?\b|\bmigrating birds?\b/gi, tags: [t('migratory birds')], priority: 93 },
  { pattern: /\bsnowy owls?\b/gi, tags: [t('snowy owl')], priority: 94 },
  { pattern: /\bbald eagles?\b/gi, tags: [t('eagle')], priority: 93 },
  { pattern: /\bsea turtles?\b/gi, tags: [t('sea turtle')], priority: 93 },
  { pattern: /\bmanta rays?\b/gi, tags: [t('manta ray')], priority: 93 },
  { pattern: /\bwhale sharks?\b/gi, tags: [t('whale shark')], priority: 93 },
  { pattern: /\bgreat white sharks?\b/gi, tags: [t('great white shark')], priority: 94 },
  { pattern: /\btropical fish(?:es)?\b/gi, tags: [t('tropical fish')], priority: 93 },
  { pattern: /\bdeep[- ]sea fish(?:es)?\b/gi, tags: [t('deep sea fish')], priority: 93 },
  { pattern: /\bfreshwater fish(?:es)?\b|\briver fish(?:es)?\b/gi, tags: [t('freshwater fish')], priority: 93 },
  { pattern: /\bstag beetles?\b/gi, tags: [t('stag beetle')], priority: 93 },
  { pattern: /\brhinoceros beetles?\b/gi, tags: [t('rhinoceros beetle')], priority: 93 },
  { pattern: /\bpraying mantis(?:es)?\b/gi, tags: [t('praying mantis')], priority: 93 },
  { pattern: /\bmarine life\b|\bsea creatures?\b/gi, tags: [t('marine life')], priority: 92 },
  { pattern: /\bbirds? of prey\b/gi, tags: [t('bird of prey')], priority: 92 },
  { pattern: /\bswimming\b|\bswims\b/gi, tags: [t('swimming')], priority: 87 },

  // ================= CURRENCY, COINS & BANKNOTES =================
  { pattern: /\b(?:(?:us|american)\s+)?dollar\s+bills?\s+(?:flying|floating|fluttering|scattering|falling)(?:\s+in\s+the\s+air)?\b|\b(?:flying|floating|fluttering|scattering)\s+(?:(?:us|american)\s+)?dollar\s+bills?\b/gi, tags: [t('us dollar bill'), t('flying money')], priority: 96 },
  { pattern: /\b(?:banknotes?|paper\s+money|money|cash|bills?)\s+(?:flying|floating|fluttering|scattering)(?:\s+in\s+the\s+air)?\b|\b(?:flying|floating|fluttering|scattering)\s+(?:banknotes?|paper\s+money|money|cash|bills?)\b/gi, tags: [t('flying money')], priority: 95 },
  { pattern: /\braining\s+(?:money|cash|bills?|dollar\s+bills?|coins?)\b|\bmoney\s+rain\b|\bcash\s+rain\b|\bmaking\s+it\s+rain\b/gi, tags: [t('raining money')], priority: 95 },
  { pattern: /\bflipping\s+(?:a\s+)?coin\b|\bcoin\s+(?:flip|toss)\b/gi, tags: [t('coin flip')], priority: 94 },
  { pattern: /\bcounting\s+(?:money|cash|bills?|banknotes?|coins?)\b/gi, tags: [t('counting money')], priority: 94 },
  { pattern: /\b(?:10,?000|ten\s+thousand)[- ]yen\s+(?:bill|banknote|note)s?\b/gi, tags: [t('10000 yen bill')], priority: 95 },
  { pattern: /\b(?:5,?000|five\s+thousand)[- ]yen\s+(?:bill|banknote|note)s?\b/gi, tags: [t('5000 yen bill')], priority: 95 },
  { pattern: /\b(?:2,?000|two\s+thousand)[- ]yen\s+(?:bill|banknote|note)s?\b/gi, tags: [t('2000 yen bill')], priority: 95 },
  { pattern: /\b(?:1,?000|one\s+thousand|thousand)[- ]yen\s+(?:bill|banknote|note)s?\b/gi, tags: [t('1000 yen bill')], priority: 95 },
  { pattern: /\b(?:500|five\s+hundred)[- ]yen\s+coins?\b/gi, tags: [t('500 yen coin')], priority: 95 },
  { pattern: /\b(?:100|one\s+hundred|hundred)[- ]yen\s+coins?\b/gi, tags: [t('100 yen coin')], priority: 95 },
  { pattern: /\b(?:50|fifty)[- ]yen\s+coins?\b/gi, tags: [t('50 yen coin')], priority: 95 },
  { pattern: /\b(?:10|ten)[- ]yen\s+coins?\b/gi, tags: [t('10 yen coin')], priority: 95 },
  { pattern: /\b(?:5|five)[- ]yen\s+coins?\b/gi, tags: [t('5 yen coin')], priority: 95 },
  { pattern: /\b(?:1|one)[- ]yen\s+coins?\b/gi, tags: [t('1 yen coin')], priority: 95 },
  { pattern: /\bjapanese\s+yen\b|\byen\s+coins?\b|\byen\s+bills?\b/gi, tags: [t('japanese yen')], priority: 93 },
  { pattern: /\boffering\s+coins?\b|\bshrine\s+offering\b/gi, tags: [t('offering coins')], priority: 93 },
  { pattern: /\bpiggy\s+banks?\b|\bcoin\s+banks?\b/gi, tags: [t('piggy bank')], priority: 93 },
  { pattern: /\b(?:100|hundred)[- ]dollar\s+(?:bill|banknote|note)s?\b/gi, tags: [t('100 dollar bill')], priority: 95 },
  { pattern: /\b(?:50|fifty)[- ]dollar\s+(?:bill|banknote|note)s?\b/gi, tags: [t('50 dollar bill')], priority: 95 },
  { pattern: /\b(?:20|twenty)[- ]dollar\s+(?:bill|banknote|note)s?\b/gi, tags: [t('20 dollar bill')], priority: 95 },
  { pattern: /\b(?:10|ten)[- ]dollar\s+(?:bill|banknote|note)s?\b/gi, tags: [t('10 dollar bill')], priority: 95 },
  { pattern: /\b(?:5|five)[- ]dollar\s+(?:bill|banknote|note)s?\b/gi, tags: [t('5 dollar bill')], priority: 95 },
  { pattern: /\b(?:1|one)[- ]dollar\s+(?:bill|banknote|note)s?\b/gi, tags: [t('1 dollar bill')], priority: 95 },
  { pattern: /\b(?:us|u\.s\.|american)\s+dollar\s+(?:bill|banknote|note)s?\b|\bdollar\s+(?:bill|banknote)s?\b|\bgreenbacks?\b/gi, tags: [t('us dollar bill')], priority: 94 },
  { pattern: /\b(?:us\s+)?dollar\s+coins?\b|\bsilver\s+dollars?\b/gi, tags: [t('dollar coin')], priority: 94 },
  { pattern: /\bquarter\s+(?:coin|dollar)s?\b|\b25[- ]cent\s+coins?\b|\bquarters?\b/gi, tags: [t('quarter coin')], priority: 92 },
  { pattern: /\bdime\s+coins?\b|\b10[- ]cent\s+coins?\b|\bdimes?\b/gi, tags: [t('dime coin')], priority: 92 },
  { pattern: /\bnickel\s+coins?\b|\b5[- ]cent\s+coins?\b|\bnickels?\b/gi, tags: [t('nickel coin')], priority: 92 },
  { pattern: /\bpenn(?:y|ies)\b|\b1[- ]cent\s+coins?\b|\bone[- ]cent\s+coins?\b/gi, tags: [t('penny')], priority: 92 },
  { pattern: /\bcent\s+coins?\b|\bcents?\b/gi, tags: [t('cent coin')], priority: 90 },
  { pattern: /\beuro\s+coins?\b|\beuro\s+cents?\b/gi, tags: [t('euro coin')], priority: 94 },
  { pattern: /\beuro\s+(?:banknotes?|bills?|notes?)\b|\beuros?\b/gi, tags: [t('euro banknote')], priority: 93 },
  { pattern: /\b(?:british\s+)?pound\s+coins?\b/gi, tags: [t('british pound coin')], priority: 94 },
  { pattern: /\b(?:british\s+)?pounds?(?:\s+(?:sterling|banknotes?|notes?|bills?))?\b/gi, tags: [t('british pound banknote')], priority: 92 },
  { pattern: /\bpence(?:\s+coins?)?\b/gi, tags: [t('pence coin')], priority: 92 },
  { pattern: /\bchinese\s+yuan\b|\brenminbi\b|\byuan\s+(?:banknotes?|bills?|coins?)\b/gi, tags: [t('chinese yuan')], priority: 94 },
  { pattern: /\b(?:south\s+)?korean\s+won\b|\bwon\s+(?:banknotes?|bills?|coins?)\b/gi, tags: [t('korean won')], priority: 94 },
  { pattern: /\bswiss\s+francs?\b/gi, tags: [t('swiss franc')], priority: 94 },
  { pattern: /\bcanadian\s+dollars?\b|\bloonies?\b|\btoonies?\b/gi, tags: [t('canadian dollar')], priority: 94 },
  { pattern: /\baustralian\s+dollars?\b|\baussie\s+dollars?\b/gi, tags: [t('australian dollar')], priority: 94 },
  { pattern: /\bindian\s+rupees?\b|\brupees?\b/gi, tags: [t('indian rupee')], priority: 93 },
  { pattern: /\brussian\s+ro?ubles?\b|\bro?ubles?\b/gi, tags: [t('russian ruble')], priority: 93 },
  { pattern: /\bthai\s+baht\b/gi, tags: [t('thai baht')], priority: 93 },
  { pattern: /\bmexican\s+pesos?\b/gi, tags: [t('mexican peso')], priority: 93 },
  { pattern: /\b(?:new\s+)?taiwan\s+dollars?\b/gi, tags: [t('taiwan dollar')], priority: 93 },
  { pattern: /\bhong\s+kong\s+dollars?\b/gi, tags: [t('hong kong dollar')], priority: 93 },
  { pattern: /\btreasure\s+coins?\b|\bpile\s+of\s+gold\s+coins?\b/gi, tags: [t('treasure coins')], priority: 94 },
  { pattern: /\bantique\s+coins?\b|\bancient\s+coins?\b|\bvintage\s+coins?\b|\bold\s+coins?\b/gi, tags: [t('antique coin')], priority: 93 },
  { pattern: /\bgold(?:en)?\s+coins?\b/gi, tags: [t('gold coin')], priority: 93 },
  { pattern: /\bsilver\s+coins?\b/gi, tags: [t('silver coin')], priority: 93 },
  { pattern: /\b(?:copper|bronze)\s+coins?\b/gi, tags: [t('copper coin')], priority: 93 },
  { pattern: /\bstacks?\s+of\s+(?:cash|money|bills?|banknotes?)\b|\bbundles?\s+of\s+(?:cash|money|bills?)\b|\bpiles?\s+of\s+(?:cash|money)\b/gi, tags: [t('stack of cash')], priority: 94 },
  { pattern: /\bwads?\s+of\s+(?:bills?|cash|money)\b|\brolls?\s+of\s+(?:bills?|cash)\b/gi, tags: [t('wad of bills')], priority: 94 },
  { pattern: /\bstacks?\s+of\s+coins?\b|\bpiles?\s+of\s+coins?\b|\bcoin\s+stacks?\b/gi, tags: [t('stack of coins')], priority: 93 },
  { pattern: /\bloose\s+change\b|\bpocket\s+change\b|\bspare\s+change\b/gi, tags: [t('loose change')], priority: 93 },
  { pattern: /\bpaper\s+money\b/gi, tags: [t('paper money')], priority: 92 },
  { pattern: /\bbanknotes?\b/gi, tags: [t('banknote')], priority: 91 },

  // ================= CHARACTER ARCHETYPES, HISTORICAL ROLES & PERFORMERS/CREATORS =================
  { pattern: /\brobot\s+mascots?\b|\bmascot\s+robots?\b/gi, tags: [t('robot mascot')], priority: 95 },
  { pattern: /\bfuturistic\s+robots?\b|\bfuture\s+robots?\b|\bsci[- ]fi\s+robots?\b/gi, tags: [t('futuristic robot')], priority: 95 },
  { pattern: /\bcat\s+robots?\b|\brobotic\s+cats?\b|\bfeline\s+robots?\b/gi, tags: [t('cat robot')], priority: 95 },
  { pattern: /\bcompanion\s+robots?\b|\bpartner\s+robots?\b|\bhelper\s+robots?\b/gi, tags: [t('companion robot')], priority: 94 },
  { pattern: /\bmascot\s+girls?\b|\bposter\s+girls?\b/gi, tags: [t('mascot girl')], priority: 94 },
  { pattern: /\bmascot\s+characters?\b|\bmascots?\b/gi, tags: [t('mascot character')], priority: 92 },
  { pattern: /\bisekai(?:\s+(?:protagonist|hero|character))?\b/gi, tags: [t('isekai protagonist')], priority: 94 },
  { pattern: /\bmecha\s+girls?\b|\bmecha\s+musume\b|\brobot\s+girls?\b/gi, tags: [t('mecha girl')], priority: 94 },
  { pattern: /\bchibi\s+characters?\b|\bmini\s+characters?\b|\bchibi\b/gi, tags: [t('chibi')], priority: 92 },
  { pattern: /\banime\s+protagonists?\b|\bmain\s+characters?\b|\bprotagonists?\b|\bheroines?\b/gi, tags: [t('anime protagonist')], priority: 91 },
  { pattern: /\brival\s+characters?\b|\brivals?\b/gi, tags: [t('rival character')], priority: 89 },
  { pattern: /\bsuperheroes?\b|\bsuperhero\b|\bmasked\s+hero\b/gi, tags: [t('superhero')], priority: 92 },
  { pattern: /\bphantom\s+thie(?:f|ves)\b|\bgentleman\s+thie(?:f|ves)\b/gi, tags: [t('phantom thief')], priority: 93 },
  { pattern: /\bmecha\s+pilots?\b|\brobot\s+pilots?\b/gi, tags: [t('mecha pilot')], priority: 93 },
  { pattern: /\bmonster\s+tamers?\b|\bbeast\s+tamers?\b/gi, tags: [t('monster tamer')], priority: 93 },
  { pattern: /\bstudent\s+council\s+president\b/gi, tags: [t('student council president')], priority: 94 },
  { pattern: /\bchildhood\s+friends?\b/gi, tags: [t('childhood friend')], priority: 92 },
  { pattern: /\btransfer\s+students?\b/gi, tags: [t('transfer student')], priority: 92 },
  { pattern: /\bshoguns?\b/gi, tags: [t('shogun')], priority: 93 },
  { pattern: /\bfeudal\s+lords?\b|\bdaimyos?\b/gi, tags: [t('feudal lord')], priority: 93 },
  { pattern: /\bsengoku\s+warriors?\b|\bsamurai\s+generals?\b/gi, tags: [t('sengoku warrior')], priority: 94 },
  { pattern: /\bronins?\b|\bwandering\s+samurai\b/gi, tags: [t('ronin')], priority: 92 },
  { pattern: /\bjapanese\s+princess(?:es)?\b/gi, tags: [t('japanese princess')], priority: 93 },
  { pattern: /\bcourt\s+nobles?\b|\bheian\s+nobles?\b/gi, tags: [t('court noble')], priority: 92 },
  { pattern: /\bonmyoji\b/gi, tags: [t('onmyoji')], priority: 93 },
  { pattern: /\btown\s+girls?\b|\bedo\s+town\s+girls?\b/gi, tags: [t('town girl')], priority: 93 },
  { pattern: /\bmaiko\b/gi, tags: [t('maiko')], priority: 92 },
  { pattern: /\boiran\b/gi, tags: [t('oiran')], priority: 92 },
  { pattern: /\bemperors?\b/gi, tags: [t('emperor')], priority: 91 },
  { pattern: /\bempress(?:es)?\b/gi, tags: [t('empress')], priority: 91 },
  { pattern: /\bpharaohs?\b/gi, tags: [t('pharaoh')], priority: 92 },
  { pattern: /\bgladiators?\b/gi, tags: [t('gladiator')], priority: 92 },
  { pattern: /\broman\s+soldiers?\b|\bcenturions?\b/gi, tags: [t('roman soldier')], priority: 92 },
  { pattern: /\bvikings?\b|\bnorse\s+warriors?\b/gi, tags: [t('viking')], priority: 92 },
  { pattern: /\bmusketeers?\b/gi, tags: [t('musketeer')], priority: 91 },
  { pattern: /\bvictorian\s+lad(?:y|ies)\b|\bmedieval\s+lad(?:y|ies)\b/gi, tags: [t('victorian lady')], priority: 92 },
  { pattern: /\bmilitary\s+officers?\b/gi, tags: [t('military officer')], priority: 91 },
  { pattern: /\bphilosophers?\b|\bancient\s+scholars?\b/gi, tags: [t('philosopher')], priority: 91 },
  { pattern: /\binventors?\b/gi, tags: [t('inventor')], priority: 90 },
  { pattern: /\bexplorers?\b/gi, tags: [t('explorer')], priority: 90 },
  { pattern: /\bwarrior\s+monks?\b|\bsohei\b|\byamabushi\b/gi, tags: [t('warrior monk')], priority: 92 },
  { pattern: /\bpop\s+idols?\b|\bstage\s+idols?\b|\bidols?\b/gi, tags: [t('idol')], priority: 92 },
  { pattern: /\bsingers?\b|\bvocalists?\b/gi, tags: [t('singer')], priority: 92 },
  { pattern: /\bpop\s+stars?\b|\bcelebrities\b|\bcelebrity\b|\bentertainers?\b|\bsuperstars?\b/gi, tags: [t('pop star')], priority: 91 },
  { pattern: /\bactress(?:es)?\b/gi, tags: [t('actress')], priority: 93 },
  { pattern: /\bactors?\b/gi, tags: [t('actor')], priority: 92 },
  { pattern: /\bvirtual\s+streamers?\b|\bvirtual\s+idols?\b|\bvirtual\s+creators?\b|\bavatar\s+streamers?\b/gi, tags: [t('virtual streamer')], priority: 95 },
  { pattern: /\bvideo\s+creators?\b|\bcontent\s+creators?\b|\bvloggers?\b/gi, tags: [t('video creator')], priority: 94 },
  { pattern: /\bgame\s+streamers?\b|\blivestreamers?\b|\bstreamers?\b/gi, tags: [t('streamer')], priority: 93 },
  { pattern: /\binfluencers?\b|\bsocial\s+media\s+creators?\b/gi, tags: [t('influencer')], priority: 94 },
  { pattern: /\bfashion\s+models?\b|\brunway\s+models?\b|\bmodels?\b/gi, tags: [t('fashion model')], priority: 91 },
  { pattern: /\bstreet\s+dancers?\b|\bstage\s+dancers?\b|\bdancers?\b/gi, tags: [t('dancer')], priority: 91 },
  { pattern: /\bdj\s+booth\b|\bturntables?\b/gi, tags: [t('dj booth')], priority: 94 },
  { pattern: /\bclub\s+djs?\b|\bdisc\s+jockeys?\b|\bdjs?\b/gi, tags: [t('dj')], priority: 93 },
  { pattern: /\brock\s+guitarists?\b|\bguitarists?\b|\brock\s+stars?\b|\bband\s+members?\b/gi, tags: [t('rock guitarist')], priority: 92 },
  { pattern: /\brappers?\b|\bhip\s+hop\s+artists?\b/gi, tags: [t('rapper')], priority: 92 },
  { pattern: /\bvoice\s+actors?\b|\bvoice\s+actress(?:es)?\b|\bseiyuu\b/gi, tags: [t('voice actor')], priority: 93 },
  { pattern: /\bannouncers?\b|\bnews\s+anchors?\b|\btv\s+hosts?\b/gi, tags: [t('announcer')], priority: 92 },
  { pattern: /\bstand[- ]up\s+comedians?\b|\bcomedians?\b/gi, tags: [t('comedian')], priority: 92 },
  { pattern: /\bstage\s+magicians?\b|\bmagicians?\b|\billusionists?\b/gi, tags: [t('stage magician')], priority: 91 },
  { pattern: /\bcosplayers?\b/gi, tags: [t('cosplayer')], priority: 92 },
  { pattern: /\billustrators?\b|\bmanga\s+artists?\b|\bcomic\s+artists?\b/gi, tags: [t('illustrator')], priority: 92 },
  { pattern: /\besports\s+players?\b|\bpro\s+gamers?\b/gi, tags: [t('esports player')], priority: 93 },
  { pattern: /\bbeauty\s+creators?\b|\bmakeup\s+artists?\b/gi, tags: [t('beauty creator')], priority: 93 },
  { pattern: /\bstreet\s+performers?\b|\bbuskers?\b/gi, tags: [t('street performer')], priority: 92 },
  { pattern: /\borchestra\s+conductors?\b|\bconductors?\b/gi, tags: [t('orchestra conductor')], priority: 91 },
  { pattern: /\bstreaming\s+setup\b|\bstreaming\s+room\b|\bgaming\s+desk\b/gi, tags: [t('streaming setup')], priority: 93 },
  { pattern: /\bcondenser\s+microphones?\b|\bstreaming\s+mics?\b|\bstudio\s+microphones?\b/gi, tags: [t('condenser microphone')], priority: 93 },
  { pattern: /\bring\s+lights?\b/gi, tags: [t('ring light')], priority: 92 },
  { pattern: /\bconcert\s+stages?\b|\blive\s+stages?\b|\bidol\s+stages?\b/gi, tags: [t('concert stage')], priority: 93 },
  { pattern: /\bred\s+carpets?\b/gi, tags: [t('red carpet')], priority: 92 },
  { pattern: /\bfashion\s+runways?\b|\brunways?\b|\bfashion\s+shows?\b|\bcatwalks?\b/gi, tags: [t('fashion runway')], priority: 92 },
  { pattern: /\brecording\s+studios?\b|\bsound\s+booths?\b/gi, tags: [t('recording studio')], priority: 93 },
  { pattern: /\bedo\s+streets?\b|\bhistorical\s+japanese\s+streets?\b|\bfeudal\s+japan\b/gi, tags: [t('edo street')], priority: 93 },
  { pattern: /\bjapanese\s+castles?\b|\bsamurai\s+castles?\b/gi, tags: [t('japanese castle')], priority: 93 },
  { pattern: /\bmedieval\s+towns?\b|\bmedieval\s+cit(?:y|ies)\b/gi, tags: [t('medieval town')], priority: 92 },
  { pattern: /\blivestreaming\b|\bstreaming\s+live\b/gi, tags: [t('livestreaming')], priority: 93 },
  { pattern: /\bsinging\s+on\s+stage\b|\bperforming\s+on\s+stage\b/gi, tags: [t('singing on stage')], priority: 94 },
  { pattern: /\btaking\s+(?:a\s+)?selfies?\b|\bselfies?\b/gi, tags: [t('taking selfie')], priority: 92 },

  // ================= ANCIENT/CLASSICAL ROLES, ATTIRE & TRADITIONAL ART (EN) =================
  { pattern: /\bancient\s+royalt(?:y|ies)\b|\bancient\s+royals?\b|\bimperial\s+royalt(?:y|ies)\b/gi, tags: [t('ancient royalty')], priority: 94 },
  { pattern: /\bimperial\s+courtiers?\b|\bcourt\s+officials?\b|\bcourtiers?\b/gi, tags: [t('imperial courtier')], priority: 93 },
  { pattern: /\bcourt\s+nobles?\b|\bheian\s+nobles?\b|\baristocrats?\b/gi, tags: [t('court noble')], priority: 93 },
  { pattern: /\bheian\s+period\s+attire\b|\bheian\s+(?:attire|clothing|robes?|costume|garb)\b/gi, tags: [t('heian period attire')], priority: 94 },
  { pattern: /\bjunihitoe\b|\btwelve[- ]layered\s+(?:kimono|robe)s?\b|\blayered\s+court\s+robes?\b/gi, tags: [t('junihitoe')], priority: 94 },
  { pattern: /\bikan\s+sokutai\b|\bsokutai\b|\b(?:japanese\s+)?court\s+dress\b/gi, tags: [t('sokutai')], priority: 94 },
  { pattern: /\bshaku\b|\britual\s+batons?\b|\bceremonial\s+batons?\b|\bcourt\s+batons?\b/gi, tags: [t('shaku')], priority: 93 },
  { pattern: /\beboshi\b/gi, tags: [t('eboshi')], priority: 93 },
  { pattern: /\bcourt\s+caps?\b|\bkanmuri\b|\bimperial\s+caps?\b/gi, tags: [t('court cap')], priority: 93 },
  { pattern: /\bancient\s+sages?\b|\bwise\s+elders?\b/gi, tags: [t('ancient sage')], priority: 94 },
  { pattern: /\bregent[- ]style(?:\s+figures?)?\b|\bancient\s+regents?\b|\bimperial\s+regents?\b/gi, tags: [t('regent-style figure')], priority: 94 },
  { pattern: /\bchoju[- ]?giga(?:\s+style)?\b|\banimal\s+scroll(?:\s+style)?\b|\bink\s+wash\s+animal\s+caricatures?\b/gi, tags: [t('choju-giga')], priority: 95 },
  { pattern: /\bemakimono(?:\s+picture\s+scrolls?|\s+style)?\b|\bpicture\s+scrolls?\b|\bjapanese\s+scroll\s+paintings?\b|\bhandscrolls?\b/gi, tags: [t('emakimono')], priority: 94 },
  { pattern: /\bsumi[- ]?e(?:\s+ink\s+wash)?(?:\s+style|\s+painting)?\b|\bink\s+wash(?:\s+painting)?(?:\s+style)?\b/gi, tags: [t('ink wash painting')], priority: 94 },
  { pattern: /\bukiyo[- ]?e(?:\s+(?:style|print|woodblock\s+print|art))?\b|\b(?:japanese\s+)?woodblock\s+prints?(?:\s+style)?\b/gi, tags: [t('ukiyo-e')], priority: 94 },
  { pattern: /\bnihonga(?:\s+(?:style|painting|art))?\b|\btraditional\s+japanese\s+paintings?(?:\s+style)?\b/gi, tags: [t('nihonga')], priority: 94 },
  { pattern: /\bgold(?:en)?\s+folding\s+screens?\b|\bkinbyobu\b|\bgold\s+leaf\s+screens?\b/gi, tags: [t('gold folding screen')], priority: 95 },
  { pattern: /\bfolding\s+screens?\b|\bbyobu\b|\bjapanese\s+screens?\b/gi, tags: [t('folding screen')], priority: 93 },
  { pattern: /\bhanging\s+scrolls?\b|\bkakejiku\b|\bwall\s+scrolls?\b/gi, tags: [t('hanging scroll')], priority: 93 },
  { pattern: /\bbuddha\s+statues?\b|\bbuddhist\s+statues?\b|\bdaibutsu\b/gi, tags: [t('buddha statue')], priority: 94 },
  { pattern: /\bdogu(?:\s+(?:figurines?|clay\s+figures?|statues?))?\b|\bjomon\s+clay\s+figures?\b/gi, tags: [t('dogu')], priority: 93 },
  { pattern: /\bhaniwa(?:\s+(?:clay\s+figures?|figurines?|statues?))?\b/gi, tags: [t('haniwa')], priority: 93 },
  { pattern: /\bkaresansui(?:\s+garden)?\b|\bzen\s+gardens?\b|\bjapanese\s+rock\s+gardens?\b|\bdry\s+landscape\s+gardens?\b/gi, tags: [t('zen garden')], priority: 94 },

  // ================= BOARD GAMES, CARD GAMES, CONSOLES, SPORTS & PLAY (EN) =================
  { pattern: /\bplaying\s+(?:riichi\s+)?mahjong\b/gi, tags: [t('playing mahjong')], priority: 96 },
  { pattern: /\briichi\s+mahjong\b/gi, tags: [t('riichi mahjong')], priority: 95 },
  { pattern: /\bmahjong\s+tiles?\b/gi, tags: [t('mahjong tiles')], priority: 94 },
  { pattern: /\bmahjong\s+tables?\b/gi, tags: [t('mahjong table')], priority: 94 },
  { pattern: /\bmahjong\s+parlors?\b/gi, tags: [t('mahjong parlor')], priority: 93 },
  { pattern: /\bmahjong\b/gi, tags: [t('mahjong')], priority: 92 },
  { pattern: /\bplaying\s+shogi\b/gi, tags: [t('playing shogi')], priority: 95 },
  { pattern: /\bshogi\s+boards?\b/gi, tags: [t('shogi board')], priority: 94 },
  { pattern: /\bshogi\s+pieces?\b/gi, tags: [t('shogi pieces')], priority: 94 },
  { pattern: /\bplaying\s+go\b|\bplaying\s+igo\b/gi, tags: [t('playing go')], priority: 95 },
  { pattern: /\bgo\s+boards?\b|\bgoban\b/gi, tags: [t('go board')], priority: 94 },
  { pattern: /\bgo\s+stones?\b/gi, tags: [t('go stones')], priority: 94 },
  { pattern: /\bplaying\s+chess\b/gi, tags: [t('playing chess')], priority: 95 },
  { pattern: /\bchess\s*boards?\b/gi, tags: [t('chess board')], priority: 94 },
  { pattern: /\bchess\s+pieces?\b/gi, tags: [t('chess pieces')], priority: 94 },
  { pattern: /\breversi\b|\bothello\b/gi, tags: [t('reversi')], priority: 93 },
  { pattern: /\bplaying\s+(?:a\s+)?board\s+games?\b/gi, tags: [t('playing board game')], priority: 95 },
  { pattern: /\bboard\s+games?\b|\btabletop\s+games?\b/gi, tags: [t('board game')], priority: 93 },
  { pattern: /\bplaying\s+cards?\b|\bdeck\s+of\s+cards\b/gi, tags: [t('playing cards')], priority: 94 },
  { pattern: /\btarot\s+cards?\b|\btarot\s+reading\b/gi, tags: [t('tarot cards')], priority: 94 },
  { pattern: /\brolling\s+dice\b|\bthrowing\s+dice\b/gi, tags: [t('rolling dice')], priority: 95 },
  { pattern: /\bplaying\s+darts\b|\bthrowing\s+darts\b/gi, tags: [t('playing darts')], priority: 94 },
  { pattern: /\bpool\s+tables?\b|\bbilliard\s+tables?\b/gi, tags: [t('pool table')], priority: 94 },
  { pattern: /\bholding\s+(?:a\s+)?(?:game\s+)?(?:controller|gamepad)\b/gi, tags: [t('holding game controller')], priority: 97 },
  { pattern: /\bplaying\s+video\s+games?\b/gi, tags: [t('playing video game')], priority: 95 },
  { pattern: /\bretro\s+game\s+consoles?\b/gi, tags: [t('retro game console')], priority: 95 },
  { pattern: /\bhandheld\s+game\s+consoles?\b|\bportable\s+game\s+consoles?\b/gi, tags: [t('handheld game console')], priority: 95 },
  { pattern: /\bgame\s+consoles?\b/gi, tags: [t('game console')], priority: 94 },
  { pattern: /\bgame\s+controllers?\b|\bcontrollers?\b/gi, tags: [t('game controller')], priority: 93 },
  { pattern: /\bgamepads?\b/gi, tags: [t('gamepad')], priority: 93 },
  { pattern: /\barcade\s+cabinets?\b|\barcade\s+machines?\b/gi, tags: [t('arcade cabinet')], priority: 94 },
  { pattern: /\barcade\s+games?\b|\bgame\s+arcades?\b/gi, tags: [t('arcade game')], priority: 93 },
  { pattern: /\bvr\s+(?:headsets?|goggles)\b/gi, tags: [t('vr headset')], priority: 94 },
  { pattern: /\bclaw\s+machines?\b|\bcrane\s+games?\b/gi, tags: [t('claw machine')], priority: 94 },
  { pattern: /\bcapsule\s+toys?\b/gi, tags: [t('capsule toy')], priority: 93 },
  { pattern: /\bplaying\s+baseball\b/gi, tags: [t('playing baseball')], priority: 95 },
  { pattern: /\bbaseball\s+bats?\b/gi, tags: [t('baseball bat')], priority: 94 },
  { pattern: /\bbaseball\s+(?:gloves?|mitts?)\b/gi, tags: [t('baseball glove')], priority: 94 },
  { pattern: /\bbaseball\s+(?:stadiums?|fields?)\b/gi, tags: [t('baseball stadium')], priority: 94 },
  { pattern: /\bplaying\s+soccer\b/gi, tags: [t('playing soccer')], priority: 95 },
  { pattern: /\bkicking\s+(?:a\s+)?soccer\s+ball\b/gi, tags: [t('kicking soccer ball'), t('soccer ball')], priority: 96 },
  { pattern: /\bsoccer\s+balls?\b/gi, tags: [t('soccer ball')], priority: 94 },
  { pattern: /\bsoccer\s+(?:fields?|pitches?)\b/gi, tags: [t('soccer field')], priority: 94 },
  { pattern: /\bplaying\s+basketball\b/gi, tags: [t('playing basketball')], priority: 95 },
  { pattern: /\bbasketball\s+hoops?\b/gi, tags: [t('basketball hoop')], priority: 94 },
  { pattern: /\bplaying\s+tennis\b/gi, tags: [t('playing tennis')], priority: 95 },
  { pattern: /\btennis\s+rackets?\b/gi, tags: [t('tennis racket')], priority: 94 },
  { pattern: /\bplaying\s+volleyball\b/gi, tags: [t('playing volleyball')], priority: 95 },
  { pattern: /\btable\s+tennis\b|\bping\s+pong\b/gi, tags: [t('table tennis')], priority: 94 },
  { pattern: /\bswimming\s+pools?\b/gi, tags: [t('swimming pool')], priority: 94 },
  { pattern: /\btrack\s+and\s+field\b/gi, tags: [t('track and field')], priority: 94 },
  { pattern: /\bbow\s+and\s+arrow\b/gi, tags: [t('bow and arrow')], priority: 94 },
  { pattern: /\bice\s+skating\b/gi, tags: [t('ice skating')], priority: 94 },
  { pattern: /\bfigure\s+skating\b/gi, tags: [t('figure skating')], priority: 95 },
  { pattern: /\bskateboarding\b/gi, tags: [t('skateboarding')], priority: 94 },
  { pattern: /\bboxing\s+gloves?\b/gi, tags: [t('boxing gloves')], priority: 94 },
  { pattern: /\bsitting\s+on\s+(?:a\s+|the\s+)?swing\b|\briding\s+(?:a\s+|the\s+)?swing\b/gi, tags: [t('sitting on swing')], priority: 96 },
  { pattern: /\bplayground\s+slides?\b/gi, tags: [t('playground slide')], priority: 94 },
  { pattern: /\bflying\s+(?:a\s+)?kites?\b|\bkite\s+flying\b/gi, tags: [t('kite flying')], priority: 95 },
  { pattern: /\bjump(?:ing)?\s+rope\b|\bskipping\s+rope\b/gi, tags: [t('jump rope')], priority: 94 },
  { pattern: /\bplaying\s+tag\b/gi, tags: [t('playing tag')], priority: 94 },
  { pattern: /\bhide\s+and\s+seek\b/gi, tags: [t('hide and seek')], priority: 94 },
  { pattern: /\bblowing\s+(?:soap\s+)?bubbles\b/gi, tags: [t('blowing bubbles'), t('soap bubbles')], priority: 95 },
  { pattern: /\bsoap\s+bubbles?\b/gi, tags: [t('soap bubbles')], priority: 94 },
  { pattern: /\bcat'?s\s+cradle\b/gi, tags: [t("cat's cradle")], priority: 94 },
  { pattern: /\bwater\s+guns?\b|\bsquirt\s+guns?\b/gi, tags: [t('water gun')], priority: 94 },
  { pattern: /\bspinning\s+tops?\b/gi, tags: [t('spinning top')], priority: 94 },
  { pattern: /\bsparklers?\b/gi, tags: [t('sparkler')], priority: 93 },

  // ================= YOKAI, CRYPTIDS (UMA) & MYTHICAL CREATURES (EN) =================
  { pattern: /\bnurarihyon\b/gi, tags: [t('nurarihyon'), t('yokai')], priority: 96 },
  { pattern: /\bnamahage\s+masks?\b/gi, tags: [t('namahage mask'), t('oni mask')], priority: 97 },
  { pattern: /\bnamahage\b/gi, tags: [t('namahage'), t('oni mask'), t('straw coat')], priority: 95 },
  { pattern: /\b(?:karasu|crow)\s+tengu\b/gi, tags: [t('karasu tengu'), t('tengu'), t('wings')], priority: 96 },
  { pattern: /\btengu\s+masks?\b/gi, tags: [t('tengu mask')], priority: 96 },
  { pattern: /\btengu\b/gi, tags: [t('tengu'), t('tengu mask'), t('wings')], priority: 94 },
  { pattern: /\bkappa\b/gi, tags: [t('kappa'), t('yokai')], priority: 95 },
  { pattern: /\bred\s+oni\b/gi, tags: [t('red oni'), t('oni'), t('horns')], priority: 95 },
  { pattern: /\bblue\s+oni\b/gi, tags: [t('blue oni'), t('oni'), t('horns')], priority: 95 },
  { pattern: /\boni\s+masks?\b/gi, tags: [t('oni mask')], priority: 96 },
  { pattern: /\bkanabo\b|\biron\s+club\b/gi, tags: [t('kanabo')], priority: 94 },
  { pattern: /\boni\b/gi, tags: [t('oni'), t('horns')], priority: 93 },
  { pattern: /\byuki[- ]?onna\b|\bsnow\s+(?:spirit|woman)\b/gi, tags: [t('yuki-onna'), t('snow spirit', '雪の精霊', 'character')], priority: 96 },
  { pattern: /\bzashiki[- ]?warashi\b/gi, tags: [t('zashiki-warashi'), t('yokai')], priority: 96 },
  { pattern: /\brokurokubi\b/gi, tags: [t('rokurokubi'), t('long neck')], priority: 96 },
  { pattern: /\bkarakasa\s*obake\b|\bkasa[- ]?obake\b|\bumbrella\s+yokai\b/gi, tags: [t('karakasa obake'), t('yokai')], priority: 96 },
  { pattern: /\bchochin\s*obake\b|\blantern\s+yokai\b/gi, tags: [t('chochin obake'), t('yokai')], priority: 96 },
  { pattern: /\bgashadokuro\b|\bgiant\s+skeleton\b/gi, tags: [t('gashadokuro'), t('giant skeleton')], priority: 96 },
  { pattern: /\bnekomata\b|\btwo[- ]tailed\s+cat\b/gi, tags: [t('nekomata'), t('yokai')], priority: 96 },
  { pattern: /\bbakeneko\b/gi, tags: [t('bakeneko'), t('yokai')], priority: 95 },
  { pattern: /\bnine[- ]tailed\s+fox\b|\bkyuu?bi\b/gi, tags: [t('nine-tailed fox'), t('kitsune')], priority: 96 },
  { pattern: /\bkitsune\b|\bfox\s+spirit\b/gi, tags: [t('kitsune'), t('yokai')], priority: 95 },
  { pattern: /\bshuten[- ]?doji\b/gi, tags: [t('shuten-doji'), t('oni')], priority: 96 },
  { pattern: /\bamabie\b/gi, tags: [t('amabie'), t('yokai')], priority: 96 },
  { pattern: /\bnurikabe\b/gi, tags: [t('nurikabe'), t('yokai')], priority: 96 },
  { pattern: /\bittan[- ]?momen\b/gi, tags: [t('ittan-momen'), t('yokai')], priority: 96 },
  { pattern: /\bhitodama\b/gi, tags: [t('hitodama'), t('will-o-the-wisp')], priority: 95 },
  { pattern: /\bonibi\b|\bwill[- ]o'?[- ]the[- ]wisp\b|\bfox\s+fire\b/gi, tags: [t('onibi'), t('will-o-the-wisp')], priority: 95 },
  { pattern: /\bhyakki\s+yagyo\b|\byokai\s+parade\b|\bnight\s+parade\s+of\s+(?:one\s+)?hundred\s+demons\b/gi, tags: [t('hyakki yagyo')], priority: 97 },
  { pattern: /\byou?kai\b/gi, tags: [t('yokai')], priority: 93 },
  { pattern: /\bstraw\s+(?:coat|cloak)\b/gi, tags: [t('straw coat')], priority: 93 },
  { pattern: /\bcryptids?\b/gi, tags: [t('cryptid')], priority: 95 },
  { pattern: /\btsuchinoko\b/gi, tags: [t('tsuchinoko'), t('cryptid')], priority: 96 },
  { pattern: /\bnessie\b|\bloch\s+ness\s+monster\b/gi, tags: [t('nessie'), t('plesiosaur'), t('lake monster')], priority: 96 },
  { pattern: /\blake\s+monster\b/gi, tags: [t('lake monster')], priority: 94 },
  { pattern: /\bplesiosaurs?\b/gi, tags: [t('plesiosaur')], priority: 95 },
  { pattern: /\bbigfoot\b|\bsasquatch\b/gi, tags: [t('bigfoot')], priority: 96 },
  { pattern: /\byeti\b|\babominable\s+snowman\b/gi, tags: [t('yeti')], priority: 96 },
  { pattern: /\bchupacabra\b/gi, tags: [t('chupacabra'), t('cryptid')], priority: 96 },
  { pattern: /\bskyfish\b|\bflying\s+rod\b/gi, tags: [t('skyfish'), t('cryptid')], priority: 96 },
  { pattern: /\bmothman\b/gi, tags: [t('mothman'), t('cryptid')], priority: 96 },
  { pattern: /\bflatwoods\s+monster\b/gi, tags: [t('flatwoods monster'), t('cryptid')], priority: 96 },
  { pattern: /\bkraken\b/gi, tags: [t('kraken')], priority: 95 },
  { pattern: /\bsea\s+serpents?\b/gi, tags: [t('sea serpent')], priority: 95 },
  { pattern: /\beastern\s+dragons?\b|\bjapanese\s+dragons?\b|\bchinese\s+dragons?\b/gi, tags: [t('eastern dragon')], priority: 95 },
  { pattern: /\bunicorns?\b/gi, tags: [t('unicorn')], priority: 95 },
  { pattern: /\bpegasus\b/gi, tags: [t('pegasus')], priority: 95 },
  { pattern: /\bphoenix(?:es)?\b/gi, tags: [t('phoenix')], priority: 95 },
  { pattern: /\bgriffins?\b|\bgryphons?\b/gi, tags: [t('griffin')], priority: 95 },
  { pattern: /\bcerberus\b/gi, tags: [t('cerberus')], priority: 95 },
  { pattern: /\bsphinx(?:es)?\b/gi, tags: [t('sphinx')], priority: 95 },
  { pattern: /\bcentaurs?\b/gi, tags: [t('centaur')], priority: 95 },
  { pattern: /\bminotaurs?\b/gi, tags: [t('minotaur')], priority: 95 },
  { pattern: /\b(?:emerging|rising)\s+from\s+(?:the\s+)?(?:water|lake|sea)\b/gi, tags: [t('emerging from water')], priority: 95 },
  { pattern: /\bmisty\s+lake\b|\bfoggy\s+lake\b/gi, tags: [t('misty lake')], priority: 94 },

  // ================= DINOSAURS & PREHISTORIC CREATURES (EN) =================
  { pattern: /\btyrannosaurus(?:\s+rex)?\b|\bt[- ]?rex(?:es)?\b/gi, tags: [t('tyrannosaurus rex'), t('dinosaur')], priority: 97 },
  { pattern: /\btriceratops(?:es)?\b/gi, tags: [t('triceratops'), t('dinosaur')], priority: 97 },
  { pattern: /\bstegosaurus(?:es)?\b/gi, tags: [t('stegosaurus'), t('dinosaur')], priority: 97 },
  { pattern: /\bbrachiosaurus(?:es)?\b/gi, tags: [t('brachiosaurus'), t('dinosaur')], priority: 97 },
  { pattern: /\bvelociraptors?\b|\braptors?\b/gi, tags: [t('velociraptor'), t('dinosaur')], priority: 96 },
  { pattern: /\bpteranodons?\b/gi, tags: [t('pteranodon'), t('pterosaur')], priority: 97 },
  { pattern: /\bpterosaurs?\b|\bpterodactyls?\b/gi, tags: [t('pterosaur')], priority: 95 },
  { pattern: /\bankylosaurus(?:es)?\b/gi, tags: [t('ankylosaurus'), t('dinosaur')], priority: 97 },
  { pattern: /\bspinosaurus(?:es)?\b/gi, tags: [t('spinosaurus'), t('dinosaur')], priority: 97 },
  { pattern: /\bplesiosaurus(?:es)?\b|\bplesiosaurs?\b/gi, tags: [t('plesiosaur')], priority: 96 },
  { pattern: /\bmosasaurus(?:es)?\b|\bmosasaurs?\b/gi, tags: [t('mosasaurus')], priority: 97 },
  { pattern: /\bparasaurolophus(?:es)?\b/gi, tags: [t('parasaurolophus'), t('dinosaur')], priority: 97 },
  { pattern: /\ballosaurus(?:es)?\b/gi, tags: [t('allosaurus'), t('dinosaur')], priority: 97 },
  { pattern: /\bdiplodocus(?:es)?\b/gi, tags: [t('diplodocus'), t('dinosaur')], priority: 96 },
  { pattern: /\biguanodons?\b/gi, tags: [t('iguanodon'), t('dinosaur')], priority: 96 },
  { pattern: /\bpachycephalosaurus(?:es)?\b/gi, tags: [t('pachycephalosaurus'), t('dinosaur')], priority: 96 },
  { pattern: /\bcarnotaurus(?:es)?\b/gi, tags: [t('carnotaurus'), t('dinosaur')], priority: 96 },
  { pattern: /\bgiganotosaurus(?:es)?\b/gi, tags: [t('giganotosaurus'), t('dinosaur')], priority: 96 },
  { pattern: /\bquetzalcoatlus\b/gi, tags: [t('quetzalcoatlus'), t('pterosaur')], priority: 96 },
  { pattern: /\barchaeopteryx\b/gi, tags: [t('archaeopteryx')], priority: 96 },
  { pattern: /\bwoolly\s+mammoths?\b|\bmammoths?\b/gi, tags: [t('mammoth')], priority: 96 },
  { pattern: /\bsaber[- ]?tooth(?:ed)?\s+(?:tigers?|cats?)\b|\bsmilodons?\b/gi, tags: [t('saber-toothed tiger')], priority: 97 },
  { pattern: /\bmegalodons?\b/gi, tags: [t('megalodon')], priority: 95 },
  { pattern: /\banomalocaris\b/gi, tags: [t('anomalocaris')], priority: 95 },
  { pattern: /\bammonite\s+fossils?\b|\bammonites?\b/gi, tags: [t('ammonite')], priority: 96 },
  { pattern: /\btrilobite\s+fossils?\b|\btrilobites?\b/gi, tags: [t('trilobite')], priority: 96 },
  { pattern: /\bdinosaur\s+skeletons?\b|\bfossil\s+skeletons?\b|\bskeleton\s+displays?\b/gi, tags: [t('dinosaur skeleton')], priority: 97 },
  { pattern: /\bdinosaur\s+fossils?\b/gi, tags: [t('dinosaur fossil')], priority: 97 },
  { pattern: /\bnatural\s+history\s+museums?\b|\bdinosaur\s+museums?\b/gi, tags: [t('natural history museum')], priority: 95 },
  { pattern: /\bprehistoric\s+jungles?\b|\bprehistoric\s+forests?\b/gi, tags: [t('prehistoric jungle')], priority: 94 },
  { pattern: /\bdinosaurs?\b|\bdinos?\b/gi, tags: [t('dinosaur')], priority: 92 },

  // ================= BUTTERFLY & MOTH SPECIES (EN) =================
  { pattern: /\bcabbage\s+white\s+butterfl(?:y|ies)\b|\bcabbage\s+whites?\b/gi, tags: [t('cabbage white butterfly')], priority: 97 },
  { pattern: /\bold\s+world\s+swallowtails?\b|\byellow\s+swallowtails?\b/gi, tags: [t('old world swallowtail')], priority: 97 },
  { pattern: /\b(?:alpine\s+)?black\s+swallowtail(?:\s+butterfl(?:y|ies))?\b/gi, tags: [t('black swallowtail butterfly')], priority: 97 },
  { pattern: /\bbirdwing\s+butterfl(?:y|ies)\b/gi, tags: [t('birdwing butterfly')], priority: 96 },
  { pattern: /\bswallowtail\s+butterfl(?:y|ies)\b|\bswallowtails?\b/gi, tags: [t('swallowtail butterfly')], priority: 96 },
  { pattern: /\bblue\s+morphos?\b|\bmorpho\s+butterfl(?:y|ies)\b|\bmorphos?\b/gi, tags: [t('morpho butterfly')], priority: 97 },
  { pattern: /\bmonarch\s+butterfl(?:y|ies)\b/gi, tags: [t('monarch butterfly')], priority: 97 },
  { pattern: /\bchestnut\s+tiger(?:\s+butterfl(?:y|ies))?\b/gi, tags: [t('chestnut tiger butterfly')], priority: 97 },
  { pattern: /\bgreat\s+purple\s+emperors?\b|\bjapanese\s+emperor\s+butterfl(?:y|ies)\b/gi, tags: [t('great purple emperor')], priority: 97 },
  { pattern: /\bgossamer[- ]winged\s+butterfl(?:y|ies)\b|\blycaenidae\b/gi, tags: [t('gossamer-winged butterfly')], priority: 97 },
  { pattern: /\bpeacock\s+butterfl(?:y|ies)\b/gi, tags: [t('peacock butterfly')], priority: 97 },
  { pattern: /\bsulfur\s+butterfl(?:y|ies)\b|\bclouded\s+yellows?\b/gi, tags: [t('sulfur butterfly')], priority: 96 },
  { pattern: /\bred\s+admiral(?:\s+butterfl(?:y|ies))?\b/gi, tags: [t('red admiral butterfly')], priority: 96 },
  { pattern: /\bluna\s+moths?\b|\bactias(?:\s+artemis)?\b|\bmoon\s+moths?\b/gi, tags: [t('luna moth')], priority: 97 },
  { pattern: /\batlas\s+moths?\b/gi, tags: [t('atlas moth')], priority: 97 },
  { pattern: /\bsilk(?:worm)?\s+moths?\b/gi, tags: [t('silkworm moth')], priority: 95 },
  { pattern: /\bdeath'?s[- ]head\s+hawkmoths?\b/gi, tags: [t("death's-head hawkmoth")], priority: 95 },
  { pattern: /\bbutterfly\s+wings?\b/gi, tags: [t('butterfly wings')], priority: 96 },
  { pattern: /\bbutterfly\s+swarms?\b|\bswarms?\s+of\s+butterflies\b/gi, tags: [t('butterfly swarm')], priority: 96 },

  // ================= HAND GESTURES, FINGER SIGNS & ROCK-PAPER-SCISSORS (EN) =================
  { pattern: /\b(?:playing\s+)?rock[- ]paper[- ]scissors\b|\bjanken\b/gi, tags: [t('rock-paper-scissors'), t('janken')], priority: 97 },
  { pattern: /\brock\s+(?:hand\s+)?gesture\b|\bthrowing\s+rock\b/gi, tags: [t('rock (hand gesture)'), t('fist')], priority: 97 },
  { pattern: /\bclenched\s+fists?\b|\bclenching\s+(?:her|his|their)?\s*fists?\b|\btight\s+fists?\b/gi, tags: [t('clenched fist')], priority: 96 },
  { pattern: /\braised\s+fists?\b|\bfist\s+pump(?:ing)?\b|\bpumping\s+(?:her|his|their)?\s*fists?\b/gi, tags: [t('raised fist')], priority: 96 },
  { pattern: /\bfist\s+bump(?:ing)?\b/gi, tags: [t('fist bump')], priority: 96 },
  { pattern: /\bmaking\s+a\s+fist\b|\bfists?\b/gi, tags: [t('fist')], priority: 94 },
  { pattern: /\bscissors\s+(?:hand\s+)?gesture\b|\bthrowing\s+scissors\b/gi, tags: [t('scissors (hand gesture)'), t('peace sign')], priority: 97 },
  { pattern: /\bgyaru\s+peace\b|\binverted\s+peace\s+sign\b|\breverse\s+peace\s+sign\b/gi, tags: [t('gyaru peace')], priority: 98 },
  { pattern: /\bdouble\s+peace(?:\s+sign)?\b|\bdouble\s+v(?:\s+sign)?\b/gi, tags: [t('double v')], priority: 98 },
  { pattern: /\b(?:peace\s+sign|v)\s+over\s+(?:her|his|their|the)?\s*eye\b/gi, tags: [t('v over eye')], priority: 97 },
  { pattern: /\b(?:making\s+a\s+|flashing\s+a\s+|giving\s+a\s+)?(?:peace\s+sign|v[- ]sign|victory\s+sign)\b/gi, tags: [t('peace sign')], priority: 96 },
  { pattern: /\bpaper\s+(?:hand\s+)?gesture\b|\bthrowing\s+paper\b/gi, tags: [t('paper (hand gesture)'), t('open hand')], priority: 97 },
  { pattern: /\bspread(?:ing)?\s+fingers\b|\bsplayed\s+fingers\b/gi, tags: [t('spread fingers')], priority: 96 },
  { pattern: /\bopen\s+palms?\b|\bshowing\s+(?:her|his|their)?\s*palm\b/gi, tags: [t('open palm')], priority: 96 },
  { pattern: /\bopen\s+hands?\b/gi, tags: [t('open hand')], priority: 95 },
  { pattern: /\bhigh[- ]five\b|\bhigh[- ]fiving\b/gi, tags: [t('high five')], priority: 96 },
  { pattern: /\b(?:giving\s+a\s+)?thumbs[- ]up\b|\bgood\s+sign\b/gi, tags: [t('thumbs up')], priority: 97 },
  { pattern: /\b(?:giving\s+a\s+)?thumbs[- ]down\b|\bbad\s+sign\b/gi, tags: [t('thumbs down')], priority: 97 },
  { pattern: /\b(?:making\s+an?\s+)?(?:ok|okay)\s+sign\b/gi, tags: [t('ok sign')], priority: 97 },
  { pattern: /\bpointing\s+at\s+(?:the\s+)?(?:viewer|camera)\b/gi, tags: [t('pointing at viewer')], priority: 98 },
  { pattern: /\bpointing\s+up(?:wards?)?\b/gi, tags: [t('pointing up')], priority: 97 },
  { pattern: /\bpointing\s+forward\b/gi, tags: [t('pointing forward')], priority: 97 },
  { pattern: /\bindex\s+finger\s+raised\b|\braising\s+(?:her|his|their|an?)\s+index\s+finger\b|\braised\s+index\s+finger\b/gi, tags: [t('index finger raised')], priority: 97 },
  { pattern: /\bfinger\s+guns?\b/gi, tags: [t('finger gun')], priority: 96 },
  { pattern: /\bpointing(?:\s+(?:a|her|his|their)\s+finger)?\b/gi, tags: [t('pointing')], priority: 94 },
  { pattern: /\bshushing\b|\bshush(?:ing)?\s+gesture\b|\b(?:putting\s+a\s+)?finger\s+(?:to|on)\s+(?:her|his|their|the)?\s*(?:mouth|lips)\b/gi, tags: [t('shushing'), t('finger to mouth')], priority: 97 },
  { pattern: /\bfinger\s+heart\b|\bkorean\s+heart\b/gi, tags: [t('finger heart')], priority: 98 },
  { pattern: /\bheart\s+hands\b|\bhand\s+heart\b|\bmaking\s+a\s+heart\s+with\s+(?:her|his|their)?\s*hands\b/gi, tags: [t('heart hands')], priority: 98 },
  { pattern: /\bhand\s+wave\b|\bwaving\s+(?:goodbye|bye)\b/gi, tags: [t('waving'), t('hand wave')], priority: 95 },
  { pattern: /\bbeckoning\b|\bcome\s+here\s+gesture\b/gi, tags: [t('beckoning')], priority: 96 },
  { pattern: /\b(?:cat\s+)?paw\s+pose\b|\bnya\s+pose\b/gi, tags: [t('paw pose')], priority: 97 },
  { pattern: /\bclaw\s+pose\b/gi, tags: [t('claw pose')], priority: 95 },
  { pattern: /\btwo[- ]finger\s+salute\b|\bcasual\s+salute\b/gi, tags: [t('two-finger salute')], priority: 97 },
  { pattern: /\bsalut(?:ing|e|es)\b/gi, tags: [t('salute')], priority: 95 },
  { pattern: /\bclapping(?:\s+(?:her|his|their)?\s*hands)?\b|\bapplauding\b|\bapplause\b/gi, tags: [t('clapping')], priority: 96 },
  { pattern: /\binterlocked\s+fingers\b|\binterlocking\s+fingers\b|\blaced\s+fingers\b/gi, tags: [t('interlocked fingers')], priority: 97 },
  { pattern: /\bclasped\s+hands\b|\bclasping\s+(?:her|his|their)?\s*hands\b/gi, tags: [t('clasped hands')], priority: 96 },
  { pattern: /\bpinky\s+(?:promise|swear)\b/gi, tags: [t('pinky promise')], priority: 96 },
  { pattern: /\bcrossed\s+fingers\b|\bfingers\s+crossed\b/gi, tags: [t('crossed fingers')], priority: 96 },
  { pattern: /\bhand\s+steeple\b|\bsteepled\s+fingers\b/gi, tags: [t('hand steeple')], priority: 95 },
  { pattern: /\bsnapping\s+(?:her|his|their)?\s*fingers\b|\bfinger\s+snap\b/gi, tags: [t('snapping fingers')], priority: 96 },
  { pattern: /\bair\s+quotes\b|\bfinger\s+quotes\b/gi, tags: [t('air quotes')], priority: 95 },
  { pattern: /\bhand\s+on\s+(?:her|his|their)?\s*chin\b|\bthinking\s+pose\b/gi, tags: [t('hand on chin')], priority: 97 },
  { pattern: /\bchin\s+rest\b|\bresting\s+(?:her|his|their)?\s*chin\s+on\s+(?:her|his|their)?\s*hands?\b/gi, tags: [t('chin rest')], priority: 97 },
  { pattern: /\bhand\s+on\s+(?:her|his|their|own)?\s*cheek\b/gi, tags: [t('hand on own cheek')], priority: 96 },
  { pattern: /\bhand\s+over\s+(?:her|his|their)?\s*mouth\b|\bcovering\s+(?:her|his|their)?\s*mouth\b/gi, tags: [t('hand over mouth')], priority: 96 },
  { pattern: /\badjusting\s+(?:her|his|their)?\s*(?:eyewear|glasses)\b|\bpushing\s+up\s+(?:her|his|their)?\s*glasses\b/gi, tags: [t('adjusting eyewear')], priority: 98 },
  { pattern: /\bhand\s+in\s+(?:her|his|their)?\s*hair\b|\brunning\s+(?:her|his|their)?\s*(?:hand|fingers)\s+through\s+(?:her|his|their)?\s*hair\b/gi, tags: [t('hand in hair')], priority: 97 },
  { pattern: /\bhair\s+tucking\b|\btucking\s+(?:her|his|their)?\s*hair\s+behind\s+(?:her|his|their)?\s*ear\b/gi, tags: [t('hair tucking')], priority: 96 },
  { pattern: /\btwirl(?:ing)?\s+(?:her|his|their)?\s*hair\b/gi, tags: [t('twirling hair')], priority: 96 },
  { pattern: /\bfox\s+shadow\s+puppet\b|\bfox\s+hand\s+sign\b|\bkon\s+pose\b/gi, tags: [t('fox shadow puppet')], priority: 97 },
  { pattern: /\bhorn\s+gesture\b|\bsign\s+of\s+the\s+horns\b|\brock\s+on\s+gesture\b/gi, tags: [t('horn gesture')], priority: 97 },
  { pattern: /\bfinger\s+frame\b|\bhand\s+frame\b/gi, tags: [t('finger frame')], priority: 96 },
  { pattern: /\bninja\s+hand\s+seal\b|\bhand\s+seal\b/gi, tags: [t('ninja hand seal')], priority: 96 },
  { pattern: /\bcounting\s+on\s+(?:her|his|their)?\s*fingers\b/gi, tags: [t('counting on fingers')], priority: 95 },
  { pattern: /\bcall\s+me\s+gesture\b|\bshaka\s+sign\b/gi, tags: [t('call me gesture')], priority: 96 },
  { pattern: /\bmoney\s+gesture\b|\bmoney\s+sign\b/gi, tags: [t('money gesture')], priority: 95 },
  { pattern: /\bhand\s+gestures?\b|\bhand\s+signs?\b|\bfinger\s+gestures?\b/gi, tags: [t('hand gesture')], priority: 95 },
];

/**
 * Pure English stop words (articles, auxiliaries, prepositions, conjunctions, pronouns, filler words)
 * that should be filtered when standalone, without dropping meaningful visual descriptors.
 */
const PHRASE_BOUNDARY_WORDS = new Set([
  // Prepositions
  'in', 'on', 'at', 'to', 'for', 'from', 'by', 'with', 'without', 'about',
  'into', 'onto', 'upon', 'over', 'under', 'beneath', 'below', 'above',
  'across', 'through', 'throughout', 'around', 'behind', 'beside', 'besides',
  'between', 'among', 'against', 'toward', 'towards', 'near', 'during',
  'before', 'after', 'since', 'until', 'while', 'whilst', 'amid', 'amidst',
  'inside', 'outside', 'within', 'along', 'past', 'next',
  // Conjunctions & relative pronouns
  'and', 'or', 'nor', 'but', 'yet', 'so', 'as', 'than', 'if', 'then',
  'because', 'although', 'though', 'who', 'whom', 'whose', 'which', 'that',
  'where', 'when',
  // Linking / filler verbs that introduce another visual phrase
  'is', 'am', 'are', 'was', 'were', 'be', 'been', 'being',
  'has', 'have', 'had', 'do', 'does', 'did',
  'will', 'would', 'shall', 'should', 'can', 'could', 'may', 'might', 'must',
  'wearing', 'wears', 'wear', 'dressed', 'clad',
  'featuring', 'showing', 'depicting', 'includes', 'including', 'contains', 'containing',
  'surrounded', 'filled', 'covered', 'bathed', 'illuminated', 'lit',
  'seems', 'appears', 'looks', 'feels',
]);

const EDGE_STOP_WORDS = new Set([
  ...PHRASE_BOUNDARY_WORDS,
  'of', 'a', 'an', 'the', 'this', 'these', 'those',
  'some', 'any', 'every', 'each', 'much', 'many', 'several', 'few',
  'very', 'really', 'quite', 'rather', 'just', 'almost', 'nearly', 'too',
  'i', 'me', 'my', 'you', 'your', 'he', 'him', 'his', 'she', 'her', 'hers',
  'it', 'its', 'we', 'us', 'our', 'they', 'them', 'their',
  'someone', 'something', 'there', 'here', 'both', 'either', 'neither',
  'also', 'even', 'still', 'already', 'now', 'such', 'like',
  'out', 'off', 'up', 'down',
  // Non-visual framing filler words when standalone
  'scene', 'image', 'picture', 'drawing', 'artwork', 'photo', 'shot',
  'view', 'style', 'type', 'kind', 'sort', 'way', 'thing', 'stuff',
  'lot', 'bit', 'piece', 'part', 'air', 'background', 'foreground',
  'made', 'set', 'placed', 'located', 'positioned', 'seen', 'visible',
  'rendered', 'drawn', 'painted', 'created', 'designed', 'styled', 'inspired',
]);

const HELD_VERB_STOP_WORDS = new Set([
  ...PHRASE_BOUNDARY_WORDS,
  'a', 'an', 'the', 'her', 'his', 'their', 'my', 'your', 'its', 'this', 'that', 'some',
]);

/**
 * English visual adjectives that naturally pre-modify a following matched noun
 * (e.g. "sunlit" + "classroom" -> "sunlit classroom", "misty" + "forest" -> "misty forest").
 */
const ENGLISH_PRE_MODIFIERS = new Set([
  // Colors & tones
  'red', 'blue', 'white', 'black', 'yellow', 'green', 'pink', 'purple',
  'orange', 'brown', 'gray', 'grey', 'silver', 'gold', 'golden', 'blonde',
  'crimson', 'scarlet', 'cyan', 'aqua', 'navy', 'pastel', 'beige', 'magenta',
  'amber', 'emerald', 'violet', 'lavender', 'indigo', 'ivory', 'turquoise',
  'dark', 'light', 'bright', 'pale', 'deep', 'vivid', 'vibrant', 'muted',
  'colorful', 'rainbow', 'transparent', 'translucent', 'metallic', 'glossy', 'shiny',
  // Lighting & weather & atmosphere
  'sunlit', 'moonlit', 'candlelit', 'starlit', 'glowing', 'shining', 'sparkling',
  'shimmering', 'luminous', 'radiant', 'warm', 'cool', 'soft', 'misty', 'foggy',
  'snowy', 'rainy', 'windy', 'stormy', 'cloudy', 'sunny', 'cozy', 'peaceful',
  'quiet', 'serene', 'calm', 'dreamy', 'ethereal', 'magical', 'enchanted',
  'mystical', 'mysterious', 'nostalgic', 'romantic', 'whimsical', 'dramatic',
  'abandoned', 'overgrown', 'ruined', 'crowded', 'bustling', 'lonely',
  // Material, texture, age, size, style
  'wooden', 'stone', 'marble', 'glass', 'crystal', 'iron', 'steel', 'bronze',
  'leather', 'silk', 'velvet', 'lace', 'woven', 'knitted', 'fluffy', 'furry',
  'wet', 'torn', 'frilled', 'striped', 'plaid', 'checkered', 'floral',
  'weathered', 'mossy', 'dusty', 'rusty', 'cracked', 'broken', 'ornate',
  'elegant', 'fancy', 'casual', 'traditional', 'ancient', 'old', 'vintage',
  'retro', 'classic', 'modern', 'futuristic', 'rustic', 'delicate', 'intricate',
  'long', 'short', 'tall', 'large', 'big', 'giant', 'huge', 'massive',
  'small', 'tiny', 'little', 'mini', 'oversized', 'flowing', 'fluttering',
  'floating', 'drifting', 'blooming', 'lush', 'dense', 'wild', 'pine', 'oak',
  'maple', 'bamboo', 'cute', 'pretty', 'lovely', 'beautiful', 'braided',
  'wavy', 'curly', 'straight', 'messy', 'spiky', 'sleek',
]);

/**
 * Adverb / variant normalization for preserved English descriptors.
 */
const ENGLISH_WORD_NORMALIZATION: Record<string, string> = {
  cheerfully: 'cheerful',
  happily: 'happy',
  joyfully: 'joyful',
  gently: 'gentle',
  softly: 'soft',
  warmly: 'warm',
  brightly: 'bright',
  peacefully: 'peaceful',
  quietly: 'quiet',
  calmly: 'calm',
  sweetly: 'sweet',
  shyly: 'shy',
  gracefully: 'graceful',
  elegantly: 'elegant',
  playfully: 'playful',
  dramatically: 'dramatic',
  mystically: 'mystical',
  mysteriously: 'mysterious',
  serenely: 'serene',
  confidently: 'confident',
  sadly: 'sad',
  angrily: 'angry',
  lazily: 'lazy',
  sleepily: 'sleepy',
  wildly: 'wild',
  fiercely: 'fierce',
  heroically: 'heroic',
  lightly: 'light',
  heavily: 'heavy',
  delicately: 'delicate',
  intricately: 'intricate',
  vividly: 'vivid',
  vibrantly: 'vibrant',
  luminously: 'luminous',
  radiantly: 'radiant',
};

const HELD_NOUN_ALIASES: Record<string, string> = {
  smartphone: 'phone',
  cellphone: 'phone',
  bouquet: 'flowers',
  blade: 'sword',
  wand: 'staff',
  parasol: 'umbrella',
  mug: 'cup',
  teacup: 'cup',
};

/**
 * Build plural/singular regex variants for an English tag so "windows" matches "window",
 * "mountains" matches "mountain", "cherry blossom" matches "cherry blossoms", etc.
 */
export function buildEnglishPluralPattern(tag: string): RegExp | null {
  const lower = tag.toLowerCase();
  if (!/^[a-z0-9][a-z0-9 -]{2,}$/.test(lower)) return null;

  const words = lower.split(' ');
  const last = words[words.length - 1];
  if (last.length < 3) return null;

  const variants = new Set<string>();
  if (last.endsWith('ies') && last.length > 4) {
    variants.add(last.slice(0, -3) + 'y');
  } else if (last.endsWith('ves') && last.length > 4) {
    variants.add(last.slice(0, -3) + 'f');
    variants.add(last.slice(0, -3) + 'fe');
  } else if (/(?:shes|ches|xes|zes|sses|oes)$/.test(last)) {
    variants.add(last.slice(0, -2));
  } else if (last.endsWith('s') && !last.endsWith('ss') && !last.endsWith('us') && !last.endsWith('is')) {
    variants.add(last.slice(0, -1));
  } else if (last.endsWith('y') && !/[aeiou]y$/.test(last)) {
    variants.add(last.slice(0, -1) + 'ies');
  } else if (last.endsWith('f') && last.length >= 4) {
    variants.add(last.slice(0, -1) + 'ves');
    variants.add(last + 's');
  } else if (last.endsWith('o') && last.length >= 4 && !/[aeiou]o$/.test(last)) {
    variants.add(last + 'es');
    variants.add(last + 's');
  } else if (/(?:sh|ch|x|z|s)$/.test(last)) {
    variants.add(last + 'es');
  } else if (!last.endsWith('ing') && !last.endsWith('ed') && !last.endsWith('ful') && !last.endsWith('less') && !last.endsWith('ous') && !last.endsWith('ic')) {
    variants.add(last + 's');
  }

  if (variants.size === 0) return null;

  const prefix = words.length > 1 ? escapeRegex(words.slice(0, -1).join(' ')) + ' ' : '';
  const alt = Array.from(variants).map(escapeRegex).join('|');
  return new RegExp(`\\b${prefix}(?:${alt})\\b`, 'gi');
}

/**
 * Extract dynamic English "holding / carrying / wielding <object>" phrases
 * (e.g. "holding a glowing lantern" -> "holding glowing lantern",
 * "holding a 10 yen coin" -> "holding 10 yen coin").
 */
export function extractEnglishHeldItemMatches(input: string): RawMatch[] {
  if (!/[a-zA-Z]/.test(input)) return [];

  const matches: RawMatch[] = [];
  const verbRe = /\b(?:holding|carrying|wielding|clutching|grasping)\b/gi;
  let m: RegExpExecArray | null;

  while ((m = verbRe.exec(input)) !== null) {
    const start = m.index;
    let cursor = m.index + m[0].length;
    const rest = input.slice(cursor);

    // Stop at clause punctuation
    const punctIdx = rest.search(/[,.;:!?()[\]/\n—–、。]/);
    const clause = punctIdx >= 0 ? rest.slice(0, punctIdx) : rest;

    const wordRe = /[a-zA-Z0-9][a-zA-Z0-9'-]*/g;
    const collected: Array<{ word: string; end: number }> = [];
    let wm: RegExpExecArray | null;
    let skippedLeadingDet = false;

    while ((wm = wordRe.exec(clause)) !== null) {
      const rawWord = wm[0];
      const lower = rawWord.toLowerCase();

      // Ensure no big non-whitespace gap
      if (collected.length === 0 && !skippedLeadingDet && (lower === 'a' || lower === 'an' || lower === 'the' || lower === 'her' || lower === 'his' || lower === 'their' || lower === 'my' || lower === 'its')) {
        skippedLeadingDet = true;
        continue;
      }

      if (lower === 'of' && collected.length > 0 && collected.length < 4) {
        collected.push({ word: lower, end: cursor + wm.index + rawWord.length });
        continue;
      }

      if (HELD_VERB_STOP_WORDS.has(lower)) {
        break;
      }

      collected.push({ word: lower, end: cursor + wm.index + rawWord.length });
      if (collected.length >= 4) break;
    }

    // Trim trailing 'of'
    while (collected.length > 0 && collected[collected.length - 1].word === 'of') {
      collected.pop();
    }

    if (collected.length === 0) continue;

    // Skip "holding hands" / "holding own tail" (handled by higher-priority pose/appearance rules)
    const objWords = collected.map((c) => c.word);
    const objPhrase = objWords.join(' ');
    if (objPhrase === 'hands' || objPhrase === 'own tail') continue;

    const end = collected[collected.length - 1].end;
    const lastWord = objWords[objWords.length - 1];
    const normalizedLast = HELD_NOUN_ALIASES[lastWord] ?? lastWord;
    const normalizedObj =
      normalizedLast !== lastWord
        ? [...objWords.slice(0, -1), normalizedLast].join(' ')
        : objPhrase;

    const tagText = `holding ${normalizedObj}`;
    const exactCatalog = tagLookup.get(tagText);
    const objCatalog = tagLookup.get(normalizedObj);
    const baseHeldCatalog = tagLookup.get(`holding ${normalizedLast}`);

    const resolved: ResolvedTag = exactCatalog
      ? exactCatalog
      : {
          tag: tagText,
          ja: objCatalog
            ? `${objCatalog.ja.split('・')[0].trim()}を持っている`
            : baseHeldCatalog
              ? `${objWords.slice(0, -1).join(' ')} ${baseHeldCatalog.ja}`.trim()
              : input.slice(start, end),
          category: 'clothing',
        };

    matches.push({
      start,
      end,
      sourceText: input.slice(start, end),
      tags: [resolved],
      priority: 96 * 100 + (end - start),
    });
  }

  return matches;
}

const CHARACTER_HINTS = new Set([
  'girl', 'girls', 'boy', 'boys', 'woman', 'women', 'man', 'men', 'child', 'children',
  'kid', 'kids', 'lady', 'guy', 'person', 'people', 'hero', 'heroine', 'warrior',
  'soldier', 'mage', 'wizard', 'witch', 'knight', 'king', 'queen', 'prince', 'princess',
  'samurai', 'ninja', 'angel', 'demon', 'elf', 'elves', 'fairy', 'fairies', 'mermaid',
  'vampire', 'ghost', 'spirit', 'monster', 'creature', 'beast', 'dragon', 'phoenix',
  'cat', 'cats', 'dog', 'dogs', 'fox', 'foxes', 'wolf', 'wolves', 'bird', 'birds',
  'owl', 'butterfly', 'butterflies', 'deer', 'horse', 'rabbit', 'bunny', 'bear', 'lion',
  'tiger', 'fish', 'whale', 'dolphin', 'frog', 'squirrel', 'traveler', 'wanderer',
  'bard', 'musician', 'painter', 'dancer', 'student', 'teacher', 'villager', 'merchant',
  'pirate', 'captain', 'pilot', 'astronaut', 'explorer', 'figure', 'silhouette', 'maiden',
  'doctor', 'doctors', 'physician', 'surgeon', 'nurse', 'nurses', 'scientist', 'scientists',
  'researcher', 'researchers', 'pharmacist', 'patient', 'paramedic', 'medic', 'biologist',
  'chemist', 'physicist', 'professor',
  'animal', 'animals', 'wildlife', 'trout', 'salmon', 'tuna', 'carp', 'koi', 'goldfish',
  'catfish', 'eel', 'shark', 'sharks', 'orca', 'octopus', 'squid', 'jellyfish', 'crab',
  'shrimp', 'lobster', 'seahorse', 'clownfish', 'stingray', 'manta', 'eagle', 'hawk',
  'falcon', 'crow', 'raven', 'sparrow', 'pigeon', 'dove', 'swan', 'duck', 'flamingo',
  'penguin', 'peacock', 'parrot', 'kingfisher', 'crane', 'heron', 'seagull', 'swallow',
  'robin', 'stag', 'raccoon', 'badger', 'otter', 'cow', 'sheep', 'goat', 'pig', 'leopard',
  'cheetah', 'elephant', 'giraffe', 'zebra', 'monkey', 'gorilla', 'panda', 'koala',
  'kangaroo', 'snake', 'lizard', 'turtle', 'tortoise', 'dragonfly', 'beetle', 'bee',
  'honeybee', 'firefly', 'insect', 'insects', 'reptile', 'amphibian',
  'dinosaur', 'dinosaurs', 'tyrannosaurus', 't-rex', 'triceratops', 'stegosaurus',
  'brachiosaurus', 'velociraptor', 'raptor', 'pteranodon', 'pterosaur', 'ankylosaurus',
  'spinosaurus', 'plesiosaur', 'plesiosaurus', 'mosasaurus', 'parasaurolophus',
  'allosaurus', 'mammoth', 'ammonite', 'trilobite', 'swallowtail', 'morpho',
  'monarch', 'moth', 'moths',
]);

const APPEARANCE_HINTS = new Set([
  'hair', 'eye', 'eyes', 'eyelashes', 'eyebrows', 'face', 'cheek', 'cheeks', 'lip', 'lips',
  'mouth', 'teeth', 'fang', 'fangs', 'skin', 'freckles', 'scar', 'tattoo', 'ear', 'ears',
  'tail', 'tails', 'wing', 'wings', 'horn', 'horns', 'halo', 'claw', 'claws', 'feathers',
  'scales', 'fur', 'beard', 'mustache', 'bangs', 'braid', 'braids', 'curls', 'ponytail',
  'twintails', 'bun', 'slender', 'petite', 'muscular', 'youthful', 'young', 'elderly',
  'pale', 'tanned', 'blush', 'blood', 'brain', 'heart', 'lungs', 'skeleton', 'skull', 'spine',
  'bandaid', 'bandage', 'bandages',
]);

const CLOTHING_HINTS = new Set([
  'dress', 'dresses', 'shirt', 'blouse', 'skirt', 'pants', 'trousers', 'jeans', 'shorts',
  'jacket', 'coat', 'cloak', 'cape', 'robe', 'robes', 'hoodie', 'sweater', 'cardigan',
  'vest', 'suit', 'uniform', 'kimono', 'yukata', 'armor', 'armour', 'helmet', 'hat', 'cap',
  'hood', 'crown', 'tiara', 'headband', 'ribbon', 'ribbons', 'bow', 'scarf', 'shawl',
  'tie', 'necktie', 'belt', 'gloves', 'boots', 'shoes', 'sandals', 'heels', 'socks',
  'stockings', 'tights', 'apron', 'sleeve', 'sleeves', 'collar', 'lace', 'frill', 'frills',
  'embroidery', 'jewelry', 'necklace', 'pendant', 'earring', 'earrings', 'bracelet', 'ring',
  'brooch', 'glasses', 'goggles', 'mask', 'eyepatch', 'bag', 'backpack', 'satchel', 'basket',
  'umbrella', 'parasol', 'lantern', 'lamp', 'candle', 'book', 'books', 'scroll', 'sword',
  'blade', 'katana', 'dagger', 'spear', 'staff', 'wand', 'arrow', 'shield', 'gun', 'guitar',
  'violin', 'flute', 'cup', 'mug', 'teapot', 'teacup', 'bottle', 'potion', 'bouquet', 'wreath',
  'outfit', 'costume', 'attire', 'garment', 'holding', 'carrying', 'wielding',
  'coffee', 'tea', 'latte', 'matcha', 'soda', 'juice', 'milk', 'beer', 'wine', 'sake',
  'pancake', 'pancakes', 'cake', 'shortcake', 'cheesecake', 'parfait', 'chocolate',
  'pudding', 'cookie', 'cookies', 'macaron', 'donut', 'crepe', 'taiyaki', 'dango', 'mochi', 'daifuku',
  'bread', 'croissant', 'toast', 'sandwich', 'hamburger', 'burger', 'pizza', 'pasta', 'spaghetti',
  'omurice', 'curry', 'ramen', 'udon', 'soba', 'sushi', 'sashimi', 'onigiri', 'bento', 'yakitori',
  'takoyaki', 'okonomiyaki', 'gyoza', 'oden', 'sukiyaki', 'tempura', 'tonkatsu', 'karaage', 'yakisoba',
  'rice', 'salad', 'soup', 'stew', 'steak', 'breakfast', 'food', 'meal', 'dish', 'snack', 'dessert',
  'smartphone', 'phone', 'laptop', 'computer', 'tablet', 'camera', 'earphones',
  'headphones', 'umbrella', 'suitcase', 'plushie', 'cushion', 'pillow', 'blanket',
  'manga', 'pen', 'letter', 'wristwatch', 'watch', 'key', 'wallet', 'towel',
  'fruit', 'fruits', 'apple', 'apples', 'strawberry', 'strawberries', 'cherry', 'cherries',
  'grape', 'grapes', 'tangerine', 'mikan', 'lemon', 'lemons', 'peach', 'peaches', 'watermelon',
  'banana', 'bananas', 'blueberry', 'blueberries', 'raspberry', 'pineapple', 'melon', 'mango',
  'kiwi', 'pear', 'persimmon', 'grapefruit', 'pomegranate', 'coconut', 'chestnut',
  'vegetable', 'vegetables', 'tomato', 'tomatoes', 'carrot', 'carrots', 'pumpkin', 'pumpkins',
  'cabbage', 'onion', 'onions', 'potato', 'potatoes', 'corn', 'radish', 'daikon', 'eggplant',
  'cucumber', 'mushroom', 'mushrooms', 'broccoli', 'lettuce', 'spinach', 'garlic', 'avocado',
  'microscope', 'telescope', 'flask', 'beaker', 'pipette', 'centrifuge', 'prism', 'magnet',
  'stethoscope', 'syringe', 'thermometer', 'wheelchair', 'crutches', 'scalpel', 'medicine',
  'pill', 'pills', 'capsule', 'capsules', 'scrubs', 'gown', 'specimen', 'fossil', 'x-ray',
  'coin', 'coins', 'banknote', 'banknotes', 'bill', 'bills', 'money', 'cash', 'currency',
  'yen', 'dollar', 'dollars', 'cent', 'cents', 'penny', 'pennies', 'nickel', 'dime', 'quarter',
  'euro', 'euros', 'pound', 'pounds', 'pence', 'yuan', 'renminbi', 'won', 'franc', 'rupee',
  'ruble', 'baht', 'peso', 'purse', 'piggy',
]);

const POSE_HINTS = new Set([
  'smile', 'smiling', 'laugh', 'laughing', 'grin', 'grinning', 'cry', 'crying', 'weeping',
  'blushing', 'wink', 'winking', 'pout', 'pouting', 'frown', 'frowning', 'staring', 'gazing',
  'looking', 'glancing', 'standing', 'sitting', 'seated', 'kneeling', 'crouching', 'squatting',
  'lying', 'leaning', 'walking', 'strolling', 'running', 'jogging', 'sprinting', 'jumping',
  'leaping', 'dancing', 'spinning', 'twirling', 'flying', 'floating', 'hovering', 'swimming',
  'climbing', 'falling', 'reaching', 'waving', 'pointing', 'hugging', 'embracing', 'kissing',
  'praying', 'sleeping', 'resting', 'reading', 'writing', 'playing', 'singing', 'eating',
  'drinking', 'cooking', 'fighting', 'battling', 'casting', 'cheerful', 'joyful', 'happy',
  'sad', 'angry', 'shy', 'calm', 'serene', 'peaceful', 'pensive', 'thoughtful', 'confident',
  'surprised', 'worried', 'scared', 'gentle', 'playful', 'pose', 'dynamic', 'close-up',
  'portrait', 'full-body', 'upper-body', 'angle', 'perspective', 'composition', 'framing',
  'focus', 'expression', 'gaze', 'studying', 'working', 'shopping', 'driving', 'cycling',
  'drawing', 'yawning', 'cleaning', 'waiting', 'examining', 'observing', 'researching',
  'experimenting', 'fist', 'fists', 'peace', 'thumbs', 'shushing', 'salute', 'saluting',
  'clapping', 'applause', 'beckoning', 'interlocked', 'clasped', 'gesture', 'gestures',
  'fingers', 'palm', 'eyewear', 'pinching', 'snapping', 'janken',
]);

const BACKGROUND_HINTS = new Set([
  'sky', 'cloud', 'clouds', 'sun', 'sunlight', 'sunlit', 'sunbeam', 'sunbeams', 'moon',
  'moonlight', 'moonlit', 'star', 'stars', 'starry', 'galaxy', 'nebula', 'aurora', 'sunset',
  'sunrise', 'dawn', 'dusk', 'twilight', 'night', 'midnight', 'morning', 'afternoon',
  'evening', 'day', 'daytime', 'rain', 'rainy', 'snow', 'snowy', 'fog', 'foggy', 'mist',
  'misty', 'storm', 'wind', 'windy', 'breeze', 'typhoon', 'hurricane', 'thunderstorm',
  'lightning', 'rainbow', 'blizzard', 'snowstorm', 'drizzle', 'downpour', 'sleet', 'hail',
  'frost', 'icicles', 'overcast', 'cloudy', 'sunny', 'meteor', 'eclipse', 'weather',
  'beach', 'shore', 'coast', 'ocean', 'sea',
  'wave', 'waves', 'lake', 'pond', 'river', 'stream', 'waterfall', 'forest', 'woods',
  'jungle', 'grove', 'tree', 'trees', 'pine', 'oak', 'willow', 'maple', 'cherry', 'sakura',
  'blossom', 'blossoms', 'petal', 'petals', 'flower', 'flowers', 'rose', 'roses', 'meadow',
  'hydrangea', 'hydrangeas', 'sunflower', 'sunflowers', 'lily', 'lilies', 'lotus', 'tulip',
  'tulips', 'dandelion', 'dandelions', 'lavender', 'camellia', 'wisteria', 'cosmos', 'hibiscus',
  'daisy', 'daisies', 'carnation', 'peony', 'peonies', 'chrysanthemum', 'iris', 'clover',
  'clovers', 'grass', 'vine', 'vines', 'ivy', 'leaf', 'leaves', 'plant', 'plants', 'moss',
  'fern', 'cactus', 'bamboo', 'bush', 'bushes', 'shrub', 'foliage',
  'field', 'hill', 'hills', 'valley', 'mountain', 'mountains', 'cliff', 'canyon', 'cave',
  'desert', 'island', 'garden', 'park', 'courtyard', 'path', 'trail', 'road', 'street',
  'alley', 'bridge', 'town', 'village', 'city', 'cityscape', 'skyline', 'building', 'tower',
  'castle', 'palace', 'fortress', 'temple', 'shrine', 'church', 'cathedral', 'cabin',
  'cottage', 'house', 'home', 'hut', 'mansion', 'manor', 'room', 'bedroom', 'kitchen',
  'library', 'classroom', 'hallway', 'corridor', 'balcony', 'rooftop', 'terrace', 'porch',
  'window', 'windows', 'windowsill', 'sill', 'door', 'gate', 'stairs', 'staircase', 'bench',
  'table', 'desk', 'chair', 'bed', 'sofa', 'couch', 'bookshelf', 'curtain', 'clock', 'mirror',
  'futon', 'kotatsu', 'television', 'refrigerator', 'fireplace', 'hearth', 'chimney',
  'streetlight', 'neon', 'glow', 'glowing', 'light', 'lighting', 'shadow', 'shadows',
  'reflection', 'reflections', 'puddle', 'puddles', 'water', 'ice', 'fire', 'flame', 'flames',
  'smoke', 'embers', 'sparks', 'particles', 'fireflies', 'dust', 'autumn', 'fall', 'spring',
  'summer', 'winter', 'christmas', 'halloween', 'birthday', 'hanami', 'illumination', 'ruins',
  'ancient', 'drifting', 'mossy', 'wooden', 'stone', 'cafe', 'shop', 'bakery', 'bookstore',
  'station', 'train', 'shinkansen', 'subway', 'bus', 'car', 'taxi', 'bicycle', 'bike',
  'motorcycle', 'airplane', 'ship', 'boat', 'harbor', 'port', 'dock', 'pier', 'airport',
  'lighthouse', 'windmill', 'barn', 'tavern', 'izakaya', 'restaurant', 'hospital', 'aquarium',
  'zoo', 'museum', 'supermarket', 'greenhouse', 'observatory', 'sidewalk', 'crosswalk',
  'intersection', 'railing', 'fence', 'plaza', 'square', 'market', 'creek', 'brook',
  'orchard', 'stage', 'attic', 'studio', 'laboratory', 'lab', 'clinic', 'pharmacy', 'ward',
  'ambulance', 'dna', 'gene', 'genetics', 'helix', 'chromosome', 'genome', 'cell', 'neuron',
  'virus', 'bacteria', 'atom', 'molecule', 'laser', 'hologram', 'electrocardiogram',
]);

const QUALITY_HINTS = new Set([
  'masterpiece', 'quality', 'detailed', 'intricate', 'sharp', 'crisp', 'highres',
  'resolution', '4k', '8k', 'anime', 'manga', 'watercolor', 'oil', 'acrylic', 'pastel',
  'gouache', 'ink', 'charcoal', 'pencil', 'sketch', 'lineart', 'cel', 'impasto', 'painterly',
  'illustration', 'painting', 'cinematic', 'film', 'analog', 'vintage', 'retro',
  'photorealistic', 'realistic', 'surreal', 'impressionist', 'fantasy', 'cyberpunk',
  'steampunk', 'gothic', 'aesthetic', 'vibrant', 'vivid', 'muted', 'monochrome', 'sepia',
  'colorful', 'warm', 'cool', 'soft', 'dreamy', 'ethereal', 'cozy', 'nostalgic', 'whimsical',
  'atmospheric', 'volumetric', 'bokeh', 'bloom', 'hdr', 'texture', 'textured', 'digital',
  'concept', 'art', 'mysterious', 'dramatic', 'epic', 'beautiful', 'gorgeous', 'stunning',
]);

export function inferEnglishCategory(phrase: string): TagCategory {
  const words = phrase.toLowerCase().split(/[\s-]+/).filter(Boolean);
  // Check head noun (last word) first, then scan all words
  for (let i = words.length - 1; i >= 0; i--) {
    const w = words[i];
    if (CLOTHING_HINTS.has(w)) return 'clothing';
    if (APPEARANCE_HINTS.has(w)) return 'appearance';
    if (CHARACTER_HINTS.has(w)) return 'character';
    if (POSE_HINTS.has(w)) return 'pose';
    if (BACKGROUND_HINTS.has(w)) return 'background';
    if (QUALITY_HINTS.has(w)) return 'quality';
  }
  return 'quality';
}

function lookupCatalogOrLemma(phrase: string): ResolvedTag | null {
  const lower = phrase.toLowerCase();
  const direct = tagLookup.get(lower);
  if (direct) return direct;

  // Try singularizing trailing 's' / 'es' / 'ies' / 'ves' / 'oes'
  const words = lower.split(' ');
  const last = words[words.length - 1];
  const candidates: string[] = [];
  if (last.endsWith('ies') && last.length > 4) {
    candidates.push([...words.slice(0, -1), last.slice(0, -3) + 'y'].join(' '));
  } else if (last.endsWith('ves') && last.length > 4) {
    candidates.push([...words.slice(0, -1), last.slice(0, -3) + 'f'].join(' '));
    candidates.push([...words.slice(0, -1), last.slice(0, -3) + 'fe'].join(' '));
  } else if (/(?:shes|ches|xes|zes|sses|oes)$/.test(last)) {
    candidates.push([...words.slice(0, -1), last.slice(0, -2)].join(' '));
  } else if (last.endsWith('s') && !last.endsWith('ss')) {
    candidates.push([...words.slice(0, -1), last.slice(0, -1)].join(' '));
  } else {
    candidates.push([...words.slice(0, -1), last + 's'].join(' '));
  }

  for (const cand of candidates) {
    const found = tagLookup.get(cand);
    if (found) return found;
  }
  return null;
}

/**
 * Check if a matched chunk can naturally absorb preceding English visual adjectives
 * (e.g. "sunlit" + "classroom" -> "sunlit classroom", "weathered dark" + "armor" -> "weathered dark armor").
 */
function canAttachEnglishPreModifier(chunk: RawMatch): boolean {
  if (chunk.modifierOnly || chunk.tags.length !== 1) return false;
  const tg = chunk.tags[0];
  const lower = tg.tag.toLowerCase();
  if (tg.category === 'pose' || tg.category === 'quality') return false;
  if (tg.category === 'character') {
    // Do not turn "1girl" into "young 1girl"; animals/creatures are fine
    if (/^\d+(?:girl|boy)s?$/.test(lower) || lower === 'solo' || lower.includes('student')) {
      return false;
    }
  }
  return true;
}

/**
 * Check if a standalone English color/adjective chunk sits directly before an unmatched
 * English content word (e.g. "white" before "clouds"), so it should be grouped with that noun.
 */
function isEnglishColorBeforeUnmatchedNoun(
  chunk: RawMatch,
  nextChunkStart: number,
  input: string
): boolean {
  if (chunk.tags.length !== 1 || chunk.tags[0].category !== 'quality') return false;
  if (!/^[a-z -]+$/i.test(chunk.sourceText)) return false;
  if (!ENGLISH_PRE_MODIFIERS.has(chunk.tags[0].tag.toLowerCase())) return false;

  const after = input.slice(chunk.end, nextChunkStart);
  const m = after.match(/^\s+([a-zA-Z][a-zA-Z'-]*)/);
  if (!m) return false;
  const nextWord = m[1].toLowerCase();
  return !EDGE_STOP_WORDS.has(nextWord);
}

/**
 * Attach immediately preceding English adjectives in a gap onto a matched noun chunk,
 * and recover remaining unmatched English phrases as clean, color-linked SD tags
 * while filtering out pure stop words.
 */
export function enhanceAndRecoverEnglishChunks(
  chunks: RawMatch[],
  input: string
): RawMatch[] {
  if (!/[a-zA-Z]/.test(input)) {
    return chunks.filter((item) => !item.modifierOnly);
  }

  // Separate real chunks from leftover modifierOnly chunks (and standalone English color
  // adjectives immediately preceding an unmatched English noun like "fluffy white clouds").
  const kept: RawMatch[] = [];
  for (let i = 0; i < chunks.length; i++) {
    const c = chunks[i];
    if (c.modifierOnly) {
      // English modifierOnly chunks are released into the gap so Pass 1 or Pass 2 absorbs them
      continue;
    }
    const nextStart = i + 1 < chunks.length ? chunks[i + 1].start : input.length;
    if (isEnglishColorBeforeUnmatchedNoun(c, nextStart, input)) {
      continue;
    }
    kept.push({ ...c, tags: c.tags.slice() });
  }

  // Pass 1: Attach immediately preceding English pre-modifiers onto matched noun chunks
  for (let i = 0; i < kept.length; i++) {
    const chunk = kept[i];
    if (!canAttachEnglishPreModifier(chunk)) continue;
    if (!/[a-zA-Z]/.test(chunk.sourceText)) continue;

    const prevEnd = i > 0 ? kept[i - 1].end : 0;
    const gap = input.slice(prevEnd, chunk.start);
    if (!gap || !/[a-zA-Z]/.test(gap)) continue;

    // Must end with whitespace (no punctuation separating the adjective from the noun)
    if (!/\s+$/.test(gap)) continue;

    // Scan tokens from right to left in the gap right before chunk.start
    const tokenRe = /[a-zA-Z][a-zA-Z'-]*/g;
    const tokens: Array<{ word: string; start: number; end: number }> = [];
    let tm: RegExpExecArray | null;
    while ((tm = tokenRe.exec(gap)) !== null) {
      tokens.push({
        word: tm[0],
        start: prevEnd + tm.index,
        end: prevEnd + tm.index + tm[0].length,
      });
    }
    if (tokens.length === 0) continue;

    // Walk backward from the last token while tokens are adjacent (only spaces) and are English pre-modifiers
    const attached: Array<{ word: string; start: number; end: number }> = [];
    let nextBoundary = chunk.start;
    for (let tIdx = tokens.length - 1; tIdx >= 0 && attached.length < 2; tIdx--) {
      const tok = tokens[tIdx];
      const between = input.slice(tok.end, nextBoundary);
      if (!/^\s+$/.test(between)) break;

      const lower = tok.word.toLowerCase();
      if (!ENGLISH_PRE_MODIFIERS.has(lower)) break;

      // Avoid duplicating an adjective already inside the tag
      const tagLower = chunk.tags[0].tag.toLowerCase();
      if (tagLower === lower || tagLower.startsWith(lower + ' ') || tagLower.includes(' ' + lower + ' ')) {
        break;
      }

      attached.unshift(tok);
      nextBoundary = tok.start;
    }

    if (attached.length > 0) {
      const prefixEn = attached.map((a) => a.word.toLowerCase()).join(' ');
      const newStart = attached[0].start;
      const newSource = input.slice(newStart, chunk.end);
      const baseTag = chunk.tags[0];

      const combinedTag = baseTag.tag.toLowerCase().startsWith('holding ')
        ? `holding ${prefixEn} ${baseTag.tag.slice('holding '.length)}`
        : `${prefixEn} ${baseTag.tag}`;

      const exactExisting = tagLookup.get(combinedTag.toLowerCase());
      chunk.start = newStart;
      chunk.sourceText = newSource;
      chunk.tags = [
        exactExisting ?? {
          tag: combinedTag,
          ja: newSource,
          category: baseTag.category,
        },
      ];
    }
  }

  // Pass 2: Recover unmatched English phrases in all remaining gaps
  const recovered: RawMatch[] = [];
  let cursor = 0;
  for (const chunk of kept) {
    if (chunk.start > cursor) {
      recovered.push(...extractEnglishGapChunks(input, cursor, chunk.start));
    }
    cursor = chunk.end;
  }
  if (cursor < input.length) {
    recovered.push(...extractEnglishGapChunks(input, cursor, input.length));
  }

  const all = [...kept, ...recovered];
  all.sort((a, b) => a.start - b.start);

  // Safety check: keep strictly non-overlapping spans
  const nonOverlapping: RawMatch[] = [];
  for (const item of all) {
    const last = nonOverlapping[nonOverlapping.length - 1];
    if (last && item.start < last.end) continue;
    nonOverlapping.push(item);
  }

  return nonOverlapping;
}

function extractEnglishGapChunks(input: string, regionStart: number, regionEnd: number): RawMatch[] {
  const slice = input.slice(regionStart, regionEnd);
  if (!/[a-zA-Z]/.test(slice)) return [];

  const results: RawMatch[] = [];

  // Split by clause punctuation while preserving absolute offsets
  const clauseRe = /[^,.;:!?()[\]/\n—–、。]+/g;
  let cm: RegExpExecArray | null;
  while ((cm = clauseRe.exec(slice)) !== null) {
    const clauseText = cm[0];
    const clauseOffset = regionStart + cm.index;
    if (!/[a-zA-Z]/.test(clauseText)) continue;

    // Tokenize English words (and alphanumerics like 3d/8k) with offsets
    const wordRe = /[a-zA-Z0-9][a-zA-Z0-9'-]*/g;
    const tokens: Array<{ raw: string; lower: string; start: number; end: number }> = [];
    let wm: RegExpExecArray | null;
    while ((wm = wordRe.exec(clauseText)) !== null) {
      const raw = wm[0].replace(/^['-]+|['-]+$/g, '');
      if (!raw || !/[a-zA-Z]/.test(raw)) continue;
      const trimLead = wm[0].indexOf(raw);
      const start = clauseOffset + wm.index + trimLead;
      const end = start + raw.length;
      tokens.push({ raw, lower: raw.toLowerCase(), start, end });
    }

    if (tokens.length === 0) continue;

    // Segment tokens into meaningful phrase groups split by boundary stop words
    const groups: Array<typeof tokens> = [];
    let current: typeof tokens = [];

    for (let i = 0; i < tokens.length; i++) {
      const tok = tokens[i];
      const next = tokens[i + 1];

      // Allow interior "of" when flanked by content words (e.g. "bouquet of roses", "sea of clouds")
      if (
        tok.lower === 'of' &&
        current.length > 0 &&
        next &&
        !EDGE_STOP_WORDS.has(next.lower)
      ) {
        current.push(tok);
        continue;
      }

      if (PHRASE_BOUNDARY_WORDS.has(tok.lower)) {
        if (current.length > 0) {
          groups.push(current);
          current = [];
        }
        continue;
      }

      current.push(tok);
    }
    if (current.length > 0) {
      groups.push(current);
    }

    // Clean each group by trimming edge stop words and emitting clean SD tags
    for (const group of groups) {
      let left = 0;
      let right = group.length - 1;
      while (left <= right && EDGE_STOP_WORDS.has(group[left].lower)) left++;
      while (right >= left && EDGE_STOP_WORDS.has(group[right].lower)) right--;
      if (left > right) continue;

      const trimmed = group.slice(left, right + 1);
      // Drop single 1-letter leftovers (e.g. stray 's' from contraction)
      if (trimmed.length === 1 && trimmed[0].lower.length < 2) continue;

      const spanStart = trimmed[0].start;
      const spanEnd = trimmed[trimmed.length - 1].end;
      const sourceText = input.slice(spanStart, spanEnd);

      const normalizedWords = trimmed.map((tok) => {
        if (trimmed.length === 1 && ENGLISH_WORD_NORMALIZATION[tok.lower]) {
          return ENGLISH_WORD_NORMALIZATION[tok.lower];
        }
        return tok.lower;
      });
      const tagPhrase = normalizedWords.join(' ');

      const catalogMatch = lookupCatalogOrLemma(tagPhrase);
      const resolved: ResolvedTag = catalogMatch ?? {
        tag: tagPhrase,
        ja: sourceText,
        category: inferEnglishCategory(tagPhrase),
      };

      results.push({
        start: spanStart,
        end: spanEnd,
        sourceText,
        tags: [resolved],
        priority: 60 * 100 + (spanEnd - spanStart),
      });
    }
  }

  return results;
}
