import { IntroFilm } from "@/components/ui/intro-film";
import { Reveal } from "@/components/ui/motion";
import { film } from "@/lib/content";
import { getIntroVideo } from "@/lib/intro-video";

/** Carries on the dark ground of the section above, and the ID section folds over its end. */
export function Film() {
  return (
    <section
      id="film"
      data-nav="how-it-works"
      className="relative isolate overflow-hidden bg-navy-deep pb-[calc(var(--fold)+3rem)] pt-10 text-white lg:pt-12"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(48%_58%_at_66%_52%,rgb(58_130_214/0.42),transparent_75%)] max-lg:bg-[radial-gradient(90%_40%_at_50%_58%,rgb(58_130_214/0.42),transparent_75%)]"
      />
      <div className="wrap">
        <IntroFilm src={getIntroVideo()} label={film.videoLabel}>
          <Reveal>
            <p className="eyebrow">{film.eyebrow}</p>
            <h2 className="display mt-4 text-[clamp(2.5rem,3.9vw,4.7rem)]">{film.title}</h2>
            <p className="mt-5 max-w-[27rem] text-lg">{film.body}</p>
          </Reveal>
        </IntroFilm>
      </div>
    </section>
  );
}
