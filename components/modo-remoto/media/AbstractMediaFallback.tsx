import { MODE_REMOTE_COLORS } from "@/data/modeRemoteContent";

const GRADIENTS = [
  `linear-gradient(135deg, ${MODE_REMOTE_COLORS.skyBlue}55 0%, ${MODE_REMOTE_COLORS.tropicalGreen}88 45%, ${MODE_REMOTE_COLORS.sunsetOrange}66 100%)`,
  `linear-gradient(145deg, ${MODE_REMOTE_COLORS.sunsetOrange}55 0%, ${MODE_REMOTE_COLORS.skyBlue}77 50%, ${MODE_REMOTE_COLORS.tropicalGreen}66 100%)`,
  `linear-gradient(160deg, ${MODE_REMOTE_COLORS.tropicalGreen}66 0%, ${MODE_REMOTE_COLORS.skyBlue}88 55%, ${MODE_REMOTE_COLORS.warmWhite}44 100%)`,
];

type AbstractMediaFallbackProps = {
  seed?: number;
  animate?: boolean;
};

export default function AbstractMediaFallback({
  seed = 0,
  animate = true,
}: AbstractMediaFallbackProps) {
  const gradient = GRADIENTS[seed % GRADIENTS.length];

  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0" style={{ background: gradient }} />
      {animate && (
        <>
          <div
            className="absolute -right-6 -top-6 h-28 w-28 rounded-full bg-white/20 blur-2xl motion-safe:animate-mr-float"
            style={{ animationDelay: `${seed * 0.4}s` }}
          />
          <div
            className="absolute -bottom-4 -left-4 h-20 w-20 rounded-full bg-mr-sunset-orange/25 blur-xl motion-safe:animate-mr-float"
            style={{ animationDelay: `${seed * 0.6}s`, animationDirection: "reverse" }}
          />
        </>
      )}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.35),transparent_55%)]" />
      <div className="absolute inset-4 rounded-xl border border-white/20 bg-white/5" />
    </div>
  );
}
