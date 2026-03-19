# 🔍 Руководство по мониторингу ошибок

## Быстрая справка для разработчика

---

## 🎯 Как проверить, чья это ошибка?

### Простой чек-лист:

1. **Откройте DevTools Console** (F12)
2. **Найдите ошибку**
3. **Проверьте источник** по этой таблице:

| Ошибка содержит | Источник | Действие |
|----------------|----------|----------|
| `vendor-core` | Платформа | ✅ Игнорировать |
| `figma.com/api/make` | Платформа | ✅ Игнорировать |
| `gravatar.com` | Платформа | ✅ Игнорировать |
| `CORS policy` | Платформа | ✅ Игнорировать |
| `fetch_ds_code` | Платформа | ✅ Игнорировать |
| `/src/app/` | Ваш код | 🔴 Исправить |
| `/components/` | Ваш код | 🔴 Исправить |

---

## 📋 Типы ошибок и их значение

### ❌ CORS Errors

**Пример**:
```
Access to image at 'https://www.gravatar.com/avatar/...' 
from origin 'https://www.figma.com' has been blocked by CORS policy
```

**Что это значит**:
- Браузер блокирует загрузку ресурса с другого домена
- Нужны специальные HTTP заголовки

**Если источник - платформа**:
- ✅ **Игнорировать** - это нормально
- Figma Make сама управляет своими запросами

**Если источник - ваш код**:
- 🔴 **Исправить**:
  1. Использовать прокси
  2. Или загружать ресурсы напрямую в проект

---

### ❌ 400 Bad Request

**Пример**:
```
POST https://www.figma.com/api/make/fetch_ds_code 400 (Bad Request)
```

**Что это значит**:
- Сервер получил некорректный запрос
- Могут отсутствовать обязательные параметры

**Если источник - платформа**:
- ✅ **Игнорировать** - платформа сама разберется
- Возможно, истек токен или изменился проект

**Если источник - ваш код**:
- 🔴 **Исправить**:
  1. Проверить структуру запроса
  2. Проверить обязательные параметры
  3. Проверить авторизацию

---

### ❌ 404 Not Found

**Пример**:
```
GET https://www.figma.com/api/make/0ehvA9f8u09SMo... 404 (Not Found)
```

**Что это значит**:
- Запрашиваемый ресурс не существует
- Или был удален/перемещен

**Если источник - платформа**:
- ✅ **Игнорировать** - платформа управляет кэшем
- Может быть старая ссылка в localStorage

**Если источник - ваш код**:
- 🔴 **Исправить**:
  1. Проверить корректность URL/ID
  2. Убедиться что ресурс существует
  3. Обновить устаревшие ссылки

---

### ⚠️ Violation Warnings

**Пример**:
```
[Violation] Forced reflow while executing JavaScript took 123ms
[Violation] 'requestAnimationFrame' handler took 67ms
```

**Что это значит**:
- Браузер вынужден пересчитывать layout
- Операция заняла слишком много времени (>16ms)

**Всегда ваш код**:
- 🟡 **Оптимизировать** (если >50ms):
  1. Использовать debounce/throttle
  2. Батчить DOM операции
  3. Уменьшить количество анимаций
  4. Использовать requestAnimationFrame

---

## 🛠️ Использование Error Handler

В вашем приложении уже установлен глобальный error handler.

### Что он делает:

**При ошибке в консоли появится**:
```
🔍 Global Error Handler
Type: JavaScript Error
Message: Cannot read property 'x' of undefined
Filename: vendor-core-4ad04edb.d11631.min.js
⚠️ Source: Figma Make Platform (can be ignored)
```

**Или**:
```
🔍 Global Error Handler  
Type: JavaScript Error
Message: Failed to fetch data
Filename: /src/app/components/MyComponent.tsx
🔴 Source: User Code
Stack: Error: Failed to fetch...
```

### Как читать:
- ⚠️ **Желтый** = Платформа = Игнорировать
- 🔴 **Красный** = Ваш код = Исправить

---

## 🔧 Debugging Workflow

