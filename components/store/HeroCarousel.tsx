"use client";

import * as React from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import Link from "next/link";

// In a real app, this would come from the database
const demoSlides = [
  {
    id: "1",
    title: "The Oversize Collection",
    subtitle: "Comfort meets street style. Premium 240GSM cotton.",
    image_url: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&q=80&w=2070",
    cta_text: "Shop Oversize",
    cta_link: "/products?fit=oversize",
  },
  {
    id: "2",
    title: "Graphic Prints",
    subtitle: "Bold designs that hit different. Express yourself.",
    image_url: "https://images.unsplash.com/photo-1529374255404-311a2a4f1fd9?auto=format&fit=crop&q=80&w=2069",
    cta_text: "Shop Graphics",
    cta_link: "/products?style=graphic-printed",
  },
];

export function HeroCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });
  const [selectedIndex, setSelectedIndex] = React.useState(0);

  const scrollPrev = React.useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = React.useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  const scrollTo = React.useCallback(
    (index: number) => {
      if (emblaApi) emblaApi.scrollTo(index);
    },
    [emblaApi]
  );

  const onSelect = React.useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi, setSelectedIndex]);

  React.useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
  }, [emblaApi, onSelect]);

  // Auto-play interval
  React.useEffect(() => {
    if (!emblaApi) return;
    const intervalId = setInterval(() => {
      emblaApi.scrollNext();
    }, 5000); // 5 seconds
    
    return () => clearInterval(intervalId);
  }, [emblaApi]);

  return (
    <div className="relative overflow-hidden w-full h-[60vh] sm:h-[70vh] lg:h-[80vh] bg-brand-gray-100">
      <div className="h-full w-full" ref={emblaRef}>
        <div className="flex h-full touch-pan-y">
          {demoSlides.map((slide) => (
            <div
              key={slide.id}
              className="relative flex-[0_0_100%] min-w-0 h-full"
            >
              {/* Background Image */}
              <img
                src={slide.image_url}
                alt={slide.title}
                className="absolute inset-0 w-full h-full object-cover"
              />
              
              {/* Dark Overlay for text readability */}
              <div className="absolute inset-0 bg-black/40" />

              {/* Content */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6">
                <div className="animate-fade-in-up max-w-3xl">
                  <h1 className="font-heading uppercase text-5xl sm:text-7xl lg:text-8xl font-bold tracking-tighter text-white mb-2 leading-[0.9]">
                    {slide.title}
                  </h1>
                  {slide.subtitle && (
                    <p className="text-lg sm:text-2xl text-brand-primary mb-8 max-w-2xl mx-auto font-medium">
                      {slide.subtitle}
                    </p>
                  )}
                  {slide.cta_text && slide.cta_link && (
                    <Link 
                      href={slide.cta_link}
                      className="inline-flex h-14 items-center justify-center rounded-sm bg-brand-primary px-10 text-lg font-heading uppercase font-bold tracking-wide text-[#09090b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
                    >
                      {slide.cta_text}
                    </Link>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Navigation Arrows */}
      <div className="absolute inset-y-0 left-4 flex items-center hidden sm:flex">
        <Button
          variant="outline"
          size="icon"
          className="rounded-full bg-white/20 text-white border-white/40 backdrop-blur-sm"
          onClick={scrollPrev}
        >
          <ChevronLeft className="h-5 w-5" />
        </Button>
      </div>
      <div className="absolute inset-y-0 right-4 flex items-center hidden sm:flex">
        <Button
          variant="outline"
          size="icon"
          className="rounded-full bg-white/20 text-white border-white/40 backdrop-blur-sm"
          onClick={scrollNext}
        >
          <ChevronRight className="h-5 w-5" />
        </Button>
      </div>

      {/* Pagination Dots */}
      <div className="absolute bottom-6 left-0 right-0 flex justify-center gap-2">
        {demoSlides.map((_, index) => (
          <button
            key={index}
            className={cn(
              "h-1.5 rounded-full transition-all duration-300",
              index === selectedIndex ? "w-8 bg-white" : "w-2 bg-white/50"
            )}
            onClick={() => scrollTo(index)}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
