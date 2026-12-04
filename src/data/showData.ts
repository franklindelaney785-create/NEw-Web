export interface GuestPro {
  id: string;
  name: string;
  tagline: string;
  image: string;
  imageAlt: string;
  objectPosition?: string;
  waterLocation: string;
  episodeTitle: string;
  highlightTip: string;
  funnyMoment: string;
  videoClipUrl?: string;
}

export interface ServiceOffering {
  id: 'emcee' | 'seminars' | 'speaking';
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  highlights: string[];
}

export type EpisodeCategory = 'All' | 'Bass Boat' | 'Legends' | 'Shoreline & Coastal';

export interface EpisodeItem {
  id: string;
  title: string;
  proName: string;
  seasonInfo: string;
  duration: string;
  category: Exclude<EpisodeCategory, 'All'>;
  thumbnail: string;
  thumbnailAlt: string;
  summary: string;
  water: string;
  videoUrl?: string;
  youtubeUrl: string;
  featuredTips: string[];
}

export type ArticleTopic = 'All' | 'Pro Insights' | 'Techniques' | 'Women in Bass';

export interface ArticleItem {
  id: string;
  title: string;
  topic: Exclude<ArticleTopic, 'All'>;
  readTime: string;
  publishedDate: string;
  image: string;
  imageAlt: string;
  objectPosition?: string;
  preview: string;
  paragraphs: string[];
  takeaways: string[];
}

export interface SocialPost {
  id: string;
  platform: 'Instagram' | 'TikTok' | 'YouTube';
  handle: string;
  caption: string;
  mediaUrl: string;
  isVideo?: boolean;
  posterUrl?: string;
  alt: string;
  objectPosition?: string;
}

export const SHOW_ASSETS = {
  logo: '/assets/aistudio/WhatsApp_Image_2026-12-04_at_3.46.59_PM_eaf333c2.jpeg',
  heroVideo: '/assets/aistudio/video-120471e4-4a8a-49fe-9e4a-b0866cf3fd0b-1796335823_cb213b3d.mp4',
  aboutVideo: '/assets/aistudio/video-071a8f95-1d13-48b8-ae81-3618cc4f58b8-1796335921_88b80260.mp4',
  photoShawGrigsby: '/assets/aistudio/image-2155734841969224_386611f5.jpg',
  photoJasonChristie: '/assets/aistudio/image-1173543451743107_685d4874.jpg',
  photoBoatCatch: '/assets/aistudio/image-1450492716856330_7d1a1fff.jpg',
  photoMattHerren: '/assets/aistudio/image-1152728927359952_ddb4c590.jpg',
  scenicHeroColdWater: 'https://cdn.looptackle.com/uploads/2026/12/03121253/A56I7019-2-scaled.jpg',
  scenicRiverAction: 'https://cdn.looptackle.com/uploads/2026/10/20135110/of5_web-scaled.jpg',
  scenicAnglerShore: 'https://cdn.looptackle.com/uploads/2026/09/30152227/DSC08402-scaled.jpg',
  scenicBassBoat: 'https://cdn.looptackle.com/uploads/2026/08/27154230/of_sb4.jpg',
  scenicSunsetBoat: 'https://cdn.looptackle.com/uploads/2026/12/02120006/DSC6904-1-scaled.jpg',
  scenicWaterBackdrop: 'https://cdn.looptackle.com/uploads/2026/09/11122257/1E9A8932-scaled.jpg',
  scenicTackleCloseUp: 'https://cdn.looptackle.com/uploads/2026/09/02120538/DSC03352-scaled.jpg',
  scenicWomenAngler: 'https://cdn.looptackle.com/uploads/2026/10/23120942/Loop_Tackle_Trak_Fish_Patagonia_047-scaled.jpg',
  scenicStripedBass: 'https://cdn.looptackle.com/uploads/2026/11/17141629/EP13_-FULL-EPISODE-_-ONLINE.00_00_28_01.Still005-scaled.jpg',
  scenicWildTrout: 'https://cdn.looptackle.com/uploads/2026/09/29155137/loop-19-scaled.jpg',
  scenicCast: 'https://cdn.looptackle.com/uploads/2026/09/08121152/Northern_Rockies-111-1-scaled.jpg',
  unsplashBassBoatLake: 'https://images.unsplash.com/photo-1551942296-97384c850440?auto=format&fit=crop&w=1600&q=85',
  unsplashStageSpeaker: 'https://images.unsplash.com/photo-1762968274962-20c12e6e8ecd?auto=format&fit=crop&w=1400&q=85',
  unsplashBlueLakeBoat: 'https://plus.unsplash.com/premium_photo-1714839369008-592b3a50e230?auto=format&fit=crop&w=1400&q=85',
  unsplashLakeFishingBoat: 'https://plus.unsplash.com/premium_photo-1661762422433-b18f87b64341?auto=format&fit=crop&w=1400&q=85',
} as const;