### Шаг 1: Идентификация
```
1. Смотрим на Source/Filename
2. Проверяем по таблице выше
3. Определяем: платформа или ваш код?
```

### Шаг 2: Если платформа
```
✅ Записать в лог (опционально)
✅ Игнорировать
✅ Продолжить работу
```

### Шаг 3: Если ваш код
```
1. Открыть файл из Stack Trace
2. Найти строку с ошибкой
3. Добавить console.log перед проблемным местом
4. Проверить данные
5. Исправить
6. Протестировать
```

---

## 📊 Performance Utilities

Вы можете использовать утилиты из `/src/app/utils/performance.ts`:

### Debounce для частых вызовов:
```typescript
import { debounce } from './utils/performance';

const handleSearch = debounce((query) => {
  searchAPI(query);
}, 300); // Подождет 300ms после последнего вызова
```

### Throttle для ограничения частоты:
```typescript
import { throttle } from './utils/performance';

const handleScroll = throttle(() => {
  updateScrollPosition();
}, 100); // Максимум 1 раз в 100ms
```

### Проверка источника ошибки:
```typescript
import { isPlatformError } from './utils/performance';

try {
  await fetchData();
} catch (error) {
  if (isPlatformError(error)) {
    console.log('⚠️ Platform error, ignoring');
  } else {
    console.error('🔴 User code error!', error);
  }
}
```

### Мониторинг производительности:
```typescript
import { monitorReflow } from './utils/performance';

monitorReflow('Heavy operation', () => {
  // Ваш код
  heavyCalculation();
});
// Выведет warning если операция заняла >16ms
```

---

## 🎯 Quick Reference

### Ошибки, которые МОЖНО игнорировать:

✅ CORS от gravatar.com  
✅ 400/404 от figma.com/api/make  
✅ Любые ошибки из vendor-core*.js  
✅ Errors от @figma/  
✅ Некоторые warnings от библиотек  

### Ошибки, которые НУЖНО исправлять:

🔴 Ошибки из /src/app/  
🔴 Ошибки из ваших компонентов  
🔴 TypeError в вашем коде  
🔴 Network errors из вашего fetch  
🔴 Validation errors форм  

### Performance warnings:

🟡 Forced reflow > 50ms → оптимизировать  
🟡 Handler took > 50ms → оптимизировать  
✅ Forced reflow < 50ms → OK  

---

## 💡 Pro Tips

### 1. Фильтрация в DevTools
```
В Console → Filter:
- Введите "-vendor-core" чтобы скрыть ошибки платформы
- Введите "/src/app/" чтобы показать только ваши ошибки
```

### 2. Breakpoints на ошибках
```
Sources → Pause on exceptions → ☑️
Отключите "Pause on caught exceptions" чтобы не останавливаться на ошибках платформы
```

### 3. Network мониторинг
```
Network → Filter:
- "fetch_ds_code" → платформа
- "gravatar" → платформа
- Ваш домен → ваши запросы
```

### 4. Performance профайлинг
```
Performance → Record
Остановить через 3-5 сек
Смотреть на Main thread:
- Желтые блоки = scripting
- Фиолетовые = rendering
- Зеленые = painting
```

---

## 📞 Когда обращаться за помощью?

### ✅ Можно решить самому:
- Ошибки из vendor-core
- CORS от gravatar
- 404 от api/make
- Warnings < 50ms

### 🤝 Стоит обсудить:
- Ошибки в вашем коде
- Performance > 100ms
- Crash приложения
- Memory leaks

### 🚨 Срочно нужна помощь:
- Приложение не запускается
- Белый экран
- Infinite loop
- Critical errors

---

## 📚 Дополнительные ресурсы

- [TECHNICAL_AUDIT_REPORT.md](./TECHNICAL_AUDIT_REPORT.md) - полный технический аудит
- [PERFORMANCE_OPTIMIZATION.md](./PERFORMANCE_OPTIMIZATION.md) - детали оптимизации
- [PROJECT_STATUS.md](./PROJECT_STATUS.md) - статус проекта

---

**Последнее обновление**: 28 февраля 2026  
**Версия**: 1.0.0
