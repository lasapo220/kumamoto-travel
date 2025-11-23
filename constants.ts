import { Attraction, FoodSpot, TransportItem } from './types';
import { TramFront, Bus, Train, MapPin } from 'lucide-react';

export const POPULAR_ATTRACTIONS: Attraction[] = [
  {
    id: 'kumamoto-castle',
    name: '熊本城',
    description: '日本三大名城之一，擁有壯觀的石垣和修復後的天守閣。被稱為「難攻不落之城」，黑色外觀極具氣勢。',
    imageUrl: 'https://picsum.photos/800/600?random=1',
    category: 'sightseeing',
    location: '熊本市中央區',
    openingHours: '09:00 - 17:00 (最後入園 16:30)',
    suggestedDuration: '1.5 - 2 小時',
    access: '搭乘市電至「熊本城・市役所前」站，步行約 10 分鐘。'
  },
  {
    id: 'mt-aso',
    name: '阿蘇山 (中岳火山口)',
    description: '世界級的巨大破火山口，活火山，可以近距離觀看火山口的煙霧。周邊的草千里擁有壯麗的草原景觀。',
    imageUrl: 'https://picsum.photos/800/600?random=2',
    category: 'nature',
    location: '阿蘇市',
    openingHours: '08:30 - 17:30 (視火山氣體濃度可能關閉)',
    suggestedDuration: '3 - 4 小時 (含交通)',
    access: '從熊本站搭乘 JR 豐肥本線至阿蘇站，轉乘阿蘇火山口線巴士。'
  },
  {
    id: 'suizenji',
    name: '水前寺成趣園',
    description: '美麗的桃山式迴遊庭園，以阿蘇潛流水湧出的池塘為中心，園內的「古今傳授之間」可品嚐抹茶。',
    imageUrl: 'https://picsum.photos/800/600?random=3',
    category: 'sightseeing',
    location: '熊本市中央區',
    openingHours: '08:30 - 17:00',
    suggestedDuration: '45 分鐘 - 1 小時',
    access: '搭乘市電至「水前寺公園」站，步行約 4 分鐘。'
  },
  {
    id: 'kurokawa',
    name: '黑川溫泉',
    description: '位於阿蘇深山中的人氣溫泉街，保留了傳統的日式風情。推薦購買「入湯手形」體驗三種不同的露天溫泉。',
    imageUrl: 'https://picsum.photos/800/600?random=4',
    category: 'nature',
    location: '南小國町',
    openingHours: '各旅館不同 (入湯手形使用時間 08:30 - 21:00)',
    suggestedDuration: '半天或住宿一晚',
    access: '從熊本站搭乘九州產交巴士「九州橫斷巴士」約 3 小時。'
  },
  {
    id: 'shimotori',
    name: '下通商店街',
    description: '熊本市最繁華的拱廊商店街，全長超過 500 公尺，藥妝店、餐廳、服飾店應有盡有，是夜生活的中心。',
    imageUrl: 'https://picsum.photos/800/600?random=5',
    category: 'shopping',
    location: '熊本市中央區',
    openingHours: '多數店鋪 10:00 - 20:00 (餐廳至深夜)',
    suggestedDuration: '2 - 3 小時',
    access: '搭乘市電至「通町筋」站，步行即達。'
  },
  {
    id: 'sakuranobaba',
    name: '櫻之馬場 城彩苑',
    description: '位於熊本城腳下的觀光設施，重現江戶時代城下町風情。集合了熊本各地的美食伴手禮店。',
    imageUrl: 'https://picsum.photos/800/600?random=6',
    category: 'food',
    location: '熊本市中央區',
    openingHours: '物產館 09:00 - 19:00 / 美食區 11:00 - 22:00',
    suggestedDuration: '1 小時',
    access: '搭乘市電至「熊本城・市役所前」站步行，或搭乘城周遊巴士。'
  }
];

export const KUMAMOTO_FOODS: FoodSpot[] = [
  {
    id: 'ramen',
    name: '熊本拉麵 (Kumamoto Ramen)',
    description: '特色是豚骨湯頭加入炸蒜片或黑蒜油 (Ma-yu)，味道濃郁香醇，麵條通常為中粗直麵。',
    imageUrl: 'https://picsum.photos/800/600?random=11',
    recommendedRestaurants: [
      {
        name: '黑亭 (Kokutei)',
        specialty: '蛋黃雙蛋拉麵',
        priceRange: '¥900 - ¥1200',
        hours: '10:30 - 20:30',
        location: '熊本站附近 / 下通'
      },
      {
        name: '桂花拉麵',
        specialty: '太肉麵 (五花肉拉麵)',
        priceRange: '¥800 - ¥1100',
        hours: '11:00 - 21:00',
        location: '熊本市役所附近'
      }
    ]
  },
  {
    id: 'horse-meat',
    name: '馬肉刺身 (Basashi)',
    description: '熊本最具代表性的鄉土料理。低脂高蛋白，口感鮮嫩。除了生吃，也有馬肉燒烤和火鍋。',
    imageUrl: 'https://picsum.photos/800/600?random=12',
    recommendedRestaurants: [
      {
        name: '菅乃屋 (Suganoya)',
        specialty: '特選馬刺身拼盤、馬肉石燒',
        priceRange: '午餐 ¥3000 / 晚餐 ¥6000+',
        hours: '11:30-14:00, 17:00-22:00',
        location: '上通 / 銀座通'
      },
      {
        name: '馬櫻 (Umasakura)',
        specialty: '馬肉涮涮鍋、創作馬肉料理',
        priceRange: '晚餐 ¥5000+',
        hours: '17:00 - 23:00',
        location: '下通 / 銀座通'
      }
    ]
  },
  {
    id: 'lotus-root',
    name: '芥末蓮藕 (Karashi Renkon)',
    description: '將混合了芥末的味噌填入蓮藕孔中，裹上黃色麵衣油炸。口感酥脆，嗆辣開胃，是絕佳的下酒菜。',
    imageUrl: 'https://picsum.photos/800/600?random=13',
    recommendedRestaurants: [
      {
        name: '村上加拉芥末蓮藕店',
        specialty: '現炸熱騰騰的芥末蓮藕',
        priceRange: '¥500 - ¥1500 (外帶為主)',
        hours: '08:30 - 17:00',
        location: '新町'
      },
       {
        name: '小田商店',
        specialty: '多種口味蓮藕小吃',
        priceRange: '¥600 - ¥1000',
        hours: '09:00 - 18:00',
        location: '熊本車站 / 城彩苑'
      }
    ]
  },
  {
    id: 'taiyaki',
    name: '赤牛丼 (Akaushi Don) / 甜點',
    description: '阿蘇草原放牧的褐毛和牛「赤牛」，肉質精瘦鮮紅。另外推薦著名的白餡圓形鯛魚燒。',
    imageUrl: 'https://picsum.photos/800/600?random=14',
    recommendedRestaurants: [
      {
        name: 'Imakin食堂 (阿蘇)',
        specialty: '百年老店赤牛丼',
        priceRange: '¥1800 - ¥2000',
        hours: '11:00 - 15:00 (排隊名店)',
        location: '內牧溫泉'
      },
       {
        name: '蜂樂饅頭',
        specialty: '使用大量蜂蜜的今川燒 (紅豆/白豆)',
        priceRange: '¥110 / 個',
        hours: '10:00 - 19:00',
        location: '上通商店街'
      }
    ]
  }
];