export const SOCIAL_LINKS = {
  youtube: 'https://www.youtube.com/@mistywisemanfishing',
  instagram: 'https://www.instagram.com/mistywisemanfishing/',
  tiktok: 'https://www.tiktok.com/@mistywisemanfishing',
} as const;

export const GUEST_PROS: GuestPro[] = [
  {
    id: 'shaw-grigsby',
    name: 'Shaw Grigsby',
    tagline: 'A true bass fishing legend and one of the most memorable days on the show',
    image: SHOW_ASSETS.photoShawGrigsby,
    imageAlt: 'Misty Wiseman and Shaw Grigsby holding a giant largemouth bass on a Triton bass boat',
    objectPosition: 'object-top',
    waterLocation: 'Central Florida Lakes',
    episodeTitle: 'Sight Fishing Giants & Non-Stop Banter with Shaw Grigsby',
    highlightTip: 'Keep your bait just above the bed and watch the fish’s pectoral fins before setting the hook.',
    funnyMoment: 'Misty debating who gets bragging rights when a double-digit Florida bass hits the deck.',
    videoClipUrl: SHOW_ASSETS.aboutVideo,
  },
  {
    id: 'jason-christie',
    name: 'Jason Christie',
    tagline: 'Known as one of the most feared men in fishing, and one of the nicest',
    image: SHOW_ASSETS.photoJasonChristie,
    imageAlt: 'Misty Wiseman standing alongside Bassmaster Classic Champion Jason Christie beside his Skeeter FXR20',
    objectPosition: 'object-top',
    waterLocation: 'Grand Lake, Oklahoma',
    episodeTitle: 'Dock Skipping & Deadpan Humor with Jason Christie',
    highlightTip: 'Match spinnerbait blade flash to water clarity and skip tight behind shaded boat slips.',
    funnyMoment: 'Trying to convince a Bassmaster Classic champ to adopt an official boat nickname.',
    videoClipUrl: SHOW_ASSETS.heroVideo,
  },
  {
    id: 'zack-birge',
    name: 'Zack Birge',
    tagline: 'Tournament pro who knows how to put fish in the boat',
    image: SHOW_ASSETS.photoBoatCatch,
    imageAlt: 'Misty Wiseman pointing at a largemouth bass held up on the boat deck with a tournament pro',
    objectPosition: 'object-top',
    waterLocation: 'Lake Eufaula, Oklahoma',
    episodeTitle: 'Power Fishing Shallow Cover with Zack Birge',
    highlightTip: 'Pay attention to subtle current seams around laydowns where bass ambush shad.',
    funnyMoment: 'Misty insisting on a secret handshake before every single fish catch.',
    videoClipUrl: SHOW_ASSETS.heroVideo,
  },
  {
    id: 'stephanie-hp',
    name: 'Stephanie HP',
    tagline: 'Veteran, Oklahoma bass angler, and proof that women can do the dang thing',
    image: SHOW_ASSETS.scenicAnglerShore,
    imageAlt: 'Stephanie HP fishing along clear wooded water',
    objectPosition: 'object-center',
    waterLocation: 'Eastern Oklahoma',
    episodeTitle: 'Grit, Grass Lines & Laughs with Stephanie HP',
    highlightTip: 'Slow down a Texas-rigged craw along isolated stump rows during midday sun.',
    funnyMoment: 'Two Oklahoma anglers trading tournament war stories until both forget to watch their lines.',
    videoClipUrl: SHOW_ASSETS.aboutVideo,
  },
  {
    id: 'cathy-sanders',
    name: 'Cathy Sanders',
    tagline: 'Trading the bass boat for the Florida shoreline',
    image: SHOW_ASSETS.scenicBassBoat,
    imageAlt: 'Coastal shoreline fishing trip with Cathy Sanders in Florida',
    objectPosition: 'object-center',
    waterLocation: 'Florida Gulf Coast',
    episodeTitle: 'From Bass Deck to Florida Shoreline with Cathy Sanders',
    highlightTip: 'Read tide movement along mangrove edges and downsize leader weight in clear flats.',
    funnyMoment: 'Misty trying to figure out why saltwater fish pull twice as hard before breakfast.',
    videoClipUrl: SHOW_ASSETS.heroVideo,
  },
];

