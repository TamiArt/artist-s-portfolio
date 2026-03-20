import type { NavigateOptions, To } from 'react-router';
import { useNavigate } from 'react-router';

type NavigateWithTransitionOptions = NavigateOptions & {
  useViewTransition?: boolean;
};

interface DocumentWithViewTransition extends Document {
  startViewTransition?: (updateCallback: () => void | Promise<void>) => void;
}

export function usePageTransitionNavigation() {
  const navigate = useNavigate();

  return (to: To | number, options?: NavigateWithTransitionOptions) => {
    const { useViewTransition = false, ...navigateOptions } = options ?? {};
    const documentWithTransition = document as DocumentWithViewTransition;
    const canUseViewTransition = useViewTransition
      && typeof documentWithTransition.startViewTransition === 'function'
      && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (typeof to === 'number') {
      if (canUseViewTransition) {
        documentWithTransition.startViewTransition(() => {
          navigate(to);
        });
        return;
      }

      navigate(to);
      return;
    }

    if (canUseViewTransition) {
      documentWithTransition.startViewTransition(() => {
        navigate(to, navigateOptions);
      });
      return;
    }

    navigate(to, navigateOptions);
  };
}
