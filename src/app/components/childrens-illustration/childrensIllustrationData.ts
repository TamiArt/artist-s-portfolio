const childImageModules = import.meta.glob('../../../assets/children/*.{jpg,jpeg,png,JPG,JPEG,PNG}', {
  eager: true,
  import: 'default',
}) as Record<string, string>;

export const CHILD_IMAGES = Object.entries(childImageModules)
  .sort(([left], [right]) => left.localeCompare(right))
  .map(([path, image]) => ({
    image,
    alt: path.split('/').pop() ?? 'Child illustration',
  }));

export const CHILD_ART_BLOCKS = [
  {
    id: 'child-01',
    label: '[CHILD ART 01]',
    title: 'Место для вашей иллюстрации',
    note: 'Замените на собственное изображение',
    top: '19%',
    left: '11%',
    rotate: '-9deg',
    depth: '10px',
  },
  {
    id: 'child-02',
    label: '[CRID 02]',
    title: 'Место для вашей иллюстрации',
    note: 'Подходит для вертикального кадра',
    top: '8%',
    left: '64%',
    rotate: '7deg',
    depth: '8px',
    small: true,
  },
  {
    id: 'child-03',
    label: '[CHILD ART 02]',
    title: 'Место для вашей иллюстрации',
    note: 'Главный акцент сцены',
    top: '31%',
    left: '54%',
    rotate: '4deg',
    depth: '11px',
  },
  {
    id: 'child-04',
    label: '[CHILD ART 03]',
    title: 'Место для вашей иллюстрации',
    note: 'Хорошо смотрится квадрат',
    top: '63%',
    left: '11%',
    rotate: '-5deg',
    depth: '10px',
  },
  {
    id: 'child-05',
    label: '[CHILD ART 03]',
    title: 'Место для вашей иллюстрации',
    note: 'Финальный блок серии',
    top: '66%',
    left: '69%',
    rotate: '6deg',
    depth: '9px',
    small: true,
  },
] as const;