export const SERVICE_OFFERINGS: ServiceOffering[] = [
  {
    id: 'emcee',
    title: 'Emcee',
    description:
      'Tournament weigh-ins, banquets, award nights, and fishing events. Misty keeps the stage moving, the crowd engaged, and the energy high from start to finish.',
    image: SHOW_ASSETS.photoJasonChristie,
    imageAlt: 'Misty Wiseman energizing anglers beside a tournament bass boat rig',
    highlights: [
      'Tournament weigh-ins & stage hosting',
      'Award banquets & sponsor nights',
      'Crowd engagement & live interviews',
    ],
  },
  {
    id: 'seminars',
    title: 'Fishing Seminars',
    description:
      'Practical, easy-to-follow seminars packed with real tips from years on the water and time spent with the pros. Great for fishing shows, expos, clubs, and youth programs.',
    image: SHOW_ASSETS.unsplashBassBoatLake,
    imageAlt: 'Anglers learning techniques together from a fishing boat on open water',
    highlights: [
      'Boat shows & outdoor expos',
      'Bass clubs & collegiate programs',
      'Youth clinics & beginner workshops',
    ],
  },
  {
    id: 'speaking',
    title: 'Public Speaking',
    description:
      'Funny, honest, and full of heart. Misty shares her story, her lessons from the water, and why keeping things fun matters, both in fishing and in life.',
    image: SHOW_ASSETS.scenicStripedBass,
    imageAlt: 'Misty Wiseman storytelling from years on the water and tournament trail',
    highlights: [
      'Keynotes & outdoor industry summits',
      'Women in outdoors & leadership talks',
      'Corporate retreats & conservation galas',
    ],
  },
];

