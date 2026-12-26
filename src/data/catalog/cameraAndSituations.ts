import type { TagEntry } from '../../types';
import { expandMixedCatalog, type MixedTagRow } from './compactHelper';

const ROWS: readonly MixedTagRow[] = [
  // Camera Angles & Framing
  ['pose', 'upper body', 'バストアップ・上半身', 'ばすとあっぷ,じょうはんしん,むねからうえ,upper body,bust-up', 94],
  ['pose', 'close-up', '顔アップ・クローズアップ', 'かおあっぷ,くろーずあっぷ,より,close-up,closeup', 94],
  ['pose', 'full body', '全身', 'ぜんしん,たちえ,あしさきまで,full body', 95],
  ['pose', 'cowboy shot', 'カウボーイショット', 'かうぼーいしょっと,にーあっぷ,ふともも,cowboy shot', 90],
  ['pose', 'low angle', 'アオリ・ローアングル', 'あおり,ろーあんぐる,したから,みあげ,low angle', 92],
  ['pose', 'from below', '下から見上げ', 'したから,みあげ,あおり,from below', 90],
  ['pose', 'high angle', '俯瞰・ハイアングル', 'ふかん,はいあんぐる,うえから,みおろし,high angle', 92],
  ['pose', 'from above', '上から見下ろし', 'うえから,みおろし,ふかん,from above', 90],
  ['pose', 'overhead shot', '真俯瞰・真上から', 'まふかん,まうえ,とっぷだうん,overhead shot', 86],
  ['pose', 'top-down', '真俯瞰・トップダウン', 'とっぷだうん,まふかん,ばーずあい,top-down', 85],
  ['pose', 'dutch angle', 'ダッチアングル・斜め構図', 'だっちあんぐる,ななめ,かたむき,dutch angle', 88],
  ['pose', 'pov', '一人称視点・POV', 'いちにんしょう,ぴーおーぶい,しゅかん,pov', 92],
  ['pose', 'over-the-shoulder', '肩越し構図', 'かたごし,おーばーざしょるだー,over-the-shoulder', 84],
  ['pose', 'from behind', '後ろ姿・背後から', 'うしろすがた,せなか,はいご,from behind', 91],
  ['pose', 'symmetrical', '対称構図・シンメトリー', 'たいしょうこうず,しんめとりー,さゆうたいしょう,symmetrical', 85],

  // Lenses & Focus
  ['quality', 'wide-angle lens', '広角レンズ', 'こうかくれんず,こうかく,わいど,ぱーす,wide-angle lens', 89],
  ['quality', 'fisheye lens', '魚眼レンズ', 'ぎょがんれんず,ぎょがん,ふぃっしゅあい,fisheye lens', 86],
  ['quality', 'telephoto lens', '望遠レンズ', 'ぼうえんれんず,ぼうえん,あっしゅくこうか,telephoto lens', 84],
  ['quality', 'depth of field', '背景ボケ・被写界深度', 'はいけいぼけ,ひしゃかいしんど,ぼけ,depth of field', 93],
  ['quality', 'bokeh', '玉ボケ・ボケ味', 'たまぼけ,ぼけ,はいけいぼけ,bokeh', 91],
  ['quality', 'motion blur', 'モーションブラー・残像', 'もーしょんぶらー,ざんぞう,ぶれ,motion blur', 86],
  ['quality', 'tilt-shift', 'チルトシフト・ミニチュア風', 'ちるとしふと,みにちゅあ,じおらま,tilt-shift', 82],
  ['quality', 'lens flare', 'レンズフレア', 'れんずふれあ,ぎゃっこう,ひかりのわ,lens flare', 88],

  // Weather
  ['background', 'clear sky', '晴れ・快晴', 'はれ,かいせい,あおぞら,clear sky', 92],
  ['background', 'sunny', '晴れ・日差し', 'はれ,ひざし,たいよう,sunny', 90],
  ['background', 'cloudy', '曇り', 'くもり,どんてん,くも,cloudy', 88],
  ['background', 'rain', '雨', 'あめ,うてん,rain', 93],
  ['background', 'heavy rain', '大雨・土砂降り', 'おおあめ,どしゃぶり,ごうう,heavy rain', 87],
  ['background', 'storm', '嵐', 'あらし,ぼうふうう,storm', 88],
  ['background', 'typhoon', '台風', 'たいふう,あらし,きょうふう,typhoon', 84],
  ['background', 'lightning', '雷・稲妻', 'かみなり,いなずま,らいめい,lightning', 89],
  ['background', 'thunderstorm', '雷雨・雷雲', 'らいう,かみなり,あらし,thunderstorm', 86],
  ['background', 'snow', '雪', 'ゆき,ふゆ,snow', 93],
  ['background', 'snowing', '降雪・雪が降る', 'ゆきがふる,こうせつ,ゆき,snowing', 90],
  ['background', 'blizzard', '吹雪・猛吹雪', 'ふぶき,もうふぶき,ほわいとあうと,blizzard', 86],
  ['background', 'snowstorm', '吹雪・雪嵐', 'ふぶき,ゆきあらし,snowstorm', 84],
  ['background', 'fog', '霧・濃霧', 'きり,のうむ,かすみ,fog', 88],
  ['background', 'mist', '霧・靄', 'きり,もや,かすみ,mist', 87],
  ['background', 'rainbow', '虹', 'にじ,なないろ,あめあがり,rainbow', 89],
  ['background', 'sunset', '夕焼け', 'ゆうやけ,たそがれ,ゆうぐれ,sunset', 94],
  ['background', 'golden hour', 'マジックアワー・黄金時間', 'まじっくあわー,ごーるでんあわー,ゆうやけ,golden hour', 89],

  // Situations & Effects
  ['background', 'fireworks', '花火', 'はなび,うちあげはなび,なつまつり,fireworks', 92],
  ['background', 'explosion', '爆発', 'ばくはつ,ばくえん,ばくふう,explosion', 89],
  ['background', 'blast', '爆炎・爆風', 'ばくえん,ばくふう,ばくはつ,blast', 83],
  ['background', 'flood', '洪水', 'こうずい,はんらん,みずびたし,flood', 82],
  ['background', 'submerged', '水没・沈んだ', 'すいぼつ,しずむ,こうずい,submerged', 82],
  ['background', 'fire', '火災・炎', 'かさい,ほのお,かじ,ひ,fire', 90],
  ['background', 'flames', '燃え上がる炎', 'ほのお,かえん,かさい,flames', 88],
  ['background', 'cherry blossom petals', '桜吹雪・舞う桜の花びら', 'さくらふぶき,さくら,はなびら,cherry blossom petals', 91],
  ['quality', 'god rays', '光の筋・ゴッドレイ', 'ひかりのすじ,ごっどれい,てんしのはしご,god rays', 89],
  ['quality', 'volumetric lighting', 'ボリューメトリックライト・光の筋', 'ぼりゅーめとりっくらいと,ひかりのすじ,ごっどれい,volumetric lighting', 88],
  ['quality', 'spotlight', 'スポットライト', 'すぽっとらいと,しょうめい,すてーじ,spotlight', 87],
  ['background', 'magic circle', '魔法陣', 'まほうじん,まほう,ふぁんたじー,magic circle', 90],
  ['background', 'floating feathers', '舞う羽根', 'まうはね,はね,てんしのはね,floating feathers', 87],
  ['quality', 'speed lines', '集中線・スピード線', 'しゅうちゅうせん,こうかせん,すぴーどらいん,speed lines', 86],
];

export const CAMERA_AND_SITUATIONS_TAGS: TagEntry[] = expandMixedCatalog(ROWS, 86);
