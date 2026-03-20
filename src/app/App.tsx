import { LazyMotion, MotionConfig, domAnimation } from 'motion/react';
import { RouterProvider } from 'react-router';
import { router } from './routes';

// Подключает роутер и отображает активную страницу приложения.
export default function App() {
  return (
    <LazyMotion features={domAnimation}>
      <MotionConfig reducedMotion="user">
        <RouterProvider
          router={router}
          fallbackElement={<div className="min-h-dvh bg-[#f5f1ea]" />}
        />
      </MotionConfig>
    </LazyMotion>
  );
}
