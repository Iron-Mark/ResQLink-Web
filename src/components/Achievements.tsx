import photo1 from "../assets/20251013_172614.jpg";
import photo2 from "../assets/photo_2025-10-14_07-26-26.jpg";
import infoTechLogo from "../assets/infotechlogo.png";

export default function AchievementSection() {
  return (
    <section className="relative isolate overflow-hidden bg-black">
      <div className="pointer-events-none absolute inset-0 flex" aria-hidden>
        <img
          className="h-full w-1/2 object-cover"
          style={{ objectPosition: "center 67%" }}
          src={photo1}
          alt=""
        />
        <img className="h-full w-1/2 object-cover object-center" src={photo2} alt="" />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-black/55" aria-hidden />
      <div className="relative z-10 flex w-full flex-col items-center justify-center gap-5 px-6 py-10 sm:gap-6 sm:px-10 sm:py-12 md:gap-8 md:px-12 md:py-14 min-h-[12rem] sm:min-h-[14rem] md:min-h-[16rem]">
        <img
          src={infoTechLogo}
          className="h-auto w-auto max-w-[min(100%,10rem)] shrink-0 object-contain object-center sm:max-w-[min(100%,13.75rem)] md:max-w-[min(100%,17.5rem)]"
          alt="InfoTech logo"
        />
        <p
          className="max-w-[min(100%,22rem)] px-2 text-center text-sm leading-relaxed font-bold text-pretty text-[#e8eeff] sm:max-w-md sm:text-base md:max-w-xl md:text-lg md:leading-snug"
        >
          Android App Development: Productivity Champion
        </p>
      </div>
    </section>
  );
}