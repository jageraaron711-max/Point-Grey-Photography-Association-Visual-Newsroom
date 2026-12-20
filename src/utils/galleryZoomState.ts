export interface GalleryModalState {
  articleId: string | null;
  frameIndex: number;
  zoomOpen: boolean;
}

export function clampFrameIndex(index: number, totalFrames: number): number {
  if (totalFrames <= 0) return 0;
  return Math.min(Math.max(index, 0), totalFrames - 1);
}

export function wrapFrameIndex(nextIndex: number, totalFrames: number): number {
  if (totalFrames <= 0) return 0;
  return ((nextIndex % totalFrames) + totalFrames) % totalFrames;
}

/**
 * Only reset zoomOpen when switching to a different article (or closing).
 */
export function reduceGalleryOnArticleChange(
  articleId: string | null,
  initialFrameIndex: number,
  totalFrames: number,
): GalleryModalState {
  return {
    articleId,
    frameIndex: clampFrameIndex(initialFrameIndex, totalFrames),
    zoomOpen: false,
  };
}

/**
 * Switching frames (via keyboard, click, swipe, or URL query sync)
 * MUST preserve zoomOpen so full-screen inspection stays open across frames.
 */
export function reduceGalleryOnFrameChange(
  state: GalleryModalState,
  nextIndex: number,
  totalFrames: number,
): GalleryModalState {
  return {
    ...state,
    frameIndex: wrapFrameIndex(nextIndex, totalFrames),
  };
}

/**
 * Two-stage Escape behavior:
 * - If full-screen zoom is open, first Escape exits zoom only.
 * - If full-screen zoom is closed, Escape closes the article modal.
 */
export function reduceGalleryOnEscape(state: GalleryModalState): {
  nextState: GalleryModalState;
  shouldCloseModal: boolean;
} {
  if (state.zoomOpen) {
    return {
      nextState: { ...state, zoomOpen: false },
      shouldCloseModal: false,
    };
  }
  return {
    nextState: state,
    shouldCloseModal: true,
  };
}
