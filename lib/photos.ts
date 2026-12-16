/** Фото с Unsplash (Unsplash License, бесплатно, в том числе в коммерческих проектах). Авторы и страницы проверены вручную. */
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
    alt: "Ветка кофейного дерева со спелыми красными ягодами и тёмными листьями",
    author: "Sara Hobbs",
    authorUrl: "https://unsplash.com/@saranhobbs",
    pageUrl: "https://unsplash.com/photos/red-coffee-cherries-on-branch-dWUOvA4I6IE",
  },
  roaster: {
    src: "/photos/roaster.jpg",
    width: 1600,
    height: 1067,
    alt: "Обжаренные зёрна в барабане: лопасть перемешивает партию",
    author: "Ichsan Chairul",
    authorUrl: "https://unsplash.com/@__humanbean",
    pageUrl: "https://unsplash.com/photos/freshly-roasted-coffee-beans-in-a-roaster-machine-iwcZmTKFo0w",
  },
  drying: {
    src: "/photos/drying.jpg",
    width: 1600,
    height: 1947,
    alt: "Работник переворачивает лопатой кофе, сушащийся на открытой площадке",
    author: "Trevin Jensen",
    authorUrl: "https://unsplash.com/@christrevino",
    pageUrl: "https://unsplash.com/photos/man-raking-coffee-beans-on-drying-mats-s-PiaFydfRU",
  },
  v60: {
    src: "/photos/v60.jpg",
    width: 1600,
    height: 2400,
    alt: "Тонкая струя воды из гусиной шеи в стеклянную воронку с бумажным фильтром",
    author: "Faris Ristiansyah",
    authorUrl: "https://unsplash.com/@farisr___",
    pageUrl: "https://unsplash.com/photos/coffee-brewing-in-glass-dripper-PUIAoHZzg5Q",
  },
} satisfies Record<string, PhotoInfo>;
