export type AIImage = {
  id: string;
  image: string;
  alt: string;
  title: string;
  description: string;
};

const AI_DESCRIPTION_LOOKUP: Record<string, string> = {
  'a girl in a watercolor style':
    'Нежный портрет девушки, выполненный в акварельной манере с мягкими переходами цвета, воздушным светом и деликатной фактурой.',
  'cat flat graphics':
    'Лаконичная иллюстрация кота в плоской графике, где выразительный силуэт и контрастные цветовые пятна создают современный декоративный образ.',
  heart:
    'Символическая композиция с сердцем, построенная на контрасте светлых акцентов и насыщенного фона, с акцентом на форму и эмоциональное свечение.',
  horse:
    'Образ лошади с ощущением движения и внутренней силы, где внимание сосредоточено на пластике силуэта и естественной теплой палитре.',
  'in the style of klimt':
    'Декоративная иллюстрация с орнаментальным ритмом и золотистыми акцентами, вдохновленная эстетикой Климта и богатством узоров.',
  rabbit:
    'Сказочный образ кролика с мягким светом, уютным настроением и деликатной цветовой гаммой, подчеркивающей иллюстративную нежность.',
  'the purple cat':
    'Фантазийный фиолетовый кот с ярким характером, выразительной пластикой и холодно-магической атмосферой в цвете.',
  'the tea monster':
    'Ироничный персонаж с чайным настроением, в котором теплые оттенки и мягкие тени создают ощущение доброй сказочной сцены.',
  yoga:
    'Спокойная композиция на тему йоги с ощущением баланса, воздуха и плавного движения, построенная на гармонии формы и цвета.',
};

const aiImageModules = import.meta.glob('../../../assets/ai/*.{jpg,jpeg,png,JPG,JPEG,PNG}', {
  eager: true,
  import: 'default',
}) as Record<string, string>;

function formatImageTitle(filename: string) {
  return filename
    .replace(/\.[^.]+$/, '')
    .replace(/[_-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function toTitleCase(value: string) {
  return value.replace(/\b\w/g, (character) => character.toUpperCase());
}

function createDescriptionFromTitle(title: string) {
  return AI_DESCRIPTION_LOOKUP[title.toLowerCase()]
    ?? 'Авторская AI-иллюстрация с акцентом на атмосферу, характер образа и цельную цветовую композицию.';
}

export function wrapAIIndex(index: number, total: number) {
  if (total === 0) {
    return 0;
  }

  return (index % total + total) % total;
}

export function getAIImageLayoutIds(id: string) {
  return {
    shell: `ai-shell-${id}`,
    frame: `ai-frame-${id}`,
    image: `ai-image-${id}`,
  };
}

export const AI_IMAGES: AIImage[] = Object.entries(aiImageModules)
  .sort(([left], [right]) => left.localeCompare(right))
  .map(([path, image], index) => {
    const title = toTitleCase(formatImageTitle(path.split('/').pop() ?? 'AI illustration'));

    return {
      id: `ai-illustration-${index}`,
      image,
      alt: title,
      title,
      description: createDescriptionFromTitle(title),
    };
  });
