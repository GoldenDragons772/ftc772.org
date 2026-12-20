import type { CSSProperties } from "react";
import Image from "next/image";

export type RobotBounds = {
  /** Intrinsic image width in pixels. */
  naturalWidth: number;
  /** Intrinsic image height in pixels. */
  naturalHeight: number;
  /** Tight non-transparent content bounding box (left, top, right, bottom). */
  x0: number;
  y0: number;
  x1: number;
  y1: number;
  /** Visual height balance factor relative to the shared stage height. */
  heightScale: number;
};

type RobotRenderStageProps = {
  src: string;
  alt: string;
  bounds: RobotBounds;
  priority?: boolean;
  className?: string;
};

/**
 * Renders a cardless floating robot CAD image normalized to equal visual
 * height/mass across all 6 renders without modifying the source assets.
 *
 * Uses percentage-based bbox framing inside an overflow-hidden crop box while
 * applying the silhouette drop-shadow on the outer unclipped wrapper.
 */
const RobotRenderStage = ({
  src,
  alt,
  bounds,
  priority = false,
  className = "",
}: RobotRenderStageProps) => {
  const { naturalWidth, naturalHeight, x0, y0, x1, y1, heightScale } = bounds;
  const bw = x1 - x0;
  const bh = y1 - y0;
  // Preserve 2% breathing margin around anti-aliased edge pixels.
  const pad = 0.02 * Math.max(bw, bh);
  const cx0 = x0 - pad;
  const cy0 = y0 - pad;
  const cw = bw + pad * 2;
  const ch = bh + pad * 2;
  const cropAspect = cw / ch;
  // Compensate for the padding margin so visible robot height matches heightScale.
  const frameScale = heightScale * (ch / bh);

  const frameStyle: CSSProperties = {
    width: `min(100%, calc(var(--robot-stage-h) * ${(frameScale * cropAspect).toFixed(4)}))`,
    aspectRatio: `${cw.toFixed(2)} / ${ch.toFixed(2)}`,
  };

  const imgStyle: CSSProperties = {
    position: "absolute",
    width: `${((naturalWidth / cw) * 100).toFixed(4)}%`,
    height: `${((naturalHeight / ch) * 100).toFixed(4)}%`,
    left: `${((-cx0 / cw) * 100).toFixed(4)}%`,
    top: `${((-cy0 / ch) * 100).toFixed(4)}%`,
    maxWidth: "none",
    maxHeight: "none",
  };

  return (
    <div
      className={`[--robot-stage-h:clamp(220px,68vw,310px)] sm:[--robot-stage-h:340px] md:[--robot-stage-h:380px] lg:[--robot-stage-h:clamp(310px,31vw,430px)] flex w-full items-center justify-center py-2 sm:py-3 lg:py-0 ${className}`}
    >
      <div
        className="relative flex w-full items-center justify-center px-1 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.03]"
        style={{
          filter: "drop-shadow(0 24px 48px rgba(8, 6, 2, 0.72))",
        }}
      >
        <div className="relative overflow-hidden" style={frameStyle}>
          <Image
            src={src}
            alt={alt}
            width={naturalWidth}
            height={naturalHeight}
            priority={priority}
            sizes="(max-width: 991px) 92vw, 540px"
            className="pointer-events-none select-none"
            style={imgStyle}
          />
        </div>
      </div>
    </div>
  );
};

export default RobotRenderStage;
