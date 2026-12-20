const SectionTitle = ({
  title,
  paragraph,
  width = "570px",
  center,
  mb = "100px",
  titleClassName = "",
  gradientActive = false,
}: {
  title: string;
  paragraph: string;
  width?: string;
  center?: boolean;
  mb?: string;
  titleClassName?: string;
  gradientActive?: boolean;
}) => {
  return (
    <div
      className={`w-full ${center ? "mx-auto text-center" : ""}`}
      style={{ maxWidth: width, marginBottom: mb }}
    >
      <div className="relative mb-4 overflow-visible">
        <h2
          className={`font-display text-[clamp(1.38rem,2.45vw,2.4rem)] lowercase !leading-[1.18] tracking-[0.04em] transition-colors duration-500 overflow-visible pr-4 pt-0.5 pb-1 ${
            gradientActive ? "gold-shine" : "text-white"
          } ${titleClassName}`}
        >
          {title}
        </h2>
      </div>
      <p className={`max-w-[60ch] text-sm font-normal !leading-relaxed text-white/80 md:text-base ${center ? "mx-auto" : ""}`}>
        {paragraph}
      </p>
    </div>
  );
};

export default SectionTitle;
