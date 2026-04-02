export interface LiveAnchorMediaProps {
  /** Still frame / poster (mock) or poster for a future <video> */
  posterSrc: string;
  anchorName?: string;
  clipInfo?: string;
  /** Progress bar width 0–100 */
  progressPct?: number;
  /**
   * When set, renders a live <video> element; otherwise a still <img> is used (mock).
   * Swap in a stream URL later without changing the shell.
   */
  videoSrc?: string | null;
  /** When `videoSrc` is set, controls mute state */
  muted?: boolean;
  onMutedChange?: (muted: boolean) => void;
}

const DEFAULT_ANCHOR = 'P&D LIVE ANCHOR';
const DEFAULT_CLIP = 'Newsroom Command · Live Broadcast';

/**
 * Live news anchor block: video or image mock, ON AIR chrome, optional mute, progress, lower-third text.
 */
export function LiveAnchorMedia({
  posterSrc,
  anchorName = DEFAULT_ANCHOR,
  clipInfo = DEFAULT_CLIP,
  progressPct = 35,
  videoSrc = null,
  muted = true,
  onMutedChange,
}: LiveAnchorMediaProps) {
  const isVideo = Boolean(videoSrc);

  return (
    <div className="ln-video-wrap">
      {isVideo ? (
        <video
          id="lnVideo"
          className="ln-anchor-media-el"
          playsInline
          autoPlay
          muted={muted}
          loop
          poster={posterSrc}
          src={videoSrc ?? undefined}
        />
      ) : (
        <img
          id="lnVideo"
          className="ln-anchor-media-el"
          src={posterSrc}
          alt=""
          decoding="async"
        />
      )}
      <div className="ln-video-live-badge">
        <span className="dot" /> ON AIR
      </div>
      {isVideo ? (
        <button
          type="button"
          id="lnMuteBtn"
          className="ln-mute-btn"
          title="Toggle sound"
          aria-label={muted ? 'Unmute audio' : 'Mute audio'}
          onClick={() => onMutedChange?.(!muted)}
        >
          {muted ? '🔇' : '🔊'}
        </button>
      ) : (
        <button
          type="button"
          id="lnMuteBtn"
          className="ln-mute-btn"
          title="Still image mock — no audio"
          disabled
          style={{ opacity: 0.45, cursor: 'not-allowed' }}
        >
          🔇
        </button>
      )}
      <div
        className="ln-video-progress"
        id="lnVideoProgress"
        style={{ width: `${Math.min(100, Math.max(0, progressPct))}%` }}
      />
      <div className="ln-video-overlay">
        <div className="ln-video-anchor-name" id="lnVideoAnchorName">
          {anchorName}
        </div>
        <div className="ln-video-clip-info" id="lnVideoClipInfo">
          {clipInfo}
        </div>
      </div>
    </div>
  );
}