export const EPISODES: EpisodeItem[] = [
  {
    id: 'ep-shaw-grigsby',
    title: 'Shaw Grigsby: Trophy Bass & Boat Deck Comedy',
    proName: 'Shaw Grigsby',
    seasonInfo: 'Season 3 · Episode 12',
    duration: '24:18',
    category: 'Legends',
    thumbnail: SHOW_ASSETS.photoShawGrigsby,
    thumbnailAlt: 'Misty Wiseman and Shaw Grigsby holding a giant trophy largemouth bass',
    summary:
      'Misty hops into the Triton boat with Hall of Fame legend Shaw Grigsby for a clinic on reading shallow cover—and an unforgettable giant bass that steals the show.',
    water: 'Central Florida',
    videoUrl: SHOW_ASSETS.aboutVideo,
    youtubeUrl: SOCIAL_LINKS.youtube,
    featuredTips: [
      'Approach shallow spawning flats quietly with minimal trolling motor thrust.',
      'Use natural-hue soft plastics when visibility stretches past four feet.',
      'Keep the net ready—especially when Misty is calling the play-by-play.',
    ],
  },
  {
    id: 'ep-keith-poche',
    title: 'Keith Poche & Zack Birge: Backwater Tactics & Tricks',
    proName: 'Keith Poche & Zack Birge',
    seasonInfo: 'Season 3 · Episode 11',
    duration: '21:45',
    category: 'Bass Boat',
    thumbnail: SHOW_ASSETS.photoBoatCatch,
    thumbnailAlt: 'Misty Wiseman pointing at a bass on the boat deck with pro angler',
    summary:
      'From trying to invent a secret boat handshake to stumbling over the word "tricks," Misty pulls genuine shallow-water wisdom out of two relentless tournament pros.',
    water: 'Arkansas & Oklahoma Backwaters',
    videoUrl: SHOW_ASSETS.heroVideo,
    youtubeUrl: SOCIAL_LINKS.youtube,
    featuredTips: [
      'Target isolated wood in skinnier backwaters where pressure drops.',
      'Short, accurate pitches beat long blind casts around heavy timber.',
    ],
  },
  {
    id: 'ep-jason-christie',
    title: 'Jason Christie & Matt Herren: Tournament Mentality',
    proName: 'Jason Christie & Matt Herren',
    seasonInfo: 'Season 3 · Episode 10',
    duration: '26:04',
    category: 'Legends',
    thumbnail: SHOW_ASSETS.photoJasonChristie,
    thumbnailAlt: 'Misty Wiseman and Jason Christie smiling beside his Skeeter FXR20',
    summary:
      'Why do the toughest competitors on tour become big teddy bears the second the weigh-in clock stops? Misty goes dock-to-dock with Jason Christie and Matt Herren.',
    water: 'Grand Lake O’ the Cherokees',
    videoUrl: SHOW_ASSETS.aboutVideo,
    youtubeUrl: SOCIAL_LINKS.youtube,
    featuredTips: [
      'Adjust retrieve speed after every ten casts until bass commit.',
      'Focus on high-percentage shade lines during bright bluebird skies.',
    ],
  },
  {
    id: 'ep-cathy-sanders',
    title: 'Cathy Sanders: Trading the Bass Boat for Florida Shoreline',
    proName: 'Cathy Sanders',
    seasonInfo: 'Season 3 · Episode 09',
    duration: '19:52',
    category: 'Shoreline & Coastal',
    thumbnail: SHOW_ASSETS.scenicBassBoat,
    thumbnailAlt: 'Cathy Sanders and shoreline fishing adventure in Florida',
    summary:
      'No 250-horsepower outboard required—just shoreline casts, salty breeze, and non-stop jokes along Florida’s coastline.',
    water: 'Florida Shoreline',
    videoUrl: SHOW_ASSETS.heroVideo,
    youtubeUrl: SOCIAL_LINKS.youtube,
    featuredTips: [
      'Watch baitfish flicks along windward shoreline points.',
      'Downsize fluorocarbon leader when coastal water runs gin-clear.',
    ],
  },
];

