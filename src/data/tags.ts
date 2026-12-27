import type { CategoryMeta, SampleSentence, TagCategory, TagEntry } from '../types';
import { ANIMALS_AND_CREATURES_TAGS } from './catalog/animalsAndCreatures';
import { APPEARANCE_TAGS } from './catalog/appearance';
import { ARCHETYPES_AND_ROLES_TAGS } from './catalog/archetypesAndRoles';
import { BACKGROUND_TAGS } from './catalog/background';
import { BUILDINGS_FURNITURE_AND_ITEMS_TAGS } from './catalog/buildingsFurnitureAndItems';
import { CAMERA_AND_SITUATIONS_TAGS } from './catalog/cameraAndSituations';
import { CAMPING_AND_MOUNTAINEERING_TAGS } from './catalog/campingAndMountaineering';
import { CHARACTER_TAGS } from './catalog/character';
import { CLASSICAL_AND_TRADITIONAL_ART_TAGS } from './catalog/classicalAndTraditionalArt';
import { CLOTHING_TAGS } from './catalog/clothing';
import { CURRENCY_AND_MONEY_TAGS } from './catalog/currencyAndMoney';
import { DINOSAURS_AND_BUTTERFLIES_TAGS } from './catalog/dinosaursAndButterflies';
import { ENCYCLOPEDIA_GENERAL_TAGS } from './catalog/encyclopediaGeneral';
import { EVERYDAY_LIFE_TAGS } from './catalog/everydayLife';
import { FAMILY_AND_KINSHIP_TAGS } from './catalog/familyAndKinship';
import { FANTASY_SCIFI_AND_ROLES_TAGS } from './catalog/fantasyScifiAndRoles';
import { FASHION_AND_LEGWEAR_TAGS } from './catalog/fashionAndLegwear';
import { FASHION_POSE_AND_STYLE_TAGS } from './catalog/fashionPoseAndStyle';
import { FOOD_AND_DRINK_TAGS } from './catalog/foodAndDrink';
import { GAMES_SPORTS_AND_PLAY_TAGS } from './catalog/gamesSportsAndPlay';
import { HAND_GESTURES_TAGS } from './catalog/handGestures';
import { HOUSEHOLD_AND_LIGHTING_TAGS } from './catalog/householdAndLighting';
import { MEDICAL_AND_SCIENCE_TAGS } from './catalog/medicalAndScience';
import { MEGA_DICTIONARY_TAGS } from './catalog/megaDictionary';
import { OCCUPATIONS_TAGS } from './catalog/occupations';
import { PC_AND_TOILET_TAGS } from './catalog/pcAndToilet';
import { PESTS_AND_INSECTS_TAGS } from './catalog/pestsAndInsects';
import { PLANTS_AND_FOOD_TAGS } from './catalog/plantsAndFood';
import { POSE_TAGS } from './catalog/pose';
import { QUALITY_TAGS } from './catalog/quality';
import { ROAD_SIGNS_AND_TRAFFIC_TAGS } from './catalog/roadSignsAndTraffic';
import { SECURITY_AND_PEST_CONTROL_TAGS } from './catalog/securityAndPestControl';
import { TOILETRIES_AND_BATH_TAGS } from './catalog/toiletriesAndBath';
import { VEHICLES_NATURE_AND_HOBBIES_TAGS } from './catalog/vehiclesNatureAndHobbies';
import { WEATHER_AND_SEASONS_TAGS } from './catalog/weatherAndSeasons';
import { WORKING_VEHICLES_AND_RAILWAYS_TAGS } from './catalog/workingVehiclesAndRailways';
import { WORLD_CUISINE_AND_SWEETS_TAGS } from './catalog/worldCuisineAndSweets';
import { YOKAI_AND_CRYPTIDS_TAGS } from './catalog/yokaiAndCryptids';

