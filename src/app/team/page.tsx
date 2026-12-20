import Breadcrumb from "@/components/Common/Breadcrumb";
import Team from "@/components/Team";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Team",
  description: "Meet the students, captains, alumni, and mentors of FTC 772 Golden Dragons.",
  alternates: { canonical: "/team/" },
  openGraph: {
    title: "Team | FTC 772 Golden Dragons",
    description: "Meet the students, captains, alumni, and mentors of FTC 772 Golden Dragons.",
    url: "/team/",
    images: [{ url: "/images/og-preview.png", width: 1200, height: 630, alt: "FTC 772 Golden Dragons" }],
  },
};

const TeamPage = () => {
  return (
    <>
      <div className="relative overflow-x-clip bg-transparent">
        <div className="relative z-10">
          <Breadcrumb
            pageName="Meet the Team"
            description="Dedicated students from the South Carolina Governor's School for Science and Mathematics, backed by alumni and mentors."
            subtitle="The people behind the robot"
            subtitleClassName="text-[11px] sm:text-xs text-yellow font-semibold normal-case [font-variant-caps:all-small-caps] tracking-[0.22em] sm:tracking-[0.28em]"
          />
          <Team />
        </div>
      </div>
    </>
  );
};

export default TeamPage;
