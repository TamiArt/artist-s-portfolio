import ramgpt from '../../../assets/oil/ramgpt.png';
import ramgptprav from '../../../assets/oil/ramgptprav.png';
import zal1New from '../../../assets/oil/zal1 new.png';
import zal5New from '../../../assets/oil/zal5 new.png';
import zal31New from '../../../assets/oil/Zal31 new.png';

export interface MZhFrame {
  id: string;
  image: string;
  left: string;
  top: string;
  width: string;
  height: string;
  clipPath: string;
  imageTransform: string;
  imagePosition: string;
  zIndex: number;
}

const oilImageModules = import.meta.glob('../../../assets/oil/*.{jpg,jpeg,png,JPG,JPEG,PNG}', {
  eager: true,
  import: 'default',
}) as Record<string, string>;

const MZH_IMAGE_ORDER = [
  'newandold',
  'bottles',
  'river_house_framed',
  'themusteriouswoman',
  'winter_church_framed',
  'autumn_coffee',
];

const oilWorks = Object.entries(oilImageModules)
  .filter(([path]) => {
    const normalized = path.toLowerCase();
    return !normalized.includes('/bg1.') &&
      !normalized.includes('/ramgpt.') &&
      !normalized.includes('/ramgptprav.') &&
      !normalized.includes('/zal1 new.') &&
      !normalized.includes('/zal5 new.') &&
      !normalized.includes('/zal31 new.');
  })
  .sort(([left], [right]) => {
    const leftName = left.split('/').pop()?.replace(/\.[^.]+$/, '').toLowerCase() ?? '';
    const rightName = right.split('/').pop()?.replace(/\.[^.]+$/, '').toLowerCase() ?? '';
    const leftOrder = MZH_IMAGE_ORDER.indexOf(leftName);
    const rightOrder = MZH_IMAGE_ORDER.indexOf(rightName);

    if (leftOrder !== -1 || rightOrder !== -1) {
      return (leftOrder === -1 ? Number.MAX_SAFE_INTEGER : leftOrder) -
        (rightOrder === -1 ? Number.MAX_SAFE_INTEGER : rightOrder);
    }

    return left.localeCompare(right);
  })
  .map(([, image]) => image);

const frameBlueprints = [
  {
    id: 'left-large',
    left: '8.2%',
    top: '26.85%',
    width: '17.4%',
    height: '28.65%',
    clipPath: 'inset(0)',
    imageTransform: 'perspective(1400px) rotateY(14deg) scale(1.16)',
    imagePosition: 'center center',
    zIndex: 5,
  },
  {
    id: 'center-left',
    left: '30.2%',
    top: '38.57%',
    width: '5.15%',
    height: '12.75%',
    clipPath: 'inset(0)',
    imageTransform: 'perspective(1200px) rotateY(6deg) scale(1.1)',
    imagePosition: 'center center',
    zIndex: 4,
  },
  {
    id: 'center-main',
    left: '47.15%',
    top: '38.48%',
    width: '8.55%',
    height: '13.1%',
    clipPath: 'inset(0)',
    imageTransform: 'scale(1.08)',
    imagePosition: 'center center',
    zIndex: 6,
  },
  {
    id: 'center-right',
    left: '64.9%',
    top: '40.72%',
    width: '5.75%',
    height: '10.45%',
    clipPath: 'inset(0)',
    imageTransform: 'perspective(1200px) rotateY(-6deg) scale(1.1)',
    imagePosition: 'center center',
    zIndex: 4,
  },
  {
    id: 'right-large',
    left: '73.95%',
    top: '28.1%',
    width: '18%',
    height: '27.4%',
    clipPath: 'inset(0)',
    imageTransform: 'perspective(1400px) rotateY(-14deg) scale(1.16)',
    imagePosition: 'center center',
    zIndex: 5,
  },
] as const;

export const MZH_DESKTOP_FRAMES: MZhFrame[] = frameBlueprints.map((frame, index) => ({
  ...frame,
  image: oilWorks[index % oilWorks.length],
}));

export const MZH_HALLS = [
  {
    id: 'zal5',
    background: zal5New,
    overlay: null,
    showArtworks: false,
  },
  {
    id: 'main',
    background: ramgpt,
    overlay: ramgptprav,
    showArtworks: true,
  },
  {
    id: 'zal1',
    background: zal1New,
    overlay: null,
    showArtworks: false,
  },
  {
    id: 'zal31',
    background: zal31New,
    overlay: null,
    showArtworks: false,
  },
] as const;
