type QuickFact = {
  label: string;
  value: string;
};

type ScheduleItem = {
  title: string;
  detail: string;
};

type RobotInfoBoxProps = {
  quickFacts: QuickFact[];
  schedule: ScheduleItem[];
  abilities: string[];
  emptyScheduleLabel?: string;
};

const RobotInfoBox = ({
  quickFacts,
  schedule,
  abilities,
  emptyScheduleLabel = "No competition history",
}: RobotInfoBoxProps) => {
  return (
    <div className="font-sans">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
        <div className="min-w-0">
          <h3 className="subhead-sc mb-3 text-[13px] font-semibold tracking-[0.14em] text-yellow">
            Quick Facts
          </h3>
          <div className="space-y-2.5">
            {quickFacts.map((fact) => (
              <div key={fact.label} className="flex items-start gap-2.5">
                <span className="subhead-sc inline-flex min-w-[4.5rem] shrink-0 items-center justify-center rounded-sm bg-yellow px-2 py-0.5 text-[11px] font-semibold tracking-[0.1em] text-black">
                  {fact.label}
                </span>
                <span className="min-w-0 text-sm leading-snug text-white/85">
                  {fact.value}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="min-w-0">
          <h3 className="subhead-sc mb-3 text-[13px] font-semibold tracking-[0.14em] text-yellow">
            Competition History
          </h3>
          {schedule.length > 0 ? (
            <div className="space-y-3">
              {schedule.map((item) => (
                <div key={item.title} className="flex flex-col items-start gap-1">
                  <span className="subhead-sc inline-flex max-w-full items-center rounded-lg border border-white/40 metallic-yellow px-3 py-1 text-[11px] font-bold leading-snug tracking-[0.1em] text-black shadow-[0_2px_10px_rgba(255,186,36,0.22)]">
                    {item.title}
                  </span>
                  <span className="text-[13px] leading-relaxed text-white/80">
                    {item.detail}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm leading-relaxed text-white/65">
              {emptyScheduleLabel}
            </p>
          )}
        </div>
      </div>

      <div className="mt-6 border-t border-white/10 pt-5">
        <h3 className="subhead-sc mb-3 text-[13px] font-semibold tracking-[0.14em] text-yellow">
          Robot Abilities
        </h3>
        <ul className="max-w-[60ch] space-y-2 text-sm leading-relaxed text-white/85">
          {abilities.map((ability) => (
            <li key={ability} className="flex items-start gap-2.5">
              <span className="mt-[0.55em] h-1.5 w-1.5 shrink-0 rounded-full bg-yellow" />
              <span>{ability}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default RobotInfoBox;
