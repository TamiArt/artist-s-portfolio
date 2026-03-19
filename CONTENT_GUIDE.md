# Руководство по добавлению контента

Это руководство поможет вам заменить заглушки на реальный контент в портфолио ArTami.

## 🖼️ Добавление изображений

### Способ 1: Через Unsplash (для временного контента)
Используйте компонент `ImageWithFallback`:

```tsx
import { ImageWithFallback } from './components/figma/ImageWithFallback';

<ImageWithFallback 
  src="https://images.unsplash.com/photo-..."
  alt="Описание изображения"
  className="w-full h-full object-cover"
/>
```

### Способ 2: Через Figma Assets (рекомендуется)
Импортируйте изображения через схему `figma:asset`:

```tsx
import painting from "figma:asset/abc123def456.png";

<img 
  src={painting}
  alt="Описание"
  className="w-full h-full object-cover"
/>
```

## 📄 Компоненты с заглушками

### 1. AIIllustrations.tsx
**Где заменить**: Строки 8-29

```tsx
const illustrations = [
  {
    title: 'Neural Dreams',
    prompt: 'Ваш промпт',
    model: 'Midjourney v6',
    image: 'путь/к/изображению.jpg', // Добавьте это поле
  },
  // ...
];
```

**Как использовать**:
```tsx
<div className="relative aspect-square...">
  {item.image ? (
    <img src={item.image} alt={item.title} className="absolute inset-0 w-full h-full object-cover" />
  ) : (
    <div className="absolute inset-0 bg-gradient-to-br from-cyan-500 via-blue-600 to-purple-700 opacity-40" />
  )}
</div>
```

### 2. ChildrensIllustration.tsx
**Где заменить**: Строки 8-13

```tsx
const illustrations = [
  { 
    title: 'Magical Forest',
    age: '3-6 лет',
    style: 'Акварель',
    image: 'путь/к/детской/иллюстрации.jpg', // Добавьте это
  },
  // ...
];
```

**Как отобразить**:
```tsx
{item.image ? (
  <img src={item.image} alt={item.title} className="absolute inset-0 w-full h-full object-cover" />
) : (
  <div className="absolute inset-0 bg-gradient-to-br from-yellow-300 via-pink-400 to-purple-500 opacity-50" />
)}
```

### 3. InteriorSketching.tsx
**Где заменить**: Строки 16-49

```tsx
const sketches: Sketch[] = [
  {
    id: 1,
    title: 'SKETCH 01',
    description: 'Гостиная в минималистичном стиле',
    type: 'sketch',
    year: '2024',
    project: 'Квартира Москва-Сити',
    image: 'путь/к/скетчу.jpg', // Раскомментируйте и добавьте путь
  },
  // ...
];
```

**Уже готово к использованию**:
- Компонент уже настроен на отображение изображений
- Просто добавьте поле `image` к каждому скетчу

### 4. SocialMedia.tsx
**Где заменить**: Строки 9-16

```tsx
const posts = [
  { 
    platform: 'Instagram',
    type: 'Carousel',
    engagement: '2.5K',
    image: 'путь/к/посту.jpg', // Добавьте это
  },
  // ...
];
```

### 5. CaseStudy.tsx
**Где заменить**: Строки 8-27

```tsx
const caseStudies = [
  {
    title: 'Brand Identity for Tech Startup',
    client: 'NeuralFlow Inc.',
    year: '2024',
    services: ['Branding', 'UI/UX', 'Illustration'],
    images: ['img1.jpg', 'img2.jpg', 'img3.jpg', 'img4.jpg'], // Добавьте это
    description: 'Полное описание проекта...', // Опционально
  },
  // ...
];
```

## 🎨 Замена центральной картины на главной

**Файл**: `HomePage.tsx`
**Строка**: 5

```tsx
// Было:
import img1 from "figma:asset/e1f9aa44218259ce6a04af14cd8ccb994413eacd.png";

// Станет:
import img1 from "figma:asset/ВАШ_НОВЫЙ_HASH.png";
```

## 📝 Обновление текстов

### Манифесто (AboutManifesto.tsx)
**Где**: Строки 67-74

```tsx
<h2 className="text-4xl font-light text-white mb-6 leading-relaxed">
  Ваш новый заголовок манифесто
</h2>
<p className="text-xl text-white/70 leading-relaxed">
  Ваше описание философии
</p>
```

### Контакты (Contact.tsx)
**Где**: Строки 9-14

```tsx
const contactMethods = [
  { icon: Mail, label: 'Email', value: 'ваш@email.com' },
  { icon: Instagram, label: 'Instagram', value: '@ваш_instagram' },
  { icon: Twitter, label: 'Twitter', value: '@ваш_twitter' },
  { icon: Linkedin, label: 'LinkedIn', value: '/in/ваш-профиль' },
];
```

## 🔄 Workflow для добавления Figma Assets

1. **Загрузите изображение в Figma Make**
2. **Скопируйте hash изображения** (например, `abc123def456.png`)
3. **Импортируйте в компонент**:
```tsx
import myImage from "figma:asset/abc123def456.png";
```
4. **Используйте в JSX**:
```tsx
<img src={myImage} alt="..." />
```

## ⚠️ Важные замечания

1. **НЕ используйте относительные пути** для `figma:asset`:
   - ❌ `import img from "../imports/figma:asset/..."`
   - ✅ `import img from "figma:asset/..."`

2. **Оптимизируйте изображения** перед загрузкой:
   - Максимальный размер: 2000x2000px для деталей
   - Формат: JPG для фотографий, PNG для иллюстраций
   - Сжатие: 80-90% качества

3. **Используйте правильные alt-тексты** для доступности

4. **Проверяйте производительность** после добавления изображений

## 🎯 Приоритеты

Рекомендуемый порядок добавления контента:

1. ✅ **Главная картина** (HomePage) - самое заметное
2. ✅ **Масляные картины** (OilPaintings) - уже готово с реальными изображениями
3. 🔄 **Интерьерные скетчи** (InteriorSketching) - 4 изображения
4. 🔄 **AI иллюстрации** (AIIllustrations) - 4 изображения
5. 🔄 **Детские иллюстрации** (ChildrensIllustration) - 4 изображения
6. 🔄 **Посты соцсетей** (SocialMedia) - 6 изображений
7. 🔄 **Кейс-стади** (CaseStudy) - по 4 превью на кейс

## 📞 Если что-то не работает

1. Проверьте консоль браузера на ошибки
2. Убедитесь, что hash изображения корректный
3. Проверьте, что изображение загружено в Figma Make
4. Очистите кэш браузера (Ctrl+F5)
