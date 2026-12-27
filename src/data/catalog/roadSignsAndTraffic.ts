import type { TagEntry } from '../../types';
import { expandMixedCatalog, type MixedTagRow } from './compactHelper';

/**
 * Road signs, traffic signs, traffic signals, and street/roadside infrastructure
 * (道路標識・交通標識・信号機・カーブミラー・ガードレール・カラーコーン・横断歩道・道路設備)
 * with comprehensive hiragana, katakana, kanji, and English readings/aliases
 * for 1-character autocomplete and bilingual natural-language parsing.
 */
const ROAD_SIGNS_AND_TRAFFIC_ROWS: readonly MixedTagRow[] = [
  // ================= 道路標識・交通標識 (Road & Traffic Signs) =================
  [
    'background',
    'road sign',
    '道路標識・交通標識',
    'どうろひょうしき,こうつうひょうしき,ひょうしき,どうろ,みち,道路標識,交通標識,標識,道路,道,街路標識,road sign,traffic sign,street sign',
    98,
  ],
  [
    'background',
    'traffic sign',
    '標識・交通標識・道路標識',
    'ひょうしき,こうつうひょうしき,どうろひょうしき,標識,交通標識,道路標識,traffic sign,road sign,street sign',
    97,
  ],
  [
    'background',
    'stop sign',
    '一時停止標識・止まれの標識',
    'いちじていしひょうしき,とまれのひょうしき,とまれひょうしき,いちじていし,とまれ,ひょうしき,一時停止標識,止まれの標識,止まれ標識,一時停止,止まれ,道路標識,標識,stop sign',
    97,
  ],
  [
    'background',
    'speed limit sign',
    '速度制限標識・制限速度標識',
    'そくどせいげんひょうしき,せいげんそくどひょうしき,さいこうそくどひょうしき,そくどせいげん,ひょうしき,速度制限標識,制限速度標識,最高速度標識,速度制限,道路標識,標識,speed limit sign,speed sign',
    96,
  ],
  [
    'background',
    'pedestrian crossing sign',
    '横断歩道標識・横断歩道の標識',
    'おうだんほどうひょうしき,おうだんほどうのひょうしき,ひょうしき,横断歩道標識,横断歩道の標識,道路標識,標識,pedestrian crossing sign,crosswalk sign',
    96,
  ],
  [
    'background',
    'no entry sign',
    '進入禁止標識・車両進入禁止',
    'しんにゅうきんしひょうしき,しゃりょうしんにゅうきんし,しんにゅうきんし,ひょうしき,進入禁止標識,車両進入禁止,進入禁止,通行止め標識,道路標識,標識,no entry sign,do not enter sign',
    96,
  ],
  [
    'background',
    'one way sign',
    '一方通行標識・一方通行',
    'いっぽうつうこうひょうしき,いっぽうつうこう,ひょうしき,一方通行標識,一方通行,道路標識,標識,one way sign,one-way sign',
    96,
  ],
  [
    'background',
    'no parking sign',
    '駐車禁止標識・駐禁標識',
    'ちゅうしゃきんしひょうしき,ちゅうきんひょうしき,ちゅうしゃきんし,ちゅうきん,ひょうしき,駐車禁止標識,駐禁標識,駐車禁止,駐禁,駐停車禁止標識,道路標識,標識,no parking sign',
    96,
  ],
  [
    'background',
    'railroad crossing sign',
    '踏切標識・踏切あり標識',
    'ふみきりひょうしき,ふみきりありひょうしき,ふみきりのひょうしき,ひょうしき,踏切標識,踏切あり標識,踏切の標識,踏切警戒標識,道路標識,標識,railroad crossing sign,railway crossing sign,level crossing sign',
    96,
  ],
  [
    'background',
    'warning sign',
    '警戒標識・注意標識',
    'けいかいひょうしき,ちゅういひょうしき,きけんひょうしき,ひょうしき,警戒標識,注意標識,危険標識,落石注意標識,動物飛び出し注意,道路標識,標識,warning sign,caution sign',
    96,
  ],
  [
    'background',
    'directional sign',
    '案内標識・行き先表示・青看',
    'あんないひょうしき,いきさきひょうじ,あおかん,どうろあんないばん,ひょうしき,案内標識,行き先表示,青看,道路案内板,方面看板,道路標識,標識,directional sign,direction sign,guide sign',
    96,
  ],
  [
    'background',
    'highway sign',
    '高速道路標識・緑看',
    'こうそくどうろひょうしき,りょくかん,こうそくあんないひょうしき,ひょうしき,高速道路標識,高速道路の案内標識,緑看,案内標識,道路標識,標識,highway sign,expressway sign,freeway sign',
    95,
  ],
  [
    'background',
    'street name sign',
    '通り名標識・街路名標識・ストリートサイン',
    'とおりめいひょうしき,がいろめいひょうしき,すとりーとさいん,ひょうしき,通り名標識,街路名標識,ストリートサイン,道路標識,標識,street name sign,street sign',
    95,
  ],
  [
    'background',
    'no u-turn sign',
    'Uターン禁止標識・転回禁止標識',
    'ゆーたーんきんしひょうしき,てんかいきんしひょうしき,ひょうしき,Uターン禁止標識,転回禁止標識,道路標識,標識,no u-turn sign',
    92,
  ],
  [
    'background',
    'school zone sign',
    'スクールゾーン標識・通学路標識',
    'すくーるぞーんひょうしき,つうがくろひょうしき,ひょうしき,スクールゾーン標識,通学路標識,横断注意標識,道路標識,標識,school zone sign',
    93,
  ],
  [
    'background',
    'bicycle lane sign',
    '自転車専用標識・自転車道標識',
    'じてんしゃせんようひょうしき,じてんしゃどうひょうしき,ひょうしき,自転車専用標識,自転車道標識,道路標識,標識,bicycle lane sign,bike lane sign',
    92,
  ],
  [
    'background',
    'construction sign',
    '工事中標識・道路工事看板',
    'こうじちゅうひょうしき,どうろこうじかんばん,こうじかんばん,ひょうしき,工事中標識,道路工事看板,工事看板,道路標識,標識,construction sign,road work sign',
    94,
  ],

  // ================= 信号機・横断歩道 (Traffic Lights & Crosswalks) =================
  [
    'background',
    'traffic light',
    '信号機・交通信号機',
    'しんごうき,こうつうしんごうき,しんごう,信号機,交通信号機,信号,shingou,traffic light,traffic signal,stoplight',
    97,
  ],
  [
    'background',
    'pedestrian signal',
    '歩行者用信号・歩行者信号',
    'ほこうしゃようしんごう,ほこうしゃしんごう,ほこうしゃようしんごうき,しんごうき,しんごう,歩行者用信号,歩行者用信号機,歩行者信号,信号機,信号,pedestrian signal,pedestrian traffic light,crosswalk signal',
    96,
  ],
  [
    'background',
    'red traffic light',
    '赤信号・止まれ信号',
    'あかしんごう,しんごうき,しんごう,赤信号,信号機,信号,red traffic light,red light',
    94,
  ],
  [
    'background',
    'green traffic light',
    '青信号・進め信号',
    'あおしんごう,しんごうき,しんごう,青信号,信号機,信号,green traffic light,green light',
    94,
  ],
  [
    'background',
    'crosswalk',
    '横断歩道・ゼブラゾーン',
    'おうだんほどう,ぜぶらぞーん,こうさてん,横断歩道,ゼブラゾーン,交差点,道路,道,crosswalk,pedestrian crossing,zebra crossing',
    97,
  ],

  // ================= 道路設備・安全器具 (Roadside Infrastructure & Safety Equipment) =================
  [
    'background',
    'convex mirror',
    'カーブミラー・道路反射鏡',
    'かーぶみらー,どうろはんしゃきょう,カーブミラー,道路反射鏡,道路,道,convex mirror,road mirror,traffic mirror',
    96,
  ],
  [
    'background',
    'guardrail',
    'ガードレール・防護柵',
    'がーどれーる,ぼうごさく,ガードレール,防護柵,道路,道,guardrail,guard rail,crash barrier',
    96,
  ],
  [
    'background',
    'traffic cone',
    'カラーコーン・三角コーン・パイロン',
    'からーこーん,さんかくこーん,ぱいろん,ろーどこーん,せーふてぃこーん,カラーコーン,三角コーン,パイロン,ロードコーン,工事,道路,traffic cone,safety cone,road cone,pylon',
    96,
  ],
  [
    'background',
    'traffic barrier',
    '工事用バリケード・単管バリケード',
    'こうじようばりけーど,たんかんばりけーど,ばりけーど,工事用バリケード,単管バリケード,バリケード,道路工事,traffic barrier,road barricade,construction barrier',
    93,
  ],
  [
    'background',
    'bollard',
    '車止め・ボラード・ポールコーン',
    'くるまどめ,ぼらーど,ぽーるこーん,車止め,ボラード,ポールコーン,道路,bollard,road bollard,traffic post',
    92,
  ],
  [
    'background',
    'road markings',
    '路面標示・白線・横断線',
    'ろめんひょうじ,はくせん,どうろひょうじ,路面標示,白線,道路標示,道路,道,road markings,lane markings',
    93,
  ],
  [
    'background',
    'stop line',
    '停止線・一時停止線',
    'ていしせん,いちじていしせん,停止線,一時停止線,路面標示,道路,stop line',
    92,
  ],
  [
    'background',
    'road',
    '道路・アスファルトの道',
    'どうろ,みち,しゃどう,あすふぁるとのみち,道路,道,車道,アスファルトの道,舗装道路,road,asphalt road,paved road',
    95,
  ],
];

export const ROAD_SIGNS_AND_TRAFFIC_TAGS: TagEntry[] = expandMixedCatalog(
  ROAD_SIGNS_AND_TRAFFIC_ROWS,
  95
);
