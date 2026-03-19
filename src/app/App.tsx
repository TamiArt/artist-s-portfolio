import { RouterProvider } from 'react-router';
import { router } from './routes';

// Подключает роутер и отображает активную страницу приложения.
export default function App() {
  return <RouterProvider router={router} />;
}
