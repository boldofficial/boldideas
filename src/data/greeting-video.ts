/**
 * The welcome video shown in the chat bubble.
 *
 * To switch it on, put the files in `public/videos/` and set `enabled: true`.
 * Record it on a phone held upright (9:16), 20 to 40 seconds, face in the
 * upper half of the frame, starting with a wave: the bubble loops the first
 * `previewSeconds` of it, muted, so those seconds should work without sound.
 */
export const greetingVideo = {
  enabled: false,

  /** Shown on the player, e.g. "Moses" and "Founder, Bold Ideas". */
  presenterName: 'Bold Ideas',
  presenterRole: 'A quick hello from the team',

  /** The full message with sound. MP4 (H.264 + AAC) plays everywhere; keep it under ~6 MB. */
  src: '/videos/greeting.mp4',
  /** Optional short muted clip for the bubble; without it the bubble loops the start of `src`. */
  previewSrc: null as string | null,
  /** How much of the start of `src` the bubble loops when there is no `previewSrc`. */
  previewSeconds: 4,
  /** Still frame for slow connections, data saver and reduced motion. */
  posterSrc: '/videos/greeting-poster.jpg' as string | null,
  /** WebVTT captions, on by default: many visitors browse with the sound off. */
  captionsSrc: '/videos/greeting.vtt' as string | null,
  /** CSS object-position for the round crop, so the face stays in the circle. */
  focus: 'center 30%',
};

export type GreetingVideo = typeof greetingVideo;