export const ARTICLES: ArticleItem[] = [
  {
    id: 'what-i-learned-shaw-grigsby',
    title: 'What I Learned Fishing with Shaw Grigsby',
    topic: 'Pro Insights',
    readTime: '5 min read',
    publishedDate: 'November 2026',
    image: SHOW_ASSETS.photoShawGrigsby,
    imageAlt: 'Misty Wiseman and Shaw Grigsby holding a giant largemouth bass',
    objectPosition: 'object-top',
    preview:
      'Hours in the boat with one of bass fishing’s greatest storytellers—what changed in my approach before we even made our second cast.',
    paragraphs: [
      'Before the cameras ever rolled with Shaw Grigsby, I expected a masterclass in sight fishing. What I didn’t expect was how calm and observant he stays even when a ten-pounder is staring right back at the boat.',
      'Most weekend anglers rush the moment they spot a big fish. Shaw slows everything down—his cadence, his trolling motor corrections, even the tone of his voice on the front deck. That stillness keeps pressured bass from spooking before your bait enters the strike zone.',
      'And of course, between the technical breakdowns on rod angle and hooksets, we laughed harder than I have all season. Fishing with legends reminds you that nobody stays in this sport for forty years without genuinely loving every cast.',
    ],
    takeaways: [
      'Cut your boat noise before cutting your casting distance.',
      'Watch how a bass turns its head—never rush the hookset on a tail nip.',
      'Keep your sense of humor when a giant shakes off at the gunwale.',
    ],
  },
  {
    id: '5-bass-fishing-tips-from-pros',
    title: '5 Bass Fishing Tips I Picked Up from the Pros',
    topic: 'Techniques',
    readTime: '4 min read',
    publishedDate: 'October 2026',
    image: SHOW_ASSETS.scenicTackleCloseUp,
    imageAlt: 'Close-up of precision fishing tackle, lines, and gear on the water',
    objectPosition: 'object-center',
    preview:
      'The real adjustments tournament anglers make on the water that never show up on a highlight reel—from line sizing to boat positioning.',
    paragraphs: [
      'After spending dozens of days riding shotgun with elite bass pros, I started noticing a pattern. The biggest difference between a tough day and a heavy bag rarely comes down to a secret magic lure color.',
      'Instead, the pros obsess over angles, wind direction, and cadence. When Jason Christie skips a jig under a dock, he isn’t just aiming at shade—he’s lining up the boat so the retrieve tracks cleanly out of the darkest pocket.',
      'Add in disciplined knot checks after every fish and knowing when to put the trolling motor on high and leave dead water behind, and your day on the lake gets noticeably more productive—and a lot less frustrating.',
    ],
    takeaways: [
      'Position the boat for the retrieve angle, not just the cast.',
      'Re-tie every time your fluorocarbon feels even slightly nicked.',
      'Change retrieve cadence before changing lure colors.',
      'Leave unproductive water faster than feels comfortable.',
      'Fish the conditions in front of you, not yesterday’s dock talk.',
    ],
  },
  {
    id: 'women-in-bass-fishing',
    title: 'Women in Bass Fishing: The Anglers You Need to Know',
    topic: 'Women in Bass',
    readTime: '6 min read',
    publishedDate: 'September 2026',
    image: SHOW_ASSETS.scenicWomenAngler,
    imageAlt: 'Female angler casting across scenic water at dawn',
    objectPosition: 'object-center',
    preview:
      'Spotlighting the trailblazers, veterans, and weekend hammers shaping modern bass fishing from Oklahoma boat ramps to Florida shorelines.',
    paragraphs: [
      'Spend five minutes around a regional weigh-in or boat ramp today and you’ll see what many of us have known for years: women aren’t just showing up to fish—they’re setting the pace, leading seminars, and cashing tournament checks.',
      'Guests like Stephanie HP and Cathy Sanders bring distinct backgrounds to the boat—from Oklahoma tournament grit to coastal shoreline adaptability—and every time they step on camera, viewers immediately relate to their honesty and skill.',
      'The PRO and the kNOw Show exists to celebrate that entire community: welcoming, sharp on the water, and never taking itself too seriously.',
    ],
    takeaways: [
      'Skill on the water has nothing to do with gatekeeping.',
      'Mentorship at local clubs and youth events builds lifelong anglers.',
      'Representation on the mic and in the boat grows the whole sport.',
    ],
  },
  {
    id: 'keep-fishing-fun-on-tough-days',
    title: 'Why Keeping Things Fun Catches More Fish on Tough Days',
    topic: 'Pro Insights',
    readTime: '3 min read',
    publishedDate: 'August 2026',
    image: SHOW_ASSETS.scenicWildTrout,
    imageAlt: 'Calm morning reflection across quiet bass fishing water',
    objectPosition: 'object-center',
    preview:
      'How dropping tournament tension helps weekend anglers make sharper decisions when the bite slows down.',
    paragraphs: [
      'Every angler knows that midday lull when the wind dies flat and nobody in the boat has had a bite in two hours. Tight shoulders make for sloppy casts.',
      'Some of our best bites on camera happened thirty seconds after everybody in the boat cracked a joke and relaxed. Loose wrists skip baits better, and patient minds notice subtle line twitches.',
    ],
    takeaways: [
      'Take a breath and reset when you feel rushed.',
      'Enjoy the company in the boat—every day on the water is a win.',
    ],
  },
];

