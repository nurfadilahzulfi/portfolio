export type Headline = { lead: string; emphasis: string };

// The one italic word a home page headline leans on. One word only, so it reads
// as emphasis rather than as a second typeface; its full stop goes with it.
export function Emphasis({ children }: { children: React.ReactNode }) {
  // nowrap keeps a short phrase like "52 milidetik." on one line.
  return <em className="font-serif font-normal tracking-normal whitespace-nowrap text-dawn italic">{children}</em>;
}

export function HeadlineText({ headline }: { headline: Headline }) {
  return (
    <>
      {headline.lead} <Emphasis>{headline.emphasis}</Emphasis>
    </>
  );
}
