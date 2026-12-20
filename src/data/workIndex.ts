// Order and content of the /work index. Tiles are laid out in blocks of
// three: one large + two stacked small, alternating sides each block.
// A last block of 1 runs full width; a last block of 2 splits in half.
// `image` is a path under /public (null = placeholder tile).
// `video` (optional) plays on hover. Use the project's hero-mobile.mp4: it
// is small enough to start fast at tile size.
// `slug` only when a case study page exists; otherwise the tile is static.
// `hidden: true` keeps a project in the list but off the page.
export type WorkTile = {
  title: string;
  credit: string;
  image: string | null;
  video?: string;
  slug?: string;
  hidden?: boolean;
};

export const workIndex: WorkTile[] = [
  { title: 'Toraja Mountain Coffee', credit: 'Brand Identity, Packaging · Co-founded', image: '/work/toraja-mountain-coffee/tmc_04', video: '/work/toraja-mountain-coffee/hero-mobile.mp4', slug: 'toraja-mountain-coffee' },
  { title: 'Hedgineer', credit: 'Brand Identity, Presentation Design · Lawson + Rose', image: '/work/hedgineer/hdg_01', slug: 'hedgineer' },
  { title: 'Needle Creek Farm Brewery', credit: 'Brand Identity, Packaging · Lawson + Rose', image: '/work/needle-creek/ncb_02', video: '/work/needle-creek/hero-mobile.mp4', slug: 'needle-creek' },

  { title: 'Sizzlin’ Greens', credit: 'Brand Identity, Environmental Design · Lawson + Rose', image: '/work/sizzlin-greens/szg_03', video: '/work/sizzlin-greens/hero-mobile.mp4', slug: 'sizzlin-greens' },
  { title: 'Moria', credit: 'Brand Identity, Campaign · Maven Creative', image: '/work/moria/mor_14', video: '/work/moria/hero-mobile.mp4', slug: 'moria' },
  { title: 'Braincare', credit: 'Campaign, Photography · Lawson + Rose', image: null },

  { title: 'Hawkers Asian Street Fare', credit: 'Brand Identity, Environmental Design · In-house', image: '/work/hawkers/hasf_14', video: '/work/hawkers/hero-mobile.mp4', slug: 'hawkers' },
  { title: "Ruth's 190 Proof", credit: 'Packaging', image: null },
  { title: 'Stowbird Storage', credit: 'Brand Identity', image: null },

  { title: 'Tijuana Flats', credit: 'Brand Identity, Environmental Design · Push', image: '/work/tijuana-flats/tjs_00', video: '/work/tijuana-flats/hero-mobile.mp4', slug: 'tijuana-flats' },
  { title: 'WealthQuotient', credit: 'Brand Identity, Web Design · WORK DSGN', image: null },
  { title: 'SES · Molecular Universe', credit: 'Campaign, Brand Identity, Presentation Design · WORK DSGN', image: null },
  { title: 'Wilkerson Bakery', credit: 'Brand Identity', image: null },

  { title: "Sonny's BBQ", credit: 'Campaign · Push', image: null },
  { title: "Mojo's BBQ", credit: 'Brand Identity · Push', image: null , hidden: true },
  { title: 'Zend Coffee', credit: 'Brand Identity · Push', image: null },

  { title: '46 Labs', credit: 'Brand Identity, Web Design · Lawson + Rose', image: null },
  { title: 'Ideal Meals', credit: 'Packaging · Workhouse Co.', image: null , hidden: true },
  { title: 'Dowdy Motor Group', credit: 'Brand Identity · WORK DSGN', image: null , hidden: true },
];
