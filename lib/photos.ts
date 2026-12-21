/** Photos from Unsplash (Unsplash License, free including commercial use). Authors and pages were checked by hand. */
export interface PhotoInfo {
  src: string;
  width: number;
  height: number;
  alt: string;
  author: string;
  authorUrl: string;
  pageUrl: string;
}

export const PHOTOS = {
  cherries: {
    src: "/photos/cherries.jpg",
    width: 1600,
    height: 1067,
    alt: "Coffee tree branch with ripe red cherries and dark leaves",
    author: "Sara Hobbs",
    authorUrl: "https://unsplash.com/@saranhobbs",
    pageUrl: "https://unsplash.com/photos/red-coffee-cherries-on-branch-dWUOvA4I6IE",
  },
  roaster: {
    src: "/photos/roaster.jpg",
    width: 1600,
    height: 1067,
    alt: "Roasted beans in the drum: a paddle stirs the batch",
    author: "Ichsan Chairul",
    authorUrl: "https://unsplash.com/@__humanbean",
    pageUrl: "https://unsplash.com/photos/freshly-roasted-coffee-beans-in-a-roaster-machine-iwcZmTKFo0w",
  },
  drying: {
    src: "/photos/drying.jpg",
    width: 1600,
    height: 1947,
    alt: "A worker turns coffee drying on an open patio with a rake",
    author: "Trevin Jensen",
    authorUrl: "https://unsplash.com/@christrevino",
    pageUrl: "https://unsplash.com/photos/man-raking-coffee-beans-on-drying-mats-s-PiaFydfRU",
  },
  v60: {
    src: "/photos/v60.jpg",
    width: 1600,
    height: 2400,
    alt: "A thin stream of water from a gooseneck kettle into a glass dripper with a paper filter",
    author: "Faris Ristiansyah",
    authorUrl: "https://unsplash.com/@farisr___",
    pageUrl: "https://unsplash.com/photos/coffee-brewing-in-glass-dripper-PUIAoHZzg5Q",
  },
} satisfies Record<string, PhotoInfo>;
