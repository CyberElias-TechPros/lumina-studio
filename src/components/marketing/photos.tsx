import Image from "next/image";
import type { LucideIcon } from "lucide-react";
import {
  BarChart3,
  Briefcase,
  Calendar,
  Camera,
  Clapperboard,
  FileSpreadsheet,
  Globe,
  GraduationCap,
  Headset,
  Keyboard,
  Monitor,
  Network,
  Palette,
  Share2,
  Shield,
  Smartphone,
  Sparkles,
  Video,
  Wrench,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  campusPhotos,
  courseIconName,
  coursePhotoSrc,
  type CampusPhotoId,
  type CourseIconName,
} from "@/data/academy/media";

const ICONS: Record<CourseIconName, LucideIcon> = {
  office: FileSpreadsheet,
  keyboard: Keyboard,
  design: Palette,
  web: Monitor,
  code: Monitor,
  chart: BarChart3,
  share: Share2,
  table: FileSpreadsheet,
  wrench: Wrench,
  shield: Shield,
  briefcase: Briefcase,
  video: Video,
  teach: GraduationCap,
  calendar: Calendar,
  spark: Sparkles,
  phone: Smartphone,
  camera: Camera,
  film: Clapperboard,
  globe: Globe,
  network: Network,
  headset: Headset,
};

/**
 * Split a caller's class string into the part that sizes the frame (`aspect-*`,
 * `relative`, `absolute`) and the part that styles the image (`object-*`).
 *
 * `next/image` with `fill` is absolutely positioned, so an `aspect-ratio` on the
 * image itself does nothing — it has to sit on the box the image fills.
 */
function splitFrameClasses(className?: string): [string, string] {
  if (!className) return ["", ""];
  const frame: string[] = [];
  const visual: string[] = [];
  for (const token of className.split(/\s+/).filter(Boolean)) {
    if (
      /^(?:[a-z-]+:)*(?:aspect-|relative$|absolute$|inset-|size-full$|h-full$|w-full$)/.test(token)
    ) {
      frame.push(token);
    } else {
      visual.push(token);
    }
  }
  return [frame.join(" "), visual.join(" ")];
}

export function CampusImg({
  id,
  className,
  eager = false,
}: {
  id: CampusPhotoId;
  className?: string;
  eager?: boolean;
}) {
  const photo = campusPhotos[id];
  /*
   * `next/image` rather than `<img>`: it serves a width-matched AVIF/WebP and
   * reserves the box, so these shots stop shifting the layout as they arrive.
   *
   * The sizing trick matters. Callers pass the frame as `aspect-[…]` on this
   * component (a plain `<figure>` around it has no height of its own), while a
   * couple of callers already provide the aspect on their own parent. `fill`
   * cannot satisfy both: it is absolutely positioned, so the aspect has to be on
   * an ancestor. So the class string is split — `aspect-*` and `relative` go on
   * the wrapper that establishes the box, and only the visual classes go on the
   * image itself. Without this the photo renders at zero height.
   */
  const [frame, visual] = splitFrameClasses(className);
  return (
    <span className={cn("relative block h-full w-full", frame)}>
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 640px"
        className={cn("object-cover", visual)}
        priority={eager}
        loading={eager ? undefined : "lazy"}
      />
    </span>
  );
}

export function CourseCover({
  slug,
  className,
}: {
  slug: string;
  title?: string;
  className?: string;
}) {
  const photo = coursePhotoSrc(slug);
  if (photo) {
    const [frame, visual] = splitFrameClasses(className);
    return (
      <span className={cn("relative block h-full w-full", frame)}>
        <Image
          src={photo}
          alt=""
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 420px"
          className={cn("object-cover", visual)}
          loading="lazy"
        />
      </span>
    );
  }
  const Icon = ICONS[courseIconName(slug)];
  return (
    <div
      className={cn("bg-muted flex h-full w-full items-center justify-center", className)}
      aria-hidden="true"
    >
      <Icon className="text-primary size-9" strokeWidth={1.4} />
    </div>
  );
}

export function CourseIcon({ slug, className }: { slug: string; className?: string }) {
  const Icon = ICONS[courseIconName(slug)];
  return <Icon className={cn("size-4", className)} strokeWidth={1.6} aria-hidden="true" />;
}