export const CATEGORY_META: Record<TagCategory, CategoryMeta> = {
  character: {
    id: 'character',
    label: '人物・生き物',
    shortLabel: '人物',
    color: '#D85E45',
    bgColor: '#FDECE7',
    borderColor: '#E89B89',
    textColor: '#8A2F1D',
    icon: '🧑',
  },
  appearance: {
    id: 'appearance',
    label: '外見・髪・目・パーツ',
    shortLabel: '外見',
    color: '#C97B1E',
    bgColor: '#FEF4E3',
    borderColor: '#E5B46F',
    textColor: '#7B4609',
    icon: '✨',
  },
  clothing: {
    id: 'clothing',
    label: '服装・小物・食べ物',
    shortLabel: '服装',
    color: '#4F844E',
    bgColor: '#EAF5E9',
    borderColor: '#8FB98D',
    textColor: '#295228',
    icon: '🎀',
  },
  pose: {
    id: 'pose',
    label: 'ポーズ・表情',
    shortLabel: '表情',
    color: '#B24C7E',
    bgColor: '#FCEAF2',
    borderColor: '#DC95B7',
    textColor: '#74234B',
    icon: '😊',
  },
  background: {
    id: 'background',
    label: '背景・天気・街・植物',
    shortLabel: '背景',
    color: '#347A88',
    bgColor: '#E6F4F7',
    borderColor: '#7FB7C2',
    textColor: '#1B4C56',
    icon: '🌅',
  },
  quality: {
    id: 'quality',
    label: '画質・スタイル',
    shortLabel: '画質',
    color: '#6753A3',
    bgColor: '#F0ECFA',
    borderColor: '#A999D4',
    textColor: '#3E2D72',
    icon: '🎨',
  },
};

export const CATEGORY_ORDER: TagCategory[] = [
  'character',
  'appearance',
  'clothing',
  'pose',
  'background',
  'quality',
];

export const LINK_PALETTE = [
  { bg: '#FFE2D6', border: '#E07A5F', text: '#7C2B18', badge: '#D85E45' },
  { bg: '#FFF0C9', border: '#D99B26', text: '#6F4A07', badge: '#C97B1E' },
  { bg: '#DFF3DF', border: '#5E995C', text: '#215020', badge: '#4F844E' },
  { bg: '#DCEFF4', border: '#3E8796', text: '#174852', badge: '#347A88' },
  { bg: '#EFE3FA', border: '#7D63B8', text: '#3F2873', badge: '#6753A3' },
  { bg: '#FDE0EC', border: '#C95D8E', text: '#732148', badge: '#B24C7E' },
  { bg: '#E6EDD5', border: '#7E9448', text: '#3B4A18', badge: '#6B8236' },
  { bg: '#FBE5CF', border: '#C97A40', text: '#6D3812', badge: '#B8652A' },
];

export const QUICK_STARTERS = [
  { char: 'お', hint: 'おでん・お好み焼き・お茶' },
  { char: 'た', hint: 'たこ焼き・台風・立ち姿' },
  { char: 'あ', hint: '雨・アジサイ・アイス' },
  { char: 'こ', hint: 'コーヒー・公園・こたつ' },
  { char: 'し', hint: '柴犬・少女・新幹線' },
  { char: 'か', hint: 'カレー・傘・カフェ' },
  { char: 'o', hint: 'oden・omurice・owl' },
  { char: 'c', hint: 'coffee・cake・cat' },
];

export const SAMPLE_SENTENCES: SampleSentence[] = [
  {
    id: 'oden_stall_ja',
    label: '🍢 冬の屋台でおでん',
    lang: 'ja',
    text: '雪の降る夜、提灯が灯る屋台でおでんを食べるマフラーの少女、白い息、湯気、アニメ風、最高品質',
  },
  {
    id: 'sunset_beach_ja',
    label: '🌅 夕焼けの海辺の少女',
    lang: 'ja',
    text: '夕焼けの海辺で笑っている銀髪の少女、白いワンピース、アニメ風、最高品質',
  },
  {
    id: 'rainbow_cafe_ja',
    label: '🌈 虹の空とカフェの日常',
    lang: 'ja',
    text: '雨上がりの虹の出る空の下、カフェでコーヒーを飲む黒髪の少女、パンケーキ、夕焼けの駅、アニメ風',
  },
  {
    id: 'typhoon_umbrella_ja',
    label: '🌀 台風の日と傘をさす少女',
    lang: 'ja',
    text: '台風の日、激しい雨と強風の中でビニール傘をさして歩く制服の少女、水たまり、映画風',
  },
  {
    id: 'fox_shrine_ja',
    label: '🦊 狐耳と尻尾の巫女',
    lang: 'ja',
    text: '月明かりの神社で微笑む狐耳とふわふわの尻尾の少女、金色の瞳、巫女服、舞い散る花びら、幻想的、最高品質',
  },
  {
    id: 'sunset_beach_en',
    label: '🇬🇧 英語サンプル',
    lang: 'en',
    text: 'a silver-haired fox girl with fluffy tail and golden eyes smiling at a sunset beach, wearing a white sundress, anime style, masterpiece',
  },
];

