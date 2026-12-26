import type { CameraSituationCategoryMeta, CameraSituationItem } from '../types';
import { CAMERA_ANGLE_ITEMS, CAMERA_LENS_ITEMS } from './camera/cameraAnglesAndLenses';
import { SITUATION_ITEMS, WEATHER_ITEMS } from './camera/weatherAndSituations';

export const CAMERA_SITUATION_CATEGORIES: CameraSituationCategoryMeta[] = [
  {
    id: 'all',
    label: 'すべて',
    icon: '📦',
    color: '#A67B4B',
    bgColor: '#F5E9D6',
    borderColor: '#CCA472',
    textColor: '#5B3E22',
  },
  {
    id: 'angle',
    label: 'カメラアングル・構図',
    icon: '📐',
    color: '#3D7EA6',
    bgColor: '#E8F3FA',
    borderColor: '#8FBCD8',
    textColor: '#1E4C6B',
  },
  {
    id: 'lens',
    label: 'レンズ・フォーカス',
    icon: '🔭',
    color: '#6E5AA8',
    bgColor: '#F1ECFA',
    borderColor: '#B3A2DB',
    textColor: '#3F2E73',
  },
  {
    id: 'weather',
    label: '天候・気象',
    icon: '⛈️',
    color: '#2F8A7B',
    bgColor: '#E6F6F3',
    borderColor: '#8CC9BE',
    textColor: '#1C574D',
  },
  {
    id: 'situation',
    label: '状況・エフェクト',
    icon: '💥',
    color: '#D85E45',
    bgColor: '#FDECE7',
    borderColor: '#E8A596',
    textColor: '#8A2F1D',
  },
];

export const CAMERA_SITUATION_ITEMS: CameraSituationItem[] = [
  ...CAMERA_ANGLE_ITEMS,
  ...CAMERA_LENS_ITEMS,
  ...WEATHER_ITEMS,
  ...SITUATION_ITEMS,
];