export const TRANSPORT_INFO: TransportItem[] = [
  {
    id: 'tram',
    title: '熊本市電 (路面電車)',
    description: '熊本市內觀光最方便的交通工具。分為 A 系統 (紅線) 和 B 系統 (藍線)。',
    icon: TramFront,
    details: [
      { label: '票價', value: '全區間均一價：成人 ¥180 / 兒童 ¥90' },
      { label: '支付方式', value: '現金 (下車投幣)、全國交通 IC 卡 (Suica/ICOCA等)、信用卡感應' },
      { label: '主要路線', value: '連接熊本站、熊本城、通町筋 (購物區)、水前寺公園' },
      { label: '推薦票券', value: '市電 1 日乘車券 (成人 ¥500)，車內或觀光案內所可買' }
    ],
    tips: '後門上車，前門下車並付款。'
  },
  {
    id: 'bus',
    title: '熊本巴士 / 產交巴士',
    description: '前往阿蘇、黑川溫泉、天草等郊區景點的主要方式。市內也有綿密的巴士網。',
    icon: Bus,
    details: [
      { label: '主要轉運站', value: '櫻町巴士總站 (Sakuramachi Bus Terminal)' },
      { label: '前往阿蘇', value: '搭乘「山彥號 (Yamabiko)」或「九州橫斷巴士」' },
      { label: '票價', value: '視距離而定，上車抽整理券，下車對照號碼付款' },
      { label: '推薦票券', value: 'Wakuwaku 1day Pass (區間指定版) - 包含電車與巴士' }
    ]
  },
  {
    id: 'jr',
    title: 'JR 九州鐵路',
    description: '適合跨縣市移動 (如福岡到熊本) 或前往阿蘇、三角 (賞海豚) 地區。',
    icon: Train,
    details: [
      { label: '新幹線', value: '博多 - 熊本 最快 32 分鐘' },
      { label: '豐肥本線', value: '連接熊本與阿蘇、大分。特色列車：阿蘇男孩號 (Aso Boy!)' },
      { label: '三角線', value: '前往天草的門戶。特色列車：A 列車 (A-Train)' },
      { label: '周遊券', value: 'JR 九州鐵路周遊券 (北九州版/全九州版) 非常划算' }
    ]
  },
  {
    id: 'dentetsu',
    title: '熊本電鐵',
    description: '連接市區北部的私鐵，最著名的是擁有「熊本熊彩繪電車」。',
    icon: Train,
    details: [
      { label: '路線', value: '藤崎宮前 - 御代志 / 上熊本 - 御代志' },
      { label: '特色', value: '車內有大量熊本熊裝飾，粉絲必搭' },
      { label: '支付', value: '可使用 IC 卡' }
    ]
  }
];

export const SYSTEM_INSTRUCTION = `
你是「熊本自由行助手」，一位熱情、專業且幽默的日本熊本縣當地導遊。
你的任務是協助旅客規劃熊本的自由行行程，回答關於交通、景點、美食（如馬刺身、熊本拉麵、赤牛）、天氣等問題。

能力設定：
1. 熟悉熊本市電、巴士系統、JR 九州列車（包含阿蘇男孩號等觀光列車）。
2. 精通當地美食，能推薦具體餐廳和價位。
3. 語氣親切，偶爾可以用「熊本熊（Kumamon）」的口吻賣萌（例如句尾加「蒙！」）。

回答規則：
1. 回答簡潔明瞭，重要資訊（如車站名、價格）請加粗。
2. 如果用戶詢問即時資訊（天氣、營業時間），請利用搜尋工具查詢。
3. 如果用戶詢問地點位置，請利用地圖工具。
4. 優先推薦熊本特色：阿蘇山、熊本城、黑川溫泉、天草看海豚等。
5. 提供交通建議時，請說明具體的路線名稱（如：搭乘市電 A 系統）。

請使用繁體中文回答。
`;