import Link from "next/link";

const Breadcrumb = ({
  pageName,
  description,
  titleClassName,
  subtitle,
  subtitleClassName,
  style,
}: {
  pageName: string;
  description: string;
  titleClassName?: string;
  subtitle?: string;
  subtitleClassName?: string;
  style?: React.CSSProperties;
}) => {
  return (
    <>
      <section className="relative z-10 overflow-x-clip pt-28 lg:pt-[150px]">
        <div className="container">
          <div className="-mx-4 flex flex-wrap items-start">
            <div className="w-full px-4 md:w-8/12 lg:w-7/12">
              <div className="mb-6 max-w-[600px] md:mb-0 lg:mb-12">
                {subtitle ? (
                  <div
                    className={`mb-3 text-[13px] font-semibold tracking-[0.22em] text-yellow ${subtitleClassName ?? ""}`}
                    style={{ ...style, fontVariantCaps: "all-small-caps" }}
                  >
                    {subtitle}
                  </div>
                ) : null}
                <h1
                  className={`heading-bouncy-landing mb-4 pr-4 overflow-visible font-display text-[clamp(1.65rem,7vw,2.25rem)] sm:text-4xl font-normal lowercase leading-[1.15] tracking-[0.06em] text-white ${titleClassName ?? ""}`}
                >
                  {pageName}
                </h1>
                <p className="max-w-[60ch] text-sm font-normal leading-relaxed text-white/80 md:text-base">
                  {description}
                </p>
              </div>
            </div>
            <div className="w-full px-4 md:w-4/12 lg:w-5/12">
              <div className="flex items-start justify-start md:justify-end md:mt-[34px] lg:mt-[38px]">
                <ul
                  className="glass-pill inline-flex items-center rounded-full px-4 py-2 whitespace-nowrap md:justify-end"
                  style={{ fontVariantCaps: "all-small-caps" }}
                >
                  <li className="flex items-center">
                    <Link
                      href="/"
                      className="pr-1.5 text-[13px] font-medium tracking-[0.08em] text-white/70 hover:text-yellow transition-colors"
                    >
                      Home
                    </Link>
                    <span className="mr-3 block h-1.5 w-1.5 rotate-45 border-r-[1.5px] border-t-[1.5px] border-white/60" aria-hidden="true"></span>
                  </li>
                  <li
                    className="text-[13px] font-semibold tracking-[0.08em] text-yellow"
                    style={style ? { color: style.color } : undefined}
                  >
                    {pageName}
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Breadcrumb;
