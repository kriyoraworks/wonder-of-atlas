export type CountryId = 'switzerland' | 'japan' | 'india' | 'south-korea';

export interface IconicPlace {
  id: string;
  name: string;
  region: string;
  image: string;
  imageAlt: string;
  caption: string;
  extendedNote: string;
  elevationOrEra: string;
  bestHour: string;
}

export interface CulinaryDish {
  id: string;
  name: string;
  image: string;
  imageAlt: string;
  flavorTags: string[];
  ingredients: string[];
  description: string;
  servingRitual: string;
  originNote: string;
}

export interface EtiquetteFact {
  label: string;
  value: string;
  detail: string;
}

export interface CountryData {
  id: CountryId;
  name: string;
  nativeTitle: string;
  coordinates: string;
  tagline: string;
  heroSubtitle: string;
  heroImage: string;
  heroAlt: string;
  badges: {
    capital: string;
    language: string;
    bestTime: string;
  };
  placesIntro: string;
  places: IconicPlace[];
  foodIntro: string;
  dish: CulinaryDish;
  culture: {
    title: string;
    image: string;
    imageAlt: string;
    imageObjectPosition?: 'top' | 'center';
    leadParagraph: string;
    festivalsTitle: string;
    festivalsBody: string;
    attireTitle: string;
    attireBody: string;
    customsTitle: string;
    customsBody: string;
    figureCaption: string;
  };
  etiquette: {
    currency: EtiquetteFact;
    greeting: EtiquetteFact;
    tip: EtiquetteFact;
  };
}

export const HOME_BACKDROP_IMAGE = '/assets/aistudio/00_home_hero_899fb70c.png';