export const DEFAULT_NEGATIVE_PROMPT =
  'lowres, bad anatomy, bad hands, text, error, missing fingers, extra digit, fewer digits, cropped, worst quality, low quality, normal quality, jpeg artifacts, signature, watermark, blurry';

function buildUniqueTagDatabase(lists: TagEntry[][]): TagEntry[] {
  const byKey = new Map<string, TagEntry>();
  const merged: TagEntry[] = [];
  for (const list of lists) {
    for (const entry of list) {
      const key = entry.tag.toLowerCase();
      const existing = byKey.get(key);
      if (existing) {
        if (entry.popularity > existing.popularity) {
          existing.popularity = entry.popularity;
        }
        for (const r of entry.readings) {
          if (!existing.readings.includes(r)) {
            existing.readings.push(r);
          }
        }
        continue;
      }
      const copy: TagEntry = { ...entry, readings: [...entry.readings] };
      byKey.set(key, copy);
      merged.push(copy);
    }
  }
  return merged;
}

export const TAG_DATABASE: TagEntry[] = buildUniqueTagDatabase([
  FASHION_AND_LEGWEAR_TAGS,
  ROAD_SIGNS_AND_TRAFFIC_TAGS,
  WORKING_VEHICLES_AND_RAILWAYS_TAGS,
  CAMPING_AND_MOUNTAINEERING_TAGS,
  SECURITY_AND_PEST_CONTROL_TAGS,
  HOUSEHOLD_AND_LIGHTING_TAGS,
  PESTS_AND_INSECTS_TAGS,
  PC_AND_TOILET_TAGS,
  TOILETRIES_AND_BATH_TAGS,
  FAMILY_AND_KINSHIP_TAGS,
  OCCUPATIONS_TAGS,
  HAND_GESTURES_TAGS,
  DINOSAURS_AND_BUTTERFLIES_TAGS,
  YOKAI_AND_CRYPTIDS_TAGS,
  CAMERA_AND_SITUATIONS_TAGS,
  GAMES_SPORTS_AND_PLAY_TAGS,
  CLASSICAL_AND_TRADITIONAL_ART_TAGS,
  ARCHETYPES_AND_ROLES_TAGS,
  CURRENCY_AND_MONEY_TAGS,
  MEDICAL_AND_SCIENCE_TAGS,
  CHARACTER_TAGS,
  ANIMALS_AND_CREATURES_TAGS,
  APPEARANCE_TAGS,
  CLOTHING_TAGS,
  POSE_TAGS,
  WEATHER_AND_SEASONS_TAGS,
  BACKGROUND_TAGS,
  EVERYDAY_LIFE_TAGS,
  PLANTS_AND_FOOD_TAGS,
  FOOD_AND_DRINK_TAGS,
  WORLD_CUISINE_AND_SWEETS_TAGS,
  FANTASY_SCIFI_AND_ROLES_TAGS,
  BUILDINGS_FURNITURE_AND_ITEMS_TAGS,
  VEHICLES_NATURE_AND_HOBBIES_TAGS,
  FASHION_POSE_AND_STYLE_TAGS,
  ENCYCLOPEDIA_GENERAL_TAGS,
  MEGA_DICTIONARY_TAGS,
  QUALITY_TAGS,
]);

