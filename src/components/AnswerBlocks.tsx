import { RiArrowDownSLine } from "@remixicon/react";

export interface AnswerItem {
  question: string;
  answer: string;
}

export function AnswerBlocks({
  heading,
  subheading,
  items,
  id,
}: {
  heading: string;
  subheading?: string;
  items: AnswerItem[];
  id?: string;
}) {
  return (
    <section
      id={id}
      aria-labelledby={id ? `${id}-heading` : undefined}
      className="border-t border-rule bg-paper py-14 sm:py-20"
    >
      <div className="mx-auto grid max-w-[1440px] items-start gap-8 px-4 sm:px-6 lg:grid-cols-[1fr_2fr] lg:gap-16 lg:px-8">
        <div className="max-w-[58ch]">
          <h2
            id={id ? `${id}-heading` : undefined}
            data-aos="ink-title"
            className="text-2xl font-bold tracking-[-0.025em] text-ink sm:text-[34px]"
          >
            {heading}
          </h2>
          {subheading && (
            <p className="mt-2.5 text-[15px] leading-relaxed text-ink-2">
              {subheading}
            </p>
          )}
        </div>

        <div className="border-t border-rule">
          {items.map((item) => (
            <details key={item.question} className="group border-b border-rule">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-base font-semibold leading-snug text-ink transition-colors hover:text-violet sm:text-[17px] [&::-webkit-details-marker]:hidden">
                {item.question}
                <RiArrowDownSLine
                  aria-hidden="true"
                  size={22}
                  className="shrink-0 text-violet transition-transform duration-200 group-open:rotate-180"
                />
              </summary>
              <p className="max-w-[75ch] pb-5 text-[14.5px] leading-relaxed text-ink-2 sm:pr-10">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
