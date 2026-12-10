import photo1 from "../assets/20251013_172614.jpg";
import photo2 from "../assets/photo_2025-10-14_07-26-26.jpg";
import infoTechLogo from "../assets/infotechlogo.png";

export default function AchievementSection() {
  return (
    <div className="relative overflow-hidden bg-black" style={{ height: "clamp(14rem, 22vw, 32rem)" }}>
      <div className="absolute inset-0 flex">
        <img className="h-full w-1/2 object-cover" style={{ objectPosition: "center 67%" }} src={photo1} alt="" />
        <img className="h-full w-1/2 object-cover object-center" src={photo2} alt="" />
      </div>
      <div className="absolute inset-0 bg-black/55" />
      <div className="relative z-10 flex h-full w-full flex-col items-center justify-center gap-2 px-4 sm:gap-3">
        <img
          src={infoTechLogo}
          className="h-auto w-full max-w-[160px] object-contain object-center sm:max-w-[220px] md:max-w-[280px]"
          alt="InfoTech logo"
        />
        <span
          className="max-w-xs bg-clip-text text-center text-sm font-bold text-transparent sm:max-w-sm sm:text-base md:max-w-none md:text-lg"
          style={{ backgroundImage: "linear-gradient(to right, #fefdf5, #e0eaff)" }}
        >
          Android App Development: Productivity Champion
        </span>
      </div>
    </div>
  );
}
