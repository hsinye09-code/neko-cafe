// Every topic you can choose, grouped for the study page. A topic can have several parts, each with words and a story.
import { CAFE, TRAVEL, ADVENTURE, MAGIC } from './topics/sets-a.js';
import { COOK, ONSEN, SEASONS, CATS, FEELINGS } from './topics/daily.js';
import { PALACE, REBELS, FOREST } from './topics/tales.js';
import { GENSHIN } from './topics/genshin.js';
import { TRAVELLER2, MONDSTADT, LIYUE, INAZUMA, SUMERU, FONTAINE, NODKRAI, SNEZHNAYA } from './topics/teyvat.js';
import { DRIVE, DRIVE2, BOOK, BOOK2 } from './topics/trip2.js';
import { FUKUOKA, YAME, KUMAMOTO, TAKACHIHO, BEPPU, KAGOSHIMA, HIKING, FOODSHOP, CLOTHES, TAXFREE } from './topics/kyushu.js';
import { CAFE2, COOK2, TRAVEL2, ONSEN2, ADVENTURE2, MAGIC2, PALACE2, REBELS2, FOREST2, CATS2, SEASONS2, FEELINGS2 } from './topics/more.js';
import { EATOUT, HEALTH, DIRECTIONS, SCHOOL, TALES, ANIMALS, HOME, FRIENDS } from './topics/everyday.js';
import { PEACE, LOVE, STRENGTH, NATIVITY, WORSHIP } from './topics/bible.js';
import { KEEPER, PRAYER, BLESSED, EASTER, CREATION } from './topics/bible2.js';

/** words are taught part by part, and stories are read in order. */
const topic = (id, name, icon, ...parts) => ({
  id, name, icon,
  words: parts.flatMap((p, part) => p.words.map((w) => ({ ...w, part }))),
  stories: parts.map((p) => p.story),
  easyStory: parts[0].easyStory,
});

export const GROUPS = [
  { name: 'Genshin Impact', topics: [
    topic('genshin', 'A day in Teyvat', 'gem', GENSHIN, TRAVELLER2),
    topic('mondstadt', 'Mondstadt', 'windwheel', MONDSTADT),
    topic('liyue', 'Liyue', 'lantern', LIYUE),
    topic('inazuma', 'Inazuma', 'lightning', INAZUMA),
    topic('sumeru', 'Sumeru', 'sprout', SUMERU),
    topic('fontaine', 'Fontaine', 'slice', FONTAINE),
    topic('nodkrai', 'Nod-Krai', 'moon', NODKRAI),
    topic('snezhnaya', 'Snezhnaya', 'snow', SNEZHNAYA),
  ] },
  { name: 'Food and travel', topics: [
    topic('cafe', 'Cafés and sweets', 'slice', CAFE, CAFE2),
    topic('eatout', 'Eating out', 'ramen', EATOUT),
    topic('cook', 'Cooking at home', 'pot', COOK, COOK2),
    topic('travel', 'Trains and trips', 'train', TRAVEL, TRAVEL2),
    topic('directions', 'Finding your way', 'signpost', DIRECTIONS),
    topic('driving', 'Driving in Japan', 'car', DRIVE, DRIVE2),
    topic('booking', 'Travel booking websites', 'phone', BOOK, BOOK2),
    topic('onsen', 'Hot springs and inns', 'onsen', ONSEN, ONSEN2),
  ] },
  { name: 'Your Kyushu trip', topics: [
    topic('fukuoka', 'Fukuoka food stalls', 'stall', FUKUOKA),
    topic('yame', 'Yame tea fields', 'tealeaf', YAME),
    topic('kumamoto', 'Kumamoto and Aso', 'volcano', KUMAMOTO),
    topic('takachiho', 'Takachiho Gorge', 'waterfall', TAKACHIHO),
    topic('beppu', 'Beppu hot springs', 'steambasket', BEPPU),
    topic('kagoshima', 'Kagoshima', 'shavedice', KAGOSHIMA),
    topic('hiking', 'Hiking', 'boots', HIKING),
    topic('foodshop', 'Shopping for food', 'basket', FOODSHOP),
    topic('clothes', 'Uniqlo and Muji', 'shirt', CLOTHES),
    topic('taxfree', 'Don Quijote and tax-free', 'receipt', TAXFREE),
  ] },
  { name: 'Anime and adventure', topics: [
    topic('adventure', 'Fantasy adventure', 'sword', ADVENTURE, ADVENTURE2),
    topic('magic', 'Everyday magic', 'hat', MAGIC, MAGIC2),
    topic('palace', 'Palace mysteries', 'herb', PALACE, PALACE2),
    topic('rebels', 'Strategy and rebellion', 'chess', REBELS, REBELS2),
    topic('forest', 'Countryside spirits', 'tree', FOREST, FOREST2),
    topic('tales', 'Once upon a time', 'peach', TALES),
  ] },
  { name: 'Cute and everyday', topics: [
    topic('cats', 'Cats', 'paw', CATS, CATS2),
    topic('animals', 'Aquariums and animals', 'penguin', ANIMALS),
    topic('seasons', 'Seasons and festivals', 'firework', SEASONS, SEASONS2),
    topic('feelings', 'Feelings', 'smile', FEELINGS, FEELINGS2),
    topic('friends', 'Friends and messages', 'phone', FRIENDS),
    topic('home', 'Around the house', 'house', HOME),
    topic('school', 'School life', 'school', SCHOOL),
    topic('health', 'Feeling poorly', 'medicine', HEALTH),
  ] },
  { name: 'Bible and worship', topics: [
    topic('nativity', 'The Christmas story', 'manger', NATIVITY),
    topic('easter', 'Easter morning', 'openTomb', EASTER),
    topic('creation', 'In the beginning', 'shine', CREATION),
    topic('peace', 'Peace and comfort', 'dove', PEACE),
    topic('keeper', 'My help comes from', 'mountain', KEEPER),
    topic('prayer', 'The Lord’s Prayer', 'candle', PRAYER),
    topic('blessed', 'Blessed are', 'sheep', BLESSED),
    topic('love', 'Love', 'heart', LOVE),
    topic('strength', 'Hope and strength', 'wings', STRENGTH),
    topic('worship', 'Worship and praise', 'harp', WORSHIP),
  ] },
];
export const TOPICS = GROUPS.flatMap((g) => g.topics);
