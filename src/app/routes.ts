import { createBrowserRouter } from "react-router";
import { HomePage } from "./components/HomePage";
import { AIIllustrations } from "./components/AIIllustrations";
import { InteriorSketchingBook } from "./components/InteriorSketchingBook";
import { ChildrensIllustration } from "./components/ChildrensIllustration";
import { SocialMedia } from "./components/SocialMedia";
import { CaseStudy } from "./components/CaseStudy";
import { AboutManifesto } from "./components/AboutManifesto";
import { Contact } from "./components/Contact";
import { MZh } from "./components/MZh";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: HomePage,
  },
  {
    path: "/oil-paintings",
    Component: MZh,
  },
  {
    path: "/ai-illustrations",
    Component: AIIllustrations,
  },
  {
    path: "/interior-sketching",
    Component: InteriorSketchingBook,
  },
  {
    path: "/childrens-illustration",
    Component: ChildrensIllustration,
  },
  {
    path: "/social-media",
    Component: SocialMedia,
  },
  {
    path: "/case-study",
    Component: CaseStudy,
  },
  {
    path: "/about",
    Component: AboutManifesto,
  },
  {
    path: "/contact",
    Component: Contact,
  },
]);
