import { createBrowserRouter } from "react-router";
import { HomePage } from "./components/HomePage";
import { OilPaintings } from "./components/OilPaintings";
import { AIIllustrations } from "./components/AIIllustrations";
import { InteriorSketchingBook } from "./components/InteriorSketchingBook";
import { ChildrensIllustration } from "./components/ChildrensIllustration";
import { SocialMedia } from "./components/SocialMedia";
import { CaseStudy } from "./components/CaseStudy";
import { AboutManifesto } from "./components/AboutManifesto";
import { Contact } from "./components/Contact";
import { OilTest } from "./components/OilTest";
import { MZh } from "./components/MZh";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: HomePage,
  },
  {
    path: "/oil-paintings",
    Component: OilPaintings,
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
    path: "/oil-test",
    Component: OilTest,
  },
  {
    path: "/mz",
    Component: MZh,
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
