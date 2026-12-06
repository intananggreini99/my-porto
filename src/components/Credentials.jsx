import data from "../data/portfolio";
import { asset, cn } from "../lib/utils";
import { Button, cardClass, Icon, IconTile, Reveal, SectionHeader } from "./ui";

const IMG = "assets/img/certificates/";

export default function Credentials({ onOpen }) {
  const n = data.achievements.length;
  const view = (doc) =>
    onOpen(doc.pages.map((p) => ({ src: asset(`${IMG}${p.src}.webp`), caption: p.caption })), 0);

  return (
    <section id="credentials" aria-labelledby="credentials-title" className="pt-24 xl:pt-30">
      <SectionHeader id="credentials-title" size="sub" lines={["Certified Skills & Academic"]} accent="Record" />
      <ul className="mt-14 grid gap-6 md:grid-cols-2">
        {data.achievements.map((a, i) => {
          const gold = a.tone === "gold";
          return (
            <Reveal
              as="li"
              key={a.title}
              className={cn(
                cardClass,
                "flex flex-col bg-linear-160 to-white/[0.035]",
                gold ? "border-gold-400/25 from-gold-400/15" : "border-blue-400/25 from-blue-600/20",
                n % 2 === 1 && i === n - 1 && "md:col-span-2",
              )}
            >
              <div className="flex items-center justify-between gap-3">
                <span className={cn("inline-flex items-center gap-2 text-[15px] font-semibold", gold ? "text-gold-400" : "text-blue-400")}>
                  <Icon id={a.icon} className="text-lg" />{a.tag}
                </span>
                <span className={cn("font-accent text-[22px] leading-none font-semibold italic", gold ? "text-gold-400" : "text-blue-200")}>{a.year}</span>
              </div>
              <p className="mt-[18px] leading-[1.7] text-muted">{a.text}</p>
              {a.doc && (
                <div className="mt-5 flex flex-wrap gap-2.5 sm:gap-3">
                  <Button as="button" type="button" variant="ghost" size="sm" className="px-4 sm:px-5" onClick={() => view(a.doc)}>
                    View certificate <Icon id="i-images" />
                  </Button>
                  <Button href={asset(a.doc.pdf)} download variant="ghost" size="sm" className="px-4 sm:px-5" aria-label={`Download PDF: ${a.title}`}>
                    PDF <Icon id="i-download" />
                  </Button>
                </div>
              )}
              <div className="mt-auto flex items-center gap-3.5 pt-[22px]">
                <IconTile icon={a.icon} tone={gold ? "gold" : "blue"} className="size-12 rounded-full" />
                <div className="min-w-0">
                  <h3 className="text-lg leading-snug font-semibold md:text-[19px]">{a.title}</h3>
                  <span className="mt-0.5 block text-sm text-muted">{a.org}</span>
                </div>
              </div>
            </Reveal>
          );
        })}
      </ul>
    </section>
  );
}
