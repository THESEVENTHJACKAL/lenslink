"use client";

import Image from "next/image";
import { useState, ViewTransition } from "react";
import { ImageReveal } from "@/components/motion/image-reveal";
import { GalleryLightbox, type GalleryImage } from "@/components/gallery-lightbox";

type PhotographerGalleryProps = {
  slug: string;
  cover: GalleryImage;
  portfolio: GalleryImage[];
};

export function PhotographerGallery({
  slug,
  cover,
  portfolio,
}: PhotographerGalleryProps): React.JSX.Element {
  const [open, setOpen] = useState(false);
  const [initialIndex, setInitialIndex] = useState(0);

  const galleryImages = [cover, ...portfolio];
  const previewPortfolio = portfolio.slice(0, 2);

  const openAt = (index: number) => {
    setInitialIndex(index);
    setOpen(true);
  };

  const onClose = () => {
    setOpen(false);
  };

  const onIndexChange = (index: number) => {
    setInitialIndex(index);
  };

  return (
    <>
      <div className="grid gap-3 sm:grid-cols-[2fr_1fr]">
        <button
          type="button"
          className="group relative aspect-[4/5] overflow-hidden border border-[var(--line)] bg-[#182233] text-left sm:aspect-auto sm:min-h-[34rem]"
          onClick={() => openAt(0)}
          aria-label={`Open image: ${cover.alt}`}
        >
          <ViewTransition name={`photographer-${slug}`} share="morph" default="none">
            <Image
              src={cover.src}
              alt={cover.alt}
              fill
              className="object-cover transition duration-300 group-hover:scale-[1.015]"
              priority
              sizes="(max-width: 1024px) 100vw, 55vw"
            />
          </ViewTransition>
          <span className="pointer-events-none absolute bottom-3 left-3 bg-[rgba(10,16,26,0.72)] px-2.5 py-1 text-[11px] font-medium text-[var(--foreground)] backdrop-blur">
            View photos
          </span>
        </button>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-1">
          {previewPortfolio.map((image, index) => (
            <ImageReveal
              key={image.src}
              className="min-h-0 sm:flex-1"
              priority={index === 0}
            >
              <button
                type="button"
                className="group relative aspect-[4/5] w-full overflow-hidden border border-[var(--line)] bg-[#182233] text-left sm:min-h-0 sm:h-full"
                onClick={() => openAt(index + 1)}
                aria-label={`Open image: ${image.alt}`}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover transition duration-300 group-hover:scale-[1.015]"
                  sizes="(max-width: 640px) 50vw, 20vw"
                  priority={index === 0}
                />
              </button>
            </ImageReveal>
          ))}
        </div>
      </div>

      <GalleryLightbox
        images={galleryImages}
        initialIndex={initialIndex}
        open={open}
        onClose={onClose}
        onIndexChange={onIndexChange}
      />
    </>
  );
}
