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
   * `next/image` rather than `<img>`: it reserves the box from the intrinsic
   * dimensions the build knows, so these campus shots stop shifting the layout
   * as they arrive, and it serves a width-matched AVIF/WebP. `fill` because every
   * caller sizes the frame with an `aspect-[…]` utility — the parent must be
   * `relative`, which the callers already are.
   */
  return (
    <span className="relative block h-full w-full">
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 640px"
        className={cn("object-cover", className)}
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
    return (
      <span className="relative block h-full w-full">
        <Image
          src={photo}
          alt=""
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 420px"
          className={cn("object-cover", className)}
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
