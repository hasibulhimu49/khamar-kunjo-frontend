import { useRef, useState } from "react";
import { Play, RotateCcw } from "lucide-react";
import { useT } from "@/lib/i18n";
import { cn } from "@/lib/utils";

type Status = "idle" | "playing" | "paused" | "ended";

/** Length of /gur-video.mp4 in seconds — shown before metadata is loaded (preload="none"). */
const DEFAULT_DURATION = 39;
const POSTER = "/img/gur-video-poster.jpg";

const fmt = (s: number) => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, "0")}`;

/**
 * The patali gur reel from the Facebook page (vertical).
 * Big centred play button before the first play, on pause and at the end ("watch again");
 * native controls only once it has started, so the poster stays clean.
 */
const GurVideo = ({ className }: { className?: string }) => {
  const { t, n } = useT();
  const ref = useRef<HTMLVideoElement>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [duration, setDuration] = useState(DEFAULT_DURATION);

  const play = () => {
    const v = ref.current;
    if (!v) return;
    if (status === "ended") v.currentTime = 0;
    void v.play();
  };

  const showCover = status === "idle" || status === "ended";
  const label = status === "ended" ? t({ bn: "আবার দেখুন", en: "Watch again" }) : t({ bn: "ভিডিও দেখুন", en: "Watch the video" });

  return (
    <div className={cn("relative mx-auto w-full max-w-72 overflow-hidden sm:max-w-90 rounded-[28px] border-4 border-white bg-forest-deep shadow-pop dark:border-white/10", className)}>
      <video
        ref={ref}
        className="block aspect-[9/16] w-full object-cover"
        src="/gur-video.mp4"
        poster={POSTER}
        controls={!showCover}
        playsInline
        preload="none"
        aria-label={t({ bn: "খামার কুঞ্জের পাটালি গুড়ের ভিডিও", en: "Video of Khamar Kunjo patali gur" })}
        onLoadedMetadata={(e) => Number.isFinite(e.currentTarget.duration) && setDuration(e.currentTarget.duration)}
        onPlay={() => setStatus("playing")}
        onPause={(e) => !e.currentTarget.ended && setStatus("paused")}
        onEnded={() => setStatus("ended")}
      />

      {/* Before the first play / after the end: the whole video is one big button */}
      {showCover && (
        <button
          type="button"
          onClick={play}
          aria-label={label}
          className="group absolute inset-0 flex flex-col items-center justify-center gap-4 text-white"
        >
          {/* the clip ends on a black frame, so bring the poster back for "watch again" */}
          {status === "ended" && <img src={POSTER} alt="" className="absolute inset-0 h-full w-full object-cover" />}
          <span className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,31,18,.15)_0%,rgba(4,31,18,.35)_55%,rgba(4,31,18,.8)_100%)]" />
          <span className="relative flex size-22 items-center justify-center">
            <span className="absolute inset-0 animate-ping rounded-full bg-white/35 [animation-duration:2s]" />
            <span className="relative flex size-22 items-center justify-center rounded-full bg-white/95 text-forest shadow-[0_12px_32px_rgba(0,0,0,.35)] transition-transform duration-300 group-hover:scale-110">
              {status === "ended" ? <RotateCcw size={34} strokeWidth={2.4} /> : <Play size={36} fill="currentColor" className="ml-1.5" />}
            </span>
          </span>
          <span className="absolute inset-x-0 bottom-0 flex items-center justify-between px-5 pb-5 text-[15px] font-bold">
            <span>{label}</span>
            <span className="rounded-full bg-black/45 px-2.5 py-1 text-[13px] tabular-nums backdrop-blur">{n(fmt(duration))}</span>
          </span>
        </button>
      )}

      {/* Paused mid-way: a centred resume button, native controls stay usable below it */}
      {status === "paused" && (
        <button
          type="button"
          onClick={play}
          aria-label={t({ bn: "ভিডিও চালান", en: "Resume video" })}
          className="absolute top-1/2 left-1/2 flex size-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-forest shadow-[0_12px_32px_rgba(0,0,0,.35)] transition-transform hover:scale-110"
        >
          <Play size={32} fill="currentColor" className="ml-1" />
        </button>
      )}
    </div>
  );
};

export default GurVideo;
