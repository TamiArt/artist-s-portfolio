import type { CSSProperties } from "react";
import { motion } from "motion/react";
import { useNavigate } from "react-router";
import { NavigationControls } from "../../app/components/NavigationControls";
import riverHouse from "../../assets/river_house_framed.jpg";
import winterChurch from "../../assets/winter_church_framed.jpg";
import mysteriousWoman from "../../assets/theMusteriousWoman.jpg";
import bottles from "../../assets/bottles.jpg";
import autumnCoffee from "../../assets/autumn_coffee.jpg";

type PaintingCardProps = {
  image: string;
  alt: string;
  wrapperStyle: CSSProperties;
  frameStyle: CSSProperties;
  lampOffset?: string;
  aspectRatio?: string;
  shadowStyle?: CSSProperties;
  delay?: number;
};

function PaintingCard({
  image,
  alt,
  wrapperStyle,
  frameStyle,
  lampOffset = "5.1rem",
  aspectRatio = "1 / 1",
  shadowStyle,
  delay = 0,
}: PaintingCardProps) {
  return (
    <motion.div
      className="absolute"
      style={wrapperStyle}
      initial={{ opacity: 0, y: 22 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.75, delay }}
    >
      <div
        className="absolute left-1/2 top-0 z-10 -translate-x-1/2"
        style={{ transform: `translate(-50%, -${lampOffset})` }}
      >
        <div className="absolute left-1/2 top-0 h-[4.2rem] w-px -translate-x-1/2 bg-[#352f29]" />
        <div className="absolute left-1/2 top-[4rem] h-[0.85rem] w-[0.85rem] -translate-x-1/2 rounded-full bg-[#ffe7bd] shadow-[0_0_12px_rgba(255,224,181,0.8)]" />
        <div className="absolute left-1/2 top-[3.45rem] h-[0.9rem] w-[1.25rem] -translate-x-1/2 rounded-b-full bg-[#28211c]" />
        <div className="absolute left-1/2 top-[4rem] h-[8rem] w-[10rem] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_top,rgba(255,225,188,0.32),rgba(255,225,188,0.12)_30%,rgba(255,225,188,0.03)_55%,transparent_76%)] blur-xl" />
      </div>

      <div
        className="absolute inset-[4%] rounded-[1rem] bg-black/20 blur-2xl"
        style={shadowStyle}
      />

      <div className="relative z-20" style={{ ...frameStyle, transformStyle: "preserve-3d" }}>
        <div className="absolute inset-[-0.85rem] rounded-[1.1rem] bg-black/8 blur-xl" />
        <div className="absolute inset-[-0.25rem] rounded-[0.55rem] bg-[#3c2f28]" />
        <div className="relative overflow-hidden rounded-[0.15rem] border-[0.55rem] border-[#4b3a30] bg-[#36271f] shadow-[0_20px_34px_rgba(0,0,0,0.24)]">
          <div className="relative" style={{ aspectRatio }}>
            <img
              src={image}
              alt={alt}
              className="h-full w-full object-cover [filter:brightness(0.98)_contrast(1.03)_saturate(0.88)]"
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function MasloTestPage() {
  const navigate = useNavigate();

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#5a524b] text-white">
      <NavigationControls onBack={() => navigate("/")} onHome={() => navigate("/")} />

      <div className="pointer-events-none absolute inset-x-0 top-0 z-30 flex justify-center px-6 pt-8 md:pt-10">
        <div className="rounded-full border border-white/10 bg-black/15 px-6 py-3 backdrop-blur-md">
          <p className="text-center text-[0.68rem] uppercase tracking-[0.38em] text-white/55">
            Oil Test
          </p>
          <h1 className="mt-1 text-center text-lg font-light tracking-[0.2em] text-white md:text-2xl">
            Cave Gallery
          </h1>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-30 flex justify-center px-6 pb-6 md:pb-8">
        <p className="rounded-full border border-white/10 bg-black/12 px-4 py-2 text-[0.65rem] uppercase tracking-[0.28em] text-white/45 backdrop-blur-md">
          immersive oil paintings installation
        </p>
      </div>

      <div className="relative z-10 mx-auto flex min-h-screen max-w-[100rem] flex-col justify-center px-4 pb-10 pt-28 sm:px-8 md:px-12">
        <motion.div
          className="relative mx-auto w-full max-w-[78rem] overflow-hidden rounded-[2.4rem] shadow-[0_35px_80px_rgba(0,0,0,0.25)]"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
        >
          <div className="relative aspect-[1.93/1] overflow-hidden bg-[#605850]">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_18%,rgba(255,244,227,0.32),transparent_20%),linear-gradient(180deg,#746c64_0%,#5f5750_52%,#4d4640_100%)]" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_100%,rgba(0,0,0,0.18),transparent_42%)]" />

            <div className="absolute -left-[12%] top-[2%] h-[94%] w-[44%] rounded-[56%_26%_16%_8%/56%_28%_20%_10%] bg-[#6d655d] shadow-[inset_-35px_0_55px_rgba(0,0,0,0.18)]" />
            <div className="absolute -right-[12%] top-[2%] h-[94%] w-[44%] rounded-[26%_56%_8%_16%/28%_56%_10%_20%] bg-[#6d655d] shadow-[inset_35px_0_55px_rgba(0,0,0,0.18)]" />

            <div className="absolute left-1/2 top-[4%] h-[92%] w-[58%] -translate-x-1/2 rounded-[44%_44%_36%_36%/30%_30%_56%_56%] bg-[#655d55] shadow-[inset_0_22px_40px_rgba(255,255,255,0.08),inset_0_-30px_70px_rgba(0,0,0,0.16)]" />
            <div className="absolute left-1/2 top-[16%] h-[66%] w-[38%] -translate-x-1/2 rounded-[44%_44%_40%_40%/30%_30%_58%_58%] bg-[#555049]" />

            <div className="absolute left-[25.5%] top-[27%] h-[42%] w-[14.5%] rounded-[42%_42%_38%_38%/32%_32%_58%_58%] bg-[#5c554e]" />
            <div className="absolute left-[28.2%] top-[33%] h-[28%] w-[9%] rounded-[42%_42%_38%_38%/32%_32%_58%_58%] bg-[#4d4741]" />
            <div className="absolute right-[25.5%] top-[29%] h-[40%] w-[14%] rounded-[42%_42%_38%_38%/32%_32%_58%_58%] bg-[#5c554e]" />
            <div className="absolute right-[28%] top-[35%] h-[26%] w-[8.5%] rounded-[42%_42%_38%_38%/32%_32%_58%_58%] bg-[#4d4741]" />

            <div className="absolute left-1/2 top-[13%] h-[15%] w-[26%] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.18),transparent_70%)] blur-2xl" />
            <div className="absolute left-1/2 top-[40%] h-[36%] w-[34%] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,230,198,0.2),transparent_70%)] blur-3xl" />

            <div className="absolute inset-x-0 bottom-0 h-[28%] bg-[radial-gradient(ellipse_at_50%_0%,rgba(255,240,220,0.16),transparent_24%),linear-gradient(180deg,#726961_0%,#5a534d_100%)]" />

            <div className="absolute left-[1.5%] bottom-[8%] h-[12.5%] w-[25%] rounded-[72%_28%_22%_10%/68%_34%_22%_10%] bg-[#7a7269] shadow-[inset_0_14px_18px_rgba(255,255,255,0.08),0_16px_20px_rgba(0,0,0,0.12)]" />
            <div className="absolute right-[1.5%] bottom-[8%] h-[12.5%] w-[25%] rounded-[28%_72%_10%_22%/34%_68%_10%_22%] bg-[#7a7269] shadow-[inset_0_14px_18px_rgba(255,255,255,0.08),0_16px_20px_rgba(0,0,0,0.12)]" />
            <div className="absolute left-1/2 bottom-[20%] h-[6.5%] w-[15%] -translate-x-1/2 rounded-[999px] bg-[#7b736b] shadow-[inset_0_10px_14px_rgba(255,255,255,0.08)]" />

            <PaintingCard
              image={mysteriousWoman}
              alt="Front left painting"
              wrapperStyle={{ left: "9%", top: "21.5%", width: "19.5%", zIndex: 20 }}
              frameStyle={{ transform: "perspective(1200px) rotateY(18deg)" }}
              shadowStyle={{ transform: "translate(8%, 12%) scale(0.92)", background: "rgba(0,0,0,0.18)" }}
              delay={0.1}
            />

            <PaintingCard
              image={winterChurch}
              alt="Front right painting"
              wrapperStyle={{ right: "9%", top: "21.5%", width: "19.5%", zIndex: 20 }}
              frameStyle={{ transform: "perspective(1200px) rotateY(-18deg)" }}
              shadowStyle={{ transform: "translate(-8%, 12%) scale(0.92)", background: "rgba(0,0,0,0.18)" }}
              delay={0.18}
            />

            <PaintingCard
              image={autumnCoffee}
              alt="Rear left painting"
              wrapperStyle={{ left: "30.6%", top: "33.5%", width: "8.8%", zIndex: 16 }}
              frameStyle={{ transform: "perspective(1000px) rotateY(8deg)" }}
              aspectRatio="0.8 / 1"
              lampOffset="4.5rem"
              shadowStyle={{ transform: "translate(10%, 16%) scale(0.9)", background: "rgba(0,0,0,0.14)" }}
              delay={0.24}
            />

            <PaintingCard
              image={riverHouse}
              alt="Rear center painting"
              wrapperStyle={{ left: "44.3%", top: "31.5%", width: "11.8%", zIndex: 17 }}
              frameStyle={{ transform: "perspective(1000px) rotateY(0deg)" }}
              aspectRatio="1 / 1.05"
              lampOffset="4.25rem"
              shadowStyle={{ transform: "translate(0%, 16%) scale(0.9)", background: "rgba(0,0,0,0.14)" }}
              delay={0.3}
            />

            <PaintingCard
              image={bottles}
              alt="Rear right painting"
              wrapperStyle={{ right: "29.8%", top: "35%", width: "8.8%", zIndex: 16 }}
              frameStyle={{ transform: "perspective(1000px) rotateY(-8deg)" }}
              aspectRatio="1 / 0.92"
              lampOffset="4.5rem"
              shadowStyle={{ transform: "translate(-10%, 16%) scale(0.9)", background: "rgba(0,0,0,0.14)" }}
              delay={0.36}
            />
          </div>
        </motion.div>
      </div>
    </div>
  );
}
