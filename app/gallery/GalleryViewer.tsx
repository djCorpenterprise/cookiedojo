'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

type GalleryPhoto = { src: string; alt: string; label: string; width?: number; height?: number };

export default function GalleryViewer({ photos }: { photos: GalleryPhoto[] }) {
  const [active, setActive] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const isOpen = active !== null;
  const photo = photos[active ?? 0];

  useEffect(() => {
    if (!isOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = previous; };
  }, [isOpen]);

  function open(index: number, button: HTMLButtonElement) {
    const target = dialog.current;
    if (!target || target.open) return;
    opener.current = button;
    setActive(index);
    target.showModal();
  }

  function step(delta: number) {
    setActive(index => index === null ? null : (index + delta + photos.length) % photos.length);
  }

  if (!photo) return null;

  return (
    <>
      <p className="mb-5 text-center text-sm text-espresso/70">
        Tap or click any photo for a closer look.
      </p>
      <div className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
        {photos.map((image, index) => (
          <button
            key={image.src}
            type="button"
            aria-label={`Enlarge ${image.label}`}
            aria-haspopup="dialog"
            onClick={event => open(index, event.currentTarget)}
            className="group relative block w-full cursor-zoom-in break-inside-avoid overflow-hidden bg-cream-dark text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-espresso"
          >
            <Image src={image.src} alt={image.alt} width={image.width ?? 600} height={image.height ?? 600}
              sizes="(min-width: 1024px) 24vw, (min-width: 768px) 33vw, 50vw"
              className="block h-auto w-full motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-105" />
            <span aria-hidden="true" className="absolute right-2 top-2 grid h-8 w-8 place-items-center rounded-full bg-black/70 text-lg leading-none text-white">+</span>
          </button>
        ))}
      </div>
      <dialog
        ref={dialog}
        aria-label="Cookie Dojo photo viewer"
        className="m-auto w-[min(94vw,64rem)] max-w-none max-h-[94dvh] overflow-auto rounded-lg border border-white/20 bg-[#251b17] p-0 text-white shadow-2xl backdrop:bg-black/85"
        onClick={event => { if (event.target === event.currentTarget) event.currentTarget.close(); }}
        onClose={() => {
          setActive(null);
          touch.current = null;
          opener.current?.focus({ preventScroll: true });
          opener.current = null;
        }}
        onKeyDown={event => {
          if (event.altKey || event.ctrlKey || event.metaKey) return;
          if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
            event.preventDefault();
            step(event.key === 'ArrowLeft' ? -1 : 1);
          }
        }}
      >
        <div className="px-3 pb-3 sm:px-5 sm:pb-5">
          <div className="flex justify-end py-2">
            <button type="button" aria-label="Close photo viewer" onClick={() => dialog.current?.close()}
              className="grid h-11 w-11 place-items-center rounded-full border border-white/40 text-2xl hover:bg-white/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">
              <span aria-hidden="true">×</span>
            </button>
          </div>
          <figure>
            <div className="relative h-[min(66dvh,45rem)] w-full bg-black/25"
              style={{ touchAction: 'pan-y pinch-zoom' }}
              onTouchStart={event => {
                const finger = event.touches.length === 1 ? event.touches[0] : null;
                touch.current = finger ? { x: finger.clientX, y: finger.clientY } : null;
              }}
              onTouchMove={event => { if (event.touches.length !== 1) touch.current = null; }}
              onTouchCancel={() => { touch.current = null; }}
              onTouchEnd={event => {
                const start = touch.current;
                touch.current = null;
                if (!start || event.touches.length || event.changedTouches.length !== 1) return;
                const end = event.changedTouches[0];
                const dx = end.clientX - start.x;
                const dy = end.clientY - start.y;
                if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.4) step(dx < 0 ? 1 : -1);
              }}>
              {isOpen && <Image key={photo.src} src={photo.src} alt={photo.alt} fill unoptimized
                className="select-none object-contain" draggable={false} />}
            </div>
            <div className="mt-3 grid grid-cols-[44px_1fr_44px] items-center gap-2">
              <button type="button" aria-label="Previous photo" onClick={() => step(-1)} disabled={photos.length < 2}
                className="grid h-11 w-11 place-items-center rounded-full border border-white/40 text-2xl hover:bg-white/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-40">
                <span aria-hidden="true">‹</span>
              </button>
              <figcaption aria-live="polite" aria-atomic="true" className="text-center text-sm">
                <div className="font-medium">{photo.label}</div>
                <div className="mt-1 text-xs text-white/75">{(active ?? 0) + 1} of {photos.length}</div>
              </figcaption>
              <button type="button" aria-label="Next photo" onClick={() => step(1)} disabled={photos.length < 2}
                className="grid h-11 w-11 place-items-center rounded-full border border-white/40 text-2xl hover:bg-white/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-40">
                <span aria-hidden="true">›</span>
              </button>
            </div>
          </figure>
        </div>
      </dialog>
    </>
  );
}
