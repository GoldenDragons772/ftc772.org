import Botsune1 from "@/components/Robots/Botsune1";
import Spike from "@/components/Robots/Spike";
import Clanky from "@/components/Robots/Clanky";
import GilesCorey from "@/components/Robots/GilesCorey";
import Hydra from "@/components/Robots/Hydra";
import Viper from "@/components/Robots/Viper";
import Breadcrumb from "@/components/Common/Breadcrumb";

import { Metadata } from "next";
import Botsune2 from "@/components/Robots/Botsune2";
import ScrollReset from "@/components/Common/ScrollReset";

export const metadata: Metadata = {
  title: "Robots",
  description: "Explore FTC 772 Golden Dragons competition robots, junior bots, CAD specs, and competition history.",
  alternates: { canonical: "/robot/" },
  openGraph: {
    title: "Robots | FTC 772 Golden Dragons",
    description: "Explore FTC 772 Golden Dragons competition robots, junior bots, CAD specs, and competition history.",
    url: "/robot/",
    images: [{ url: "/images/og-preview.png", width: 1200, height: 630, alt: "FTC 772 Golden Dragons" }],
  },
};

const AboutPage = () => {
  return (


    <div className="relative overflow-x-clip bg-transparent">
      <ScrollReset />
      <div className="relative z-10">
        <Breadcrumb
          pageName="Our Robots"
          description="Our competition robots from 2023-24 onward — specs, event results, and subsystem highlights."
          subtitle="Built for competition"
          subtitleClassName="subhead-sc normal-case text-[13px] font-semibold tracking-[0.18em] text-yellow"
        />
        <Spike />
        <Botsune2 />
        <Botsune1 />
        <Clanky />
        <Hydra />
        <Viper />
        <GilesCorey />
      </div>
    </div>
  );
};

export default AboutPage;
