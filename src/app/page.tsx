"use client";

import * as React from "react";
import Image from "next/image";

const heroSlides = [
  {
    imageUrl: "/baner1.png",
    alt: "Banner 1",
  },
  {
    imageUrl: "/baner2.png",
    alt: "Banner 2",
  },
  {
    imageUrl: "/baner3.png",
    alt: "Banner 3",
  },
];

export default function Home() {
  const [activeSlide, setActiveSlide] = React.useState(0);
  const dragStartX = React.useRef<number | null>(null);
  const dragStartY = React.useRef<number | null>(null);

  const showPreviousSlide = React.useCallback(() => {
    setActiveSlide((current) =>
      current === 0 ? heroSlides.length - 1 : current - 1
    );
  }, []);

  const showNextSlide = React.useCallback(() => {
    setActiveSlide((current) => (current + 1) % heroSlides.length);
  }, []);

  React.useEffect(() => {
    const interval = window.setInterval(() => {
      showNextSlide();
    }, 4500);

    return () => window.clearInterval(interval);
  }, [showNextSlide]);

  const handleDragStart = (event: React.PointerEvent<HTMLDivElement>) => {
    dragStartX.current = event.clientX;
    dragStartY.current = event.clientY;
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handleDragEnd = (event: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartX.current === null || dragStartY.current === null) {
      return;
    }

    const deltaX = event.clientX - dragStartX.current;
    const deltaY = event.clientY - dragStartY.current;
    const minimumDragDistance = 50;

    dragStartX.current = null;
    dragStartY.current = null;

    if (
      Math.abs(deltaX) < minimumDragDistance ||
      Math.abs(deltaX) < Math.abs(deltaY)
    ) {
      return;
    }

    if (deltaX > 0) {
      showPreviousSlide();
      return;
    }

    showNextSlide();
  };

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <main className="flex flex-1 flex-col">
        <section className="pt-6 sm:pt-8">
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <div
              className="relative aspect-[16/7] w-full cursor-grab touch-pan-y overflow-hidden rounded-xl active:cursor-grabbing"
              onPointerDown={handleDragStart}
              onPointerUp={handleDragEnd}
              onPointerCancel={() => {
                dragStartX.current = null;
                dragStartY.current = null;
              }}
            >
              {heroSlides.map((slide, index) => (
                <Image
                  key={slide.imageUrl}
                  src={slide.imageUrl}
                  alt={slide.alt}
                  fill
                  loading="eager"
                  fetchPriority={index === activeSlide ? "high" : "low"}
                  sizes="(min-width: 1280px) 1280px, 100vw"
                  draggable={false}
                  className={`absolute inset-0 size-full object-cover transition-opacity duration-700 ${
                    index === activeSlide ? "opacity-100" : "opacity-0"
                  }`}
                />
              ))}
              <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center justify-center gap-2">
                {heroSlides.map((slide, index) => (
                  <button
                    key={slide.imageUrl}
                    type="button"
                    className={`h-2 rounded-full bg-background transition-all ${
                      index === activeSlide ? "w-6 opacity-100" : "w-2 opacity-60"
                    }`}
                    aria-label={`Show banner ${index + 1}`}
                    onClick={() => setActiveSlide(index)}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

      </main>
    </div>
  );
}
