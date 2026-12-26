import type { TagEntry } from '../../types';
import { expandMixedCatalog, type MixedTagRow } from './compactHelper';

/**
 * 恐竜・古生物・化石 (Dinosaurs & Prehistoric Creatures) および
 * 蝶・蛾の品種・羽・群れ (Butterfly & Moth Species) の辞書カタログ。
 */
const DINOSAURS_AND_BUTTERFLIES_ROWS: readonly MixedTagRow[] = [
  // ================= 恐竜・古生物・化石 (DINOSAURS & PREHISTORIC CREATURES) =================
  ['character', 'dinosaur', '恐竜・ダイナソー', 'きょうりゅう,だいなそー,恐竜,古生物,dinosaur,dinosaurs,dino', 95],
  ['character', 'tyrannosaurus rex', 'ティラノサウルス・Tレックス・暴君竜', 'てぃらのさうるす,ちらのさうるす,てぃーれっくす,ティラノサウルス,ティラノ,Tレックス,T-REX,暴君竜,恐竜,tyrannosaurus,tyrannosaurus rex,t-rex,trex,t rex', 96],
  ['character', 'triceratops', 'トリケラトプス・角竜', 'とりけらとぷす,かくりゅう,トリケラトプス,角竜,恐竜,triceratops', 95],
  ['character', 'stegosaurus', 'ステゴサウルス・剣竜', 'すてごさうるす,けんりゅう,ステゴサウルス,剣竜,恐竜,stegosaurus', 95],
  ['character', 'brachiosaurus', 'ブラキオサウルス・竜脚類', 'ぶらきおさうるす,りゅうきゃくるい,ブラキオサウルス,竜脚類,首長恐竜,恐竜,brachiosaurus,sauropod', 95],
  ['character', 'velociraptor', 'ヴェロキラプトル・ベロキラプトル・ラプトル', 'ゔぇろきらぷとる,べろきらぷとる,らぷとる,ヴェロキラプトル,ベロキラプトル,ラプトル,恐竜,velociraptor,raptor', 95],
  ['character', 'pteranodon', 'プテラノドン・翼竜', 'ぷてらのどん,よくりゅう,プテラノドン,翼竜,恐竜,pteranodon,pterosaur,pterodactyl', 95],
  ['character', 'pterosaur', '翼竜・プテロサウルス', 'よくりゅう,ぷてろさうるす,翼竜,空飛ぶ恐竜,恐竜,pterosaur,pterodactyl', 93],
  ['character', 'ankylosaurus', 'アンキロサウルス・鎧竜', 'あんきろさうるす,よろいりゅう,アンキロサウルス,鎧竜,恐竜,ankylosaurus', 94],
  ['character', 'spinosaurus', 'スピノサウルス', 'すぴのさうるす,スピノサウルス,恐竜,spinosaurus', 95],
  ['character', 'plesiosaur', 'プレシオサウルス・首長竜', 'ぷれしおさうるす,くびながりゅう,プレシオサウルス,首長竜,海竜,恐竜,ネッシー,plesiosaur,plesiosaurus', 95],
  ['character', 'mosasaurus', 'モササウルス・海竜', 'もささうるす,かいりゅう,モササウルス,海竜,恐竜,古生物,mosasaurus,mosasaur', 95],
  ['character', 'parasaurolophus', 'パラサウロロフス', 'ぱらさうろろふす,パラサウロロフス,恐竜,parasaurolophus', 94],
  ['character', 'allosaurus', 'アロサウルス', 'あろさうるす,アロサウルス,恐竜,allosaurus', 94],
  ['character', 'diplodocus', 'ディプロドクス', 'でぃぷろどくす,ディプロドクス,恐竜,diplodocus', 91],
  ['character', 'iguanodon', 'イグアノドン', 'いぐあのどん,イグアノドン,恐竜,iguanodon', 91],
  ['character', 'pachycephalosaurus', 'パキケファロサウルス・堅頭竜', 'ぱきけふぁろさうるす,けんとうりゅう,パキケファロサウルス,恐竜,pachycephalosaurus', 91],
  ['character', 'carnotaurus', 'カルノタウルス', 'かるのたうるす,カルノタウルス,恐竜,carnotaurus', 91],
  ['character', 'giganotosaurus', 'ギガノトサウルス', 'ぎがのとさうるす,ギガノトサウルス,恐竜,giganotosaurus', 91],
  ['character', 'quetzalcoatlus', 'ケツァルコアトルス・巨大翼竜', 'けつぁるこあとるす,ケツァルコアトルス,翼竜,恐竜,quetzalcoatlus', 91],
  ['character', 'archaeopteryx', '始祖鳥・アーケオプテリクス', 'しそちょう,あーけおぷてりくす,始祖鳥,アーケオプテリクス,古生物,恐竜,archaeopteryx', 92],
  ['character', 'mammoth', 'マンモス・ケナガマンモス', 'まんもす,けながまんもす,マンモス,ケナガマンモス,古生物,氷河期,mammoth,woolly mammoth', 95],
  ['character', 'saber-toothed tiger', 'サーベルタイガー・剣歯虎・スミロドン', 'さーべるたいがー,けんしこ,すみろどん,サーベルタイガー,剣歯虎,スミロドン,古生物,saber-toothed tiger,sabertooth tiger,saber-toothed cat,smilodon', 95],
  ['character', 'megalodon', 'メガロドン・巨大ザメ', 'めがろどん,メガロドン,古生物,サメ,megalodon', 92],
  ['character', 'anomalocaris', 'アノマロカリス', 'あのまろかりす,アノマロカリス,古生物,カンブリア紀,anomalocaris', 91],
  ['character', 'ammonite', 'アンモナイト', 'あんもないと,アンモナイト,古生物,化石,ammonite,ammonite fossil', 95],
  ['character', 'trilobite', '三葉虫・サンヨウチュウ・トリロバイト', 'さんようちゅう,とりろばいと,三葉虫,サンヨウチュウ,古生物,化石,trilobite', 95],
  ['clothing', 'dinosaur fossil', '恐竜の化石・恐竜化石', 'きょうりゅうのかせき,かせき,恐竜の化石,恐竜化石,化石,古生物,dinosaur fossil,fossil', 95],
  ['background', 'dinosaur skeleton', '恐竜の骨格標本・骨格標本', 'きょうりゅうのこっかくひょうほん,こっかくひょうほん,こっかく,骨格標本,恐竜の骨格,博物館,化石,dinosaur skeleton,fossil skeleton,skeleton display', 95],
  ['background', 'prehistoric jungle', '太古の森・白亜紀の森・ジュラ紀', 'たいこのもり,はくあき,じゅらき,太古の森,恐竜時代,古代,prehistoric jungle,prehistoric,cretaceous,jurassic', 91],
  ['background', 'natural history museum', '自然史博物館・恐竜博物館', 'しぜんしはくぶつかん,きょうりゅうはくぶつかん,博物館,骨格標本,natural history museum,dinosaur museum', 92],

  // ================= 蝶・蛾の種類・羽・群れ (BUTTERFLY & MOTH SPECIES) =================
  ['character', 'cabbage white butterfly', 'モンシロチョウ・紋白蝶・もんしろちょう', 'もんしろちょう,モンシロチョウ,紋白蝶,しろちょう,白蝶,蝶,ちょう,昆虫,虫,cabbage white butterfly,cabbage white,white butterfly,pieris rapae', 96],
  ['character', 'swallowtail butterfly', 'アゲハチョウ・揚羽蝶・アゲハ・ナミアゲハ', 'あげはちょう,あげは,なみあげは,アゲハチョウ,揚羽蝶,アゲハ,ナミアゲハ,鳳蝶,蝶,ちょう,昆虫,虫,swallowtail butterfly,swallowtail,papilio xuthus', 96],
  ['character', 'old world swallowtail', 'キアゲハ・黄揚羽・きあげは', 'きあげは,キアゲハ,黄揚羽,アゲハ,蝶,ちょう,昆虫,虫,old world swallowtail,yellow swallowtail,papilio machaon', 95],
  ['character', 'black swallowtail butterfly', 'カラスアゲハ・黒アゲハ・クロアゲハ', 'からすあげは,くろあげは,みやまからすあげは,カラスアゲハ,烏揚羽,黒アゲハ,クロアゲハ,アゲハ,蝶,ちょう,昆虫,虫,black swallowtail,black swallowtail butterfly,alpine black swallowtail,black butterfly', 95],
  ['character', 'morpho butterfly', 'モルフォチョウ・モルフォ蝶・ブルーモルフォ', 'もるふぉちょう,もるふぉ,ぶるーもるふぉ,モルフォチョウ,モルフォ蝶,青い蝶,蝶,ちょう,昆虫,虫,morpho butterfly,blue morpho,morpho', 96],
  ['character', 'monarch butterfly', 'オオカバマダラ・モナークバタフライ', 'おおかばまだら,もなーくばたふらい,オオカバマダラ,大樺斑,蝶,ちょう,昆虫,虫,monarch butterfly,monarch', 95],
  ['character', 'chestnut tiger butterfly', 'アサギマダラ・浅葱斑', 'あさぎまだら,アサギマダラ,浅葱斑,渡り蝶,蝶,ちょう,昆虫,虫,chestnut tiger butterfly,chestnut tiger,parantica sita', 95],
  ['character', 'great purple emperor', 'オオムラサキ・大紫・国蝶', 'おおむらさき,こくちょう,オオムラサキ,大紫,国蝶,蝶,ちょう,昆虫,虫,great purple emperor,japanese emperor butterfly,sasakia charonda', 95],
  ['character', 'gossamer-winged butterfly', 'シジミチョウ・蜆蝶・ヤマトシジミ', 'しじみちょう,やまとしじみ,るりしじみ,シジミチョウ,蜆蝶,蝶,ちょう,昆虫,虫,gossamer-winged butterfly,lycaenidae,blue butterfly', 95],
  ['character', 'peacock butterfly', 'クジャクチョウ・孔雀蝶', 'くじゃくちょう,クジャクチョウ,孔雀蝶,蝶,ちょう,昆虫,虫,peacock butterfly,aglais io', 95],
  ['character', 'sulfur butterfly', 'モンキチョウ・紋黄蝶', 'もんきちょう,モンキチョウ,紋黄蝶,黄色い蝶,蝶,ちょう,昆虫,虫,sulfur butterfly,clouded yellow', 92],
  ['character', 'red admiral butterfly', 'アカタテハ・赤立羽', 'あかたては,アカタテハ,赤立羽,タテハチョウ,蝶,ちょう,昆虫,虫,red admiral,red admiral butterfly', 91],
  ['character', 'birdwing butterfly', 'トリバネアゲハ・鳥羽揚羽', 'とりばねあげは,トリバネアゲハ,アゲハ,蝶,ちょう,昆虫,虫,birdwing butterfly', 91],
  ['character', 'luna moth', 'オオミズアオ・大水青・ルナモス', 'おおみずあお,るなもす,オオミズアオ,大水青,月の蛾,蛾,が,昆虫,虫,luna moth,actias,actias artemis,moon moth', 95],
  ['character', 'atlas moth', 'ヨナグニサン・与那国蚕・アトラスモス', 'よなぐにさん,あとらすもす,ヨナグニサン,与那国蚕,巨大蛾,蛾,が,昆虫,虫,atlas moth,attacus atlas', 95],
  ['character', 'silkworm moth', 'カイコガ・蚕蛾', 'かいこが,かいこ,カイコガ,蚕蛾,白い蛾,蛾,が,昆虫,虫,silkworm moth,silk moth', 91],
  ['character', "death's-head hawkmoth", 'メンガタスズメ・ドクロ蛾', 'めんがたすずめ,どくろが,メンガタスズメ,蛾,が,昆虫,虫,deaths-head hawkmoth,hawkmoth', 90],
  ['appearance', 'butterfly wings', '蝶の羽・蝶の翼', 'ちょうのはね,ちょうのつばさ,蝶の羽,蝶の翼,蝶羽,はね,butterfly wings,wings', 93],
  ['background', 'butterfly swarm', '蝶の群れ・舞う蝶の群れ', 'ちょうのむれ,まうちょう,蝶の群れ,蝶々,蝶,butterfly swarm,swarm of butterflies,many butterflies', 94],
];

export const DINOSAURS_AND_BUTTERFLIES_TAGS: TagEntry[] = expandMixedCatalog(
  DINOSAURS_AND_BUTTERFLIES_ROWS,
  92
);