export const COUNTRIES: CountryData[] = [
  {
    id: 'switzerland',
    name: 'Switzerland',
    nativeTitle: 'Schweiz · Suisse · Svizzera',
    coordinates: '46.0207° N · Central Europe',
    tagline: 'Crystalline glaciers and hushed alpine permanence.',
    heroSubtitle:
      'High-altitude sanctuaries, timbered silence, and horological precision across the Alpine crest.',
    heroImage: '/assets/aistudio/01_swiss_place_zermatt_evening_8a5fe383.png',
    heroAlt:
      'Zermatt village illuminated with warm chalet lights at twilight beneath the snow-covered Matterhorn in Switzerland',
    badges: {
      capital: 'Bern',
      language: 'German, French, Italian, Romansh',
      bestTime: 'June – September & Dec – March',
    },
    placesIntro:
      'Two luminous views of Zermatt and the Matterhorn—from deep cobalt alpine twilight to crisp winter daylight.',
    places: [
      {
        id: 'zermatt-evening',
        name: 'Zermatt & Matterhorn at Twilight',
        region: 'Valais Alps',
        image: '/assets/aistudio/01_swiss_place_zermatt_evening_8a5fe383.png',
        imageAlt:
          'Zermatt timber chalets glowing warmly at dusk below the illuminated Matterhorn peak',
        caption:
          'Car-free timber chalets glowing amber at blue hour beneath the solitary 4,478-meter silhouette of the Matterhorn.',
        extendedNote:
          'As cobalt twilight settles over the Mattertal valley, hundreds of wooden chalets light up across the snowline while the Matterhorn’s jagged east ridge catches the final gleam of alpine dusk. Only quiet electric shuttles and horse-drawn carriages traverse the village lanes below.',
        elevationOrEra: '4,478 m Summit',
        bestHour: 'Blue Hour · 17:45',
      },
      {
        id: 'zermatt-day',
        name: 'Zermatt Sunlit Alpine Basin',
        region: 'Valais Alps',
        image: '/assets/aistudio/04_swiss_place_zermatt_day_51e5cf74.png',
        imageAlt:
          'Snow-draped Zermatt chalets under clear blue sky with the Matterhorn rising sharply behind',
        caption:
          'Crisp winter sunlight across snow-laden gabled roofs, spruce slopes, and the unmistakable pyramidal horn.',
        extendedNote:
          'By morning, crystalline mountain air reveals every striated granite ridge of the Matterhorn against deep azure skies. Surrounding high-altitude trails climb past larch forests toward Gornergrat, offering uninterrupted vistas over twenty-nine four-thousand-meter peaks.',
        elevationOrEra: '1,620 m Village',
        bestHour: 'Morning Sun · 09:30',
      },
    ],
    foodIntro:
      'Convivial alpine comfort crafted from aged mountain cheeses, hearth warmth, and crisp orchard accompaniments.',
    dish: {
      id: 'fondue',
      name: 'Swiss Alpine Cheese Fondue',
      image: '/assets/aistudio/02_swiss_food_fondue_8f740d62.png',
      imageAlt:
        'Black stoneware Swiss fondue pot over flame with melted cheese stretching onto skewered bread, served with potatoes, apples, and vegetables',
      flavorTags: ['Aged Gruyère', 'Vacherin Fribourgeois', 'Dry White Wine'],
      ingredients: ['Alpine Gruyère', 'Crusty Sourdough Cubes', 'Heirloom Baby Potatoes', 'Crisp Red Apple', 'Garden Crudités'],
      description:
        'A velvety blend of aged Gruyère and creamy Vacherin gently simmered with white wine and garlic in a traditional stoneware caquelon, lifted warm onto long-stemmed forks.',
      servingRitual:
        'Kept simmering over a tabletop spirit burner and shared communally—paired with boiled baby potatoes, sliced red apples, radishes, carrots, and crisp white wine.',
      originNote: 'Fribourg & Valais Cantons',
    },
    culture: {
      title: 'Alphorn Resonance & Canton Heritage',
      image: '/assets/aistudio/03_swiss_culture_alphorn_1854925d.png',
      imageAlt:
        'Swiss musicians in traditional embroidered Tracht attire playing long wooden alphorns beside Swiss flags and brass cowbells',
      imageObjectPosition: 'center',
      leadParagraph:
        'Swiss alpine heritage lives in wood, brass, and communal song. Inside timber-paneled halls draped with red-and-white cross banners and heavy forged cowbells, ensembles gather to sound the long spruce alphorn—an instrument once used by herdsmen to call across distant mountain pastures.',
      festivalsTitle: 'Festivals & Musical Gatherings',
      festivalsBody:
        'Seasonal canton gatherings celebrate alpine craftsmanship with polyphonic yodeling, stringed folk ensembles, and ceremonial alphorn trios performed during autumn cattle descents and winter harvest feasts.',
      attireTitle: 'Traditional Attire (Tracht)',
      attireBody:
        'Musicians and hosts wear heirloom Tracht garments: embroidered velvet waistcoats with silver filigree buttons, pleated wool skirts, crisp white puff-sleeved blouses, and woven silk aprons.',
      customsTitle: 'Everyday Customs',
      customsBody:
        'Respect for shared acoustic calm, meticulous stewardship of mountain trails, and unhurried Sunday hospitality remain deeply woven into Swiss village rhythm.',
      figureCaption:
        'Fig. 1 — Traditional alphorn players in regional Tracht performing beneath canton banners and hammered alpine bells.',
    },
    etiquette: {
      currency: {
        label: 'Currency',
        value: 'Swiss Franc (CHF)',
        detail: 'Contactless cards work citywide; carry modest francs for high-altitude mountain refuges.',
      },
      greeting: {
        label: 'Local Greeting',
        value: 'Grüezi · Bonjour · Ciao',
        detail: 'Match the canton’s language with a polite greeting upon entering bakeries or rail compartments.',
      },
      tip: {
        label: 'Cultural Tip',
        value: 'Quiet Alpine Reverence',
        detail: 'Keep voices soft aboard panoramic trains and respect Sunday stillness in mountain villages.',
      },
    },
  },
  {
    id: 'japan',
    name: 'Japan',
    nativeTitle: '日本 · Nihon',
    coordinates: '35.0116° N · East Asia',
    tagline: 'Sakura horizons, quiet tea rooms, and glowing twilight avenues.',
    heroSubtitle:
      'Ancient vermilion pagodas beneath snow-crowned Fuji, precision culinary craft, and tranquil tatami ritual.',
    heroImage: '/assets/aistudio/14_japan_place_fuji_pagoda_688a15ff.png',
    heroAlt:
      'Five-tiered vermilion Chureito Pagoda framed by pink cherry blossoms overlooking snow-capped Mount Fuji at dusk',
    badges: {
      capital: 'Tokyo',
      language: 'Japanese',
      bestTime: 'March – May & Oct – November',
    },
    placesIntro:
      'From spring sakura framing Mount Fuji to Tokyo Skytree rising above illuminated evening boulevards.',
    places: [
      {
        id: 'chureito-fuji',
        name: 'Chureito Pagoda & Mount Fuji',
        region: 'Fujiyoshida, Yamanashi',
        image: '/assets/aistudio/14_japan_place_fuji_pagoda_688a15ff.png',
        imageAlt:
          'Chureito Pagoda surrounded by blooming sakura cherry blossoms with Mount Fuji rising across the valley',
        caption:
          'Five-storied vermilion pagoda eaves framed by clouds of spring cherry blossoms facing snow-capped Mount Fuji.',
        extendedNote:
          'Perched halfway up Arakurayama Sengen Park, Chureito Pagoda offers one of Japan’s most celebrated vistas. At sunrise and twilight, soft amber horizons highlight Fuji’s symmetrical volcanic cone above the valley rooftops of Fujiyoshida.',
        elevationOrEra: '3,776 m Peak',
        bestHour: 'Sunrise & Dusk · 05:50',
      },
      {
        id: 'tokyo-skytree',
        name: 'Tokyo Skytree & Sumida Horizon',
        region: 'Sumida Ward, Tokyo',
        image: '/assets/aistudio/17_japan_place_skytree_a1a9c222.png',
        imageAlt:
          'Tokyo Skytree soaring above illuminated city highways and Tokyo neighborhoods at golden twilight',
        caption:
          'A 634-meter neo-futurist tower rising above golden-lit expressways and low-rise Tokyo neighborhoods at dusk.',
        extendedNote:
          'Drawing structural inspiration from traditional five-tiered pagoda central pillars, Tokyo Skytree anchors eastern Tokyo’s skyline—connecting historic Asakusa temple quarters with sweeping twilight views across the Kanto Plain.',
        elevationOrEra: '634 m Tower',
        bestHour: 'Evening Glow · 18:15',
      },
    ],
    foodIntro:
      'Precision knife work, vibrant oceanic freshness, and balanced umami textures plated with architectural restraint.',
    dish: {
      id: 'sushi',
      name: 'Artisanal Maguro & Avocado Maki',
      image: '/assets/aistudio/16_japan_food_sushi_72fd5e43.png',
      imageAlt:
        'Slate platter of precision-cut tuna sushi rolls topped with smashed avocado, sliced chili, and crisp tempura accompanied by soy dipping bowls',
      flavorTags: ['Ruby Bluefin Tuna', 'Creamy Avocado', 'Crisp Tempura'],
      ingredients: ['Sashimi-Grade Tuna', 'Seasoned Sushi Rice', 'Toasted Nori', 'Whipped Avocado', 'Crisp Serrano & Soy Dip'],
      description:
        'Thick-cut ruby tuna wrapped in delicately seasoned vinegar rice and crisp nori, crowned with velvety avocado, bright chili rings, and golden tempura crunch.',
      servingRitual:
        'Presented on matte slate alongside black ceramic dipping dishes of aged shoyu and eaten cleanly with tapered lacquered chopsticks.',
      originNote: 'Edomae & Modern Tokyo',
    },
    culture: {
      title: 'Chanoyu — The Way of Tea',
      image: '/assets/aistudio/15_japan_culture_tea_ceremony_f96264bc.png',
      imageAlt:
        'Traditional Japanese tea ceremony inside a tatami room with round shoji window and hosts dressed in pastel silk kimono',
      imageObjectPosition: 'center',
      leadParagraph:
        'Inside a quiet tatami-mat pavilion illuminated by daylight diffusing through a circular shoji moon window, the Japanese tea ceremony distills hospitality into pure mindfulness. Every movement—folding the silk fukusa cloth, ladling steaming water, and turning the ceramic bowl—honors fleeting presence.',
      festivalsTitle: 'Seasonal Tea Gatherings',
      festivalsBody:
        'From spring cherry-blossom outdoor nodate tea services to autumn evening moon-viewing gatherings, ceremonial tea marks the turning of Japan’s micro-seasons.',
      attireTitle: 'Traditional Attire (Kimono)',
      attireBody:
        'Practitioners wear serene silk kimono in soft celadon, ivory, and pale lemon tones fastened with woven brocade obi sashes, chosen to complement the season’s flowers and scroll calligraphy.',
      customsTitle: 'Everyday Customs',
      customsBody:
        'Guests kneel gracefully on woven tatami, admire the handmade raku tea bowl before sipping, and bow quietly to express gratitude for the host’s care.',
      figureCaption:
        'Fig. 2 — Morning chanoyu tea ceremony framed by round shoji latticework and pastel silk kimono.',
    },
    etiquette: {
      currency: {
        label: 'Currency',
        value: 'Japanese Yen (JPY)',
        detail: 'IC transit cards work smoothly in cities; keep crisp notes for shrines and rural ryokan.',
      },
      greeting: {
        label: 'Local Greeting',
        value: 'Konnichiwa · Sumimasen',
        detail: 'Offer a gentle, unhurried bow in place of handshakes to convey warmth and mutual respect.',
      },
      tip: {
        label: 'Cultural Tip',
        value: 'Threshold & Silence',
        detail: 'Remove shoes at traditional genkan thresholds, keep trains quiet, and rest chopsticks flat.',
      },
    },
  },
  {
    id: 'india',
    name: 'India',
    nativeTitle: 'भारत · Bhārat',
    coordinates: '26.9124° N · South Asia',
    tagline: 'Ivory marble symmetry, misty tea slopes, and festival light.',
    heroSubtitle:
      'Monumental Mughal marble reflected at sunrise, emerald Western Ghats tea estates, and warm celebratory hospitality.',
    heroImage: '/assets/aistudio/13_india_place_taj_mahal_ce6e97f9.png',
    heroAlt:
      'The ivory-white marble Taj Mahal and its four minarets reflected symmetrically across cypress-lined gardens at dawn',
    badges: {
      capital: 'New Delhi',
      language: 'Hindi, English & 21 Regional',
      bestTime: 'October – March',
    },
    placesIntro:
      'Two iconic contrasts of India—Agra’s luminous dawn marble monument and Kerala’s emerald highland tea plantations.',
    places: [
      {
        id: 'taj-mahal',
        name: 'The Taj Mahal at Dawn',
        region: 'Agra, Uttar Pradesh',
        image: '/assets/aistudio/13_india_place_taj_mahal_ce6e97f9.png',
        imageAlt:
          'Taj Mahal ivory marble dome and minarets mirrored in the central Charbagh reflecting canal at sunrise',
        caption:
          'Ivory Makrana marble inlaid with semi-precious pietra dura florals, mirrored across symmetrical cypress gardens.',
        extendedNote:
          'Completed in 1648 on the southern bank of the Yamuna River, the Taj Mahal shifts softly from pearlescent rose at first light to radiant ivory by mid-morning. Four detached minarets lean subtly outward to frame the central onion dome in timeless mathematical balance.',
        elevationOrEra: '1648 UNESCO Monument',
        bestHour: 'Sunrise Gate · 06:00',
      },
      {
        id: 'munnar-tea',
        name: 'Munnar Tea Gardens & Lagoons',
        region: 'Western Ghats, Kerala',
        image: '/assets/aistudio/10_india_place_tea_gardens_10909639.png',
        imageAlt:
          'Lush emerald terraced tea slopes in Munnar overlooking calm mountain reservoirs and misty blue peaks',
        caption:
          'Velvet emerald tea estates undulating across 1,600-meter ridges above serene reservoirs and blue highland mist.',
        extendedNote:
          'High in Kerala’s Kannan Devan hills, manicured tea bushes blanket steep ridges swept by cool monsoon clouds. Winding estate paths descend toward mirror-still lakes where morning fog lifts off fragrant cardamom and wild eucalyptus groves.',
        elevationOrEra: '1,600 m Highlands',
        bestHour: 'Morning Mist · 07:30',
      },
    ],
    foodIntro:
      'Abundant brass-platter hospitality weaving slow-simmered lentils, cooling yogurt dishes, and warm roasted spices.',
    dish: {
      id: 'thali',
      name: 'Royal Indian Brass Thali',
      image: '/assets/aistudio/11_india_food_thali_ef5a5a02.png',
      imageAlt:
        'Overhead view of a gleaming brass Indian thali platter filled with katori bowls of curries, dal, flatbreads, chutneys, sweets, and lassi',
      flavorTags: ['Saffron & Cardamom', 'Roasted Spices', 'Six-Taste Balance'],
      ingredients: ['Spiced Lentil Dal', 'Seasonal Vegetable Curries', 'Charred Phulka Rotis', 'Mint & Tamarind Chutneys', 'Saffron Halwa & Chaas'],
      description:
        'An orchestrated feast served in gleaming kansa brass bowls—uniting creamy yellow dal, leafy greens, aromatic vegetable curries, cooling cucumber raita, handmade flatbreads, and saffron-pistachio sweets.',
      servingRitual:
        'Designed around Ayurvedic harmony of sweet, salty, sour, pungent, bitter, and astringent flavors, accompanied by spiced buttermilk and rose-petal sherbet.',
      originNote: 'Pan-Regional Royal Kitchens',
    },
    culture: {
      title: 'Diwali Diyas & Living Rangoli Craft',
      image: '/assets/aistudio/12_india_culture_diya_rangoli_374e3f39.png',
      imageAlt:
        'Friends gathered in celebratory Indian attire lighting rows of glowing earthen diyas around an intricate floral rangoli design',
      imageObjectPosition: 'center',
      leadParagraph:
        'As dusk deepens across Indian courtyards during Diwali, communities gather shoulder to shoulder to compose intricate rangoli mandalas from crushed petals, green leaves, and natural pigments—lighting dozens of clay oil diyas to symbolize inner clarity triumphing over darkness.',
      festivalsTitle: 'Festivals of Light & Harvest',
      festivalsBody:
        'Diwali transforms neighborhoods into warm constellations of earthen lamps, jasmine garlands, and evening prayers, while regional harvest festivals honor monsoon abundance with communal art.',
      attireTitle: 'Traditional Attire',
      attireBody:
        'Celebrants drape woven cotton and silk sarees, embroidered kurtas, and hand-printed dupattas in warm crimson, ivory, saffron, and indigo hues.',
      customsTitle: 'Everyday Customs',
      customsBody:
        'Guided by Atithi Devo Bhava—honoring the guest as sacred—gatherings begin by sharing sweets, lighting lamps at the threshold, and welcoming neighbors with open courtyards.',
      figureCaption:
        'Fig. 3 — Evening rangoli illumination with hand-pressed terracotta diyas and traditional festive attire.',
    },
    etiquette: {
      currency: {
        label: 'Currency',
        value: 'Indian Rupee (INR)',
        detail: 'Cards are widely welcomed in hotels and boutiques; carry smaller bills for markets and artisans.',
      },
      greeting: {
        label: 'Local Greeting',
        value: 'Namaste',
        detail: 'Bring palms gently together at heart level with a warm nod to greet elders and hosts.',
      },
      tip: {
        label: 'Cultural Tip',
        value: 'Sacred Thresholds',
        detail: 'Remove footwear before entering temples or family homes, and use your right hand when sharing items.',
      },
    },
  },
  {
    id: 'south-korea',
    name: 'South Korea',
    nativeTitle: '대한민국 · Hanguk',
    coordinates: '37.5665° N · East Asia',
    tagline: 'Royal palace reflections, blossom coasts, and pastel silk.',
    heroSubtitle:
      'Joseon dynasty pond pavilions framed by mountain granite, crimson autumn maples, and vibrant coastal harbors.',
    heroImage: '/assets/aistudio/05_korea_place_palace_sunset_cab13355.png',
    heroAlt:
      'Hyangwonjeong Pavilion at Gyeongbokgung Palace reflecting across tranquil pond waters under lavender-gold sunset clouds',
    badges: {
      capital: 'Seoul',
      language: 'Korean',
      bestTime: 'April – June & Sept – November',
    },
    placesIntro:
      'Three unforgettable Korean horizons—from Gyeongbokgung’s sunset and autumn colors to Busan’s blossom-covered harbor.',
    places: [
      {
        id: 'hyangwonjeong-sunset',
        name: 'Hyangwonjeong Pavilion at Sunset',
        region: 'Gyeongbokgung, Seoul',
        image: '/assets/aistudio/05_korea_place_palace_sunset_cab13355.png',
        imageAlt:
          'Hexagonal Hyangwonjeong Pavilion on a pond island connected by wooden bridge against purple-gold twilight sky',
        caption:
          'A two-story hexagonal royal pavilion resting on a lotus islet, mirrored across tranquil waters beneath pastel sunset clouds.',
        extendedNote:
          'Built in 1873 during King Gojong’s reign, Hyangwonjeong means "Pavilion of Far-Reaching Fragrance." Linked to the palace grounds by the wooden Chwihyanggyo bridge, its curved eaves frame Mount Bugaksan in serene geomantic balance.',
        elevationOrEra: '1873 Joseon Pavilion',
        bestHour: 'Sunset Reflection · 17:50',
      },
      {
        id: 'gyeongbokgung-autumn',
        name: 'Gyeongbokgung in Autumn Foliage',
        region: 'Northern Seoul',
        image: '/assets/aistudio/08_korea_place_palace_autumn_305822eb.png',
        imageAlt:
          'Hyangwonjeong Pavilion and red-and-green wooden bridge framed by vibrant red and gold autumn maple trees beneath Mount Bugaksan',
        caption:
          'Fiery red and amber maples surrounding the painted Dancheong timber bridge against crisp cobalt mountain skies.',
        extendedNote:
          'Each November, fallen ginkgo and maple leaves drift across Hyangwonji pond, echoing the five traditional directional pigments—jade, vermilion, ochre, white, and indigo—hand-painted along the palace beams.',
        elevationOrEra: 'Autumn Season · Nov',
        bestHour: 'Crisp Afternoon · 15:20',
      },
      {
        id: 'busan-blossoms',
        name: 'Busan Cherry Blossom Harbor',
        region: 'Busan · Southern Coast',
        image: '/assets/aistudio/09_korea_place_busan_ed6a966e.png',
        imageAlt:
          'Busan hillsides blanketed in pink spring cherry blossoms overlooking coastal city skyline and harbor suspension bridge',
        caption:
          'Hillside ridges bursting with pink spring sakura overlooking Busan’s maritime bridge, port towers, and coastal peaks.',
        extendedNote:
          'Korea’s vibrant southern port city erupts into bloom every April, weaving ribbons of cherry blossoms along winding mountain roads directly above the shimmering Korea Strait and Gwangan-style harbor spans.',
        elevationOrEra: 'Spring Harbor · April',
        bestHour: 'Morning Clarity · 10:15',
      },
    ],
    foodIntro:
      'Harmonious five-color nourishment balancing sizzling rice, crisp mountain greens, fermented spice, and sesame warmth.',
    dish: {
      id: 'bibimbap',
      name: 'Classic Korean Bibimbap',
      image: '/assets/aistudio/07_korea_food_bibimbap_2bb10577.png',
      imageAlt:
        'Overhead ceramic bowl of Korean bibimbap with steamed rice, seasoned beef, spinach, bean sprouts, carrots, kimchi, and a sunny-side egg beside wooden chopsticks',
      flavorTags: ['Toasted Sesame', 'Aged Kimchi', 'Savory Bulgogi'],
      ingredients: ['Steamed Short-Grain Rice', 'Marinated Bulgogi Beef', 'Seasoned Spinach & Sprouts', 'Pickled Kimchi', 'Sunny-Side Egg & Sesame'],
      description:
        'Warm rice crowned in radiating bands of savory soy-glazed beef, blanched spinach, crunchy bean sprouts, sweet carrots, tangy fermented kimchi, and a golden-yolked egg dusted with black sesame.',
      servingRitual:
        'Tossed together right at the table with toasted sesame oil and fermented chili paste so every spoonful unites crisp, tender, warm, and bright flavors.',
      originNote: 'Jeonju & Seoul Tables',
    },
    culture: {
      title: 'Grace of Silk Hanbok & Spring Blossoms',
      image: '/assets/aistudio/06_korea_culture_hanbok_217a4750.png',
      imageAlt:
        'Young woman wearing a pastel pink jeogori jacket and flowing sky-blue hanbok chima skirt beside blooming cherry blossom branches',
      imageObjectPosition: 'top',
      leadParagraph:
        'Korean sartorial tradition celebrates gentle curves, luminous translucent silk, and natural color harmony. Standing beside spring cherry blossoms, the classic Hanbok flows effortlessly from a cropped pastel jeogori jacket into a sweeping sky-blue chima skirt tied with delicate ribbons.',
      festivalsTitle: 'Festivals & Seasonal Walks',
      festivalsBody:
        'During spring cherry blossom season, Chuseok autumn moon gatherings, and royal palace night openings, families stroll historic courtyards dressed in contemporary and heirloom Hanbok.',
      attireTitle: 'Traditional Attire (Hanbok)',
      attireBody:
        'Tailored with clean geometric lapels (git), flowing goreum ribbons, floral shoulder embroidery, and ornamental jokduri or floral hairpins honoring centuries of Joseon elegance.',
      customsTitle: 'Everyday Customs',
      customsBody:
        'Respect is expressed through calm two-handed exchanges when pouring tea or offering gifts, alongside communal appreciation for seasonal nature walks.',
      figureCaption:
        'Fig. 4 — Embroidered blossom-pink jeogori and sky-blue silk chima Hanbok beside spring sakura.',
    },
    etiquette: {
      currency: {
        label: 'Currency',
        value: 'South Korean Won (KRW)',
        detail: 'Cards work effortlessly everywhere; load a T-money card for Seoul subways and Busan buses.',
      },
      greeting: {
        label: 'Local Greeting',
        value: 'Annyeonghaseyo',
        detail: 'Offer a polite bow alongside a two-handed gesture when handing over cards, cups, or gifts.',
      },
      tip: {
        label: 'Cultural Tip',
        value: 'Table Reverence',
        detail: 'Wait for elders to lift their spoon first, and pour drinks for companions before refilling your own.',
      },
    },
  },
];

export const COUNTRY_MAP: Record<CountryId, CountryData> = COUNTRIES.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<CountryId, CountryData>
);
