import { useEffect, useRef } from 'react';

const FRAME_COUNT = 245;
const CACHE_RADIUS = 5;

export function FlightSequence() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d', { alpha: false });

    if (!canvas || !context) {
      console.error('Unable to initialize the flight sequence canvas.');
      return;
    }

    const cache = new Map<number, ImageBitmap>();
    const pending = new Map<number, Promise<ImageBitmap | undefined>>();
    const controllers = new Map<number, AbortController>();
    let targetFrame = 0;
    let currentFrame = 0;
    let animationRequest = 0;
    let lastRequestedCenter = -1;
    let lastDrawnFrame = -1;
    let scrollDirection = 1;
    let hasInitialFrame = false;
    let isDisposed = false;

    const drawFrame = (frameIndex: number) => {
      const bitmap = cache.get(frameIndex);
      if (!bitmap) {
        void requestFrame(frameIndex);
        return;
      }

      const width = bitmap.width * Math.max(
        canvas.width / bitmap.width,
        canvas.height / bitmap.height
      );
      const height = bitmap.height * Math.max(
        canvas.width / bitmap.width,
        canvas.height / bitmap.height
      );

      context.clearRect(0, 0, canvas.width, canvas.height);
      context.drawImage(
        bitmap,
        (canvas.width - width) / 2,
        (canvas.height - height) / 2,
        width,
        height
      );
      lastDrawnFrame = frameIndex;
    };

    const trimCache = (center: number) => {
      for (const [index, bitmap] of cache) {
        if (Math.abs(index - center) > CACHE_RADIUS) {
          bitmap.close();
          cache.delete(index);
        }
      }

      for (const [index, controller] of controllers) {
        if (Math.abs(index - center) > CACHE_RADIUS) {
          controller.abort();
          controllers.delete(index);
          pending.delete(index);
        }
      }
    };

    function requestFrame(index: number): Promise<ImageBitmap | undefined> {
      const frameIndex = Math.max(0, Math.min(FRAME_COUNT - 1, index));
      const cached = cache.get(frameIndex);
      if (cached) return Promise.resolve(cached);

      const activeRequest = pending.get(frameIndex);
      if (activeRequest) return activeRequest;

      const controller = new AbortController();
      controllers.set(frameIndex, controller);

      const request = fetch(
        `/flight-frames/ezgif-frame-${String(frameIndex + 1).padStart(3, '0')}.jpg`,
        { signal: controller.signal }
      )
        .then((response) => {
          if (!response.ok) {
            throw new Error(`Frame request failed with status ${response.status}`);
          }
          return response.blob();
        })
        .then((blob) => createImageBitmap(blob))
        .then((bitmap) => {
          if (isDisposed) {
            bitmap.close();
            return undefined;
          }

          cache.set(frameIndex, bitmap);
          trimCache(Math.round(targetFrame));
          if (Math.round(currentFrame) === frameIndex) drawFrame(frameIndex);
          return bitmap;
        })
        .catch((error: unknown) => {
          if (!(error instanceof DOMException && error.name === 'AbortError')) {
            console.error(`Unable to load flight frame ${frameIndex + 1}.`, error);
          }
          return undefined;
        })
        .finally(() => {
          if (pending.get(frameIndex) === request) pending.delete(frameIndex);
          if (controllers.get(frameIndex) === controller) {
            controllers.delete(frameIndex);
          }
        });

      pending.set(frameIndex, request);
      return request;
    }

    const requestNeighborhood = (center: number, direction: number) => {
      trimCache(center);
      const offsets = direction < 0 ? [0, -1, -2, 1] : [0, 1, 2, -1];
      for (const offset of offsets) {
        const index = center + offset;
        if (index >= 0 && index < FRAME_COUNT) void requestFrame(index);
      }
    };

    const resizeCanvas = () => {
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
      const width = window.innerWidth || document.documentElement.clientWidth;
      const height = window.innerHeight || document.documentElement.clientHeight;
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      drawFrame(Math.round(currentFrame));
    };

    const animate = () => {
      animationRequest = 0;
      const difference = targetFrame - currentFrame;

      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        currentFrame = targetFrame;
      } else {
        currentFrame += Math.sign(difference) * Math.min(
          Math.abs(difference),
          Math.max(0.2, Math.abs(difference) * 0.24)
        );
      }

      const frameIndex = Math.round(currentFrame);
      if (frameIndex !== lastRequestedCenter) {
        lastRequestedCenter = frameIndex;
        requestNeighborhood(frameIndex, scrollDirection);
      }
      if (frameIndex !== lastDrawnFrame) drawFrame(frameIndex);

      if (Math.abs(targetFrame - currentFrame) > 0.05) {
        animationRequest = window.requestAnimationFrame(animate);
      }
    };

    const updateTarget = () => {
      const scrollRange = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollRange > 0 ? window.scrollY / scrollRange : 0;
      const nextTarget = Math.max(
        0,
        Math.min(FRAME_COUNT - 1, progress * (FRAME_COUNT - 1))
      );
      if (nextTarget !== targetFrame) {
        scrollDirection = Math.sign(nextTarget - targetFrame);
        targetFrame = nextTarget;
      }

      if (!hasInitialFrame) {
        currentFrame = targetFrame;
        lastRequestedCenter = Math.round(currentFrame);
        hasInitialFrame = true;
        requestNeighborhood(lastRequestedCenter, scrollDirection);
        drawFrame(lastRequestedCenter);
        return;
      }

      if (!animationRequest) {
        animationRequest = window.requestAnimationFrame(animate);
      }
    };

    window.addEventListener('scroll', updateTarget, { passive: true });
    window.addEventListener('resize', resizeCanvas);
    window.addEventListener('resize', updateTarget);
    window.addEventListener('orientationchange', resizeCanvas);
    window.visualViewport?.addEventListener('resize', resizeCanvas);
    updateTarget();
    resizeCanvas();

    return () => {
      isDisposed = true;
      window.cancelAnimationFrame(animationRequest);
      window.removeEventListener('scroll', updateTarget);
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('resize', updateTarget);
      window.removeEventListener('orientationchange', resizeCanvas);
      window.visualViewport?.removeEventListener('resize', resizeCanvas);
      for (const controller of controllers.values()) controller.abort();
      for (const bitmap of cache.values()) bitmap.close();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-[100dvh] w-full min-w-full min-h-[100dvh] object-cover"
    />
  );
}