export const SOCIAL_POSTS: SocialPost[] = [
  {
    id: 'ig-1',
    platform: 'Instagram',
    handle: '@mistywisemanfishing',
    caption: 'When you ask a tournament pro if you can invent a secret handshake and get hit with an immediate "No."',
    mediaUrl: SHOW_ASSETS.heroVideo,
    isVideo: true,
    posterUrl: SHOW_ASSETS.photoBoatCatch,
    alt: 'Misty Wiseman joking on the bass boat deck with a pro angler',
  },
  {
    id: 'ig-2',
    platform: 'Instagram',
    handle: '@mistywisemanfishing',
    caption: 'Sharing the front deck with the one and only Shaw Grigsby—and a true Florida giant.',
    mediaUrl: SHOW_ASSETS.photoShawGrigsby,
    alt: 'Misty Wiseman and Shaw Grigsby holding a giant bass',
    objectPosition: 'object-top',
  },
  {
    id: 'ig-3',
    platform: 'TikTok',
    handle: '@mistywisemanfishing',
    caption: 'Tips and... why can’t I say tricks?! Sitting in the boat with Keith Poche.',
    mediaUrl: SHOW_ASSETS.aboutVideo,
    isVideo: true,
    posterUrl: SHOW_ASSETS.scenicRiverAction,
    alt: 'Misty Wiseman and Keith Poche laughing in the boat',
  },
  {
    id: 'ig-4',
    platform: 'Instagram',
    handle: '@mistywisemanfishing',
    caption: 'Early morning rig check with Matt Herren before hitting the lake.',
    mediaUrl: SHOW_ASSETS.photoMattHerren,
    alt: 'Misty Wiseman and Matt Herren beside his bass boat',
    objectPosition: 'object-top',
  },
  {
    id: 'ig-5',
    platform: 'Instagram',
    handle: '@mistywisemanfishing',
    caption: 'Signed Skeeter FXR20 and a whole lot of laughs with Jason Christie.',
    mediaUrl: SHOW_ASSETS.photoJasonChristie,
    alt: 'Misty Wiseman and Jason Christie at the boat ramp',
    objectPosition: 'object-top',
  },
  {
    id: 'ig-6',
    platform: 'YouTube',
    handle: '@mistywisemanfishing',
    caption: 'Pointing right at dinner—just kidding, catch and release always.',
    mediaUrl: SHOW_ASSETS.scenicWildTrout,
    alt: 'Catch and release fishing moment on open water',
    objectPosition: 'object-center',
  },
  {
    id: 'ig-7',
    platform: 'Instagram',
    handle: '@mistywisemanfishing',
    caption: 'Golden hour casts when the water goes glass.',
    mediaUrl: SHOW_ASSETS.unsplashLakeFishingBoat,
    alt: 'Fishing boat gliding across calm golden hour lake waters',
  },
  {
    id: 'ig-8',
    platform: 'Instagram',
    handle: '@mistywisemanfishing',
    caption: 'Scouting clear pockets before tournament blast-off.',
    mediaUrl: SHOW_ASSETS.unsplashBlueLakeBoat,
    alt: 'Quiet boat drifting through clear morning lake pockets',
  },
];
