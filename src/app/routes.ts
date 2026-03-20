import { createBrowserRouter } from "react-router";

export const router = createBrowserRouter([
  {
    path: "/",
    lazy: async () => ({
      Component: (await import("./components/HomePage")).HomePage,
    }),
  },
  {
    path: "/oil-paintings",
    lazy: async () => ({
      Component: (await import("./components/MZh")).MZh,
    }),
  },
  {
    path: "/ai-illustrations",
    lazy: async () => ({
      Component: (await import("./components/AIIllustrations")).AIIllustrations,
    }),
  },
  {
    path: "/interior-sketching",
    lazy: async () => ({
      Component: (await import("./components/InteriorSketchingBook")).InteriorSketchingBook,
    }),
  },
  {
    path: "/childrens-illustration",
    lazy: async () => ({
      Component: (await import("./components/ChildrensIllustration")).ChildrensIllustration,
    }),
  },
  {
    path: "/social-media",
    lazy: async () => ({
      Component: (await import("./components/SocialMedia")).SocialMedia,
    }),
  },
  {
    path: "/case-study",
    lazy: async () => ({
      Component: (await import("./components/CaseStudy")).CaseStudy,
    }),
  },
  {
    path: "/about",
    lazy: async () => ({
      Component: (await import("./components/AboutManifesto")).AboutManifesto,
    }),
  },
  {
    path: "/contact",
    lazy: async () => ({
      Component: (await import("./components/Contact")).Contact,
    }),
  },
]);
