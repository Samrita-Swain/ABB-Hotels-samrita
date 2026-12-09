
"use client";

import { useEffect, useState } from "react";

// ======================================
// GALLERY IMAGE TYPE
// ======================================

type GalleryImage = {
  id: number;
  category: string;
  image: string;
  size: "large" | "normal" | "tall";
};

// ======================================
// GALLERY CATEGORIES
// ======================================

const categories: string[] = [
  "All Photos",
  "Exterior",
  "Interior",
  "Rooms & Stays",
  "Reception",
  "Sitting Area",
];

// ======================================
// GALLERY IMAGES
// ======================================

const galleryImages: GalleryImage[] = [
  {
    id: 1,
    category: "Exterior",
    image: "/assets/images/abb-hotel/exterior/DSC_3314.webp",
    size: "large",
  },
  {
    id: 2,
    category: "Interior",
    image: "/assets/images/abb-hotel/interior/DSC_3303.webp",
    size: "normal",
  },
  {
    id: 3,
    category: "Rooms & Stays",
    image: "/assets/images/abb-hotel/rooms/DSC_3265.webp",
    size: "normal",
  },
  {
    id: 4,
    category: "Reception",
    image: "/assets/images/abb-hotel/reception/DSC_3308.webp",
    size: "tall",
  },
  {
    id: 5,
    category: "Sitting Area",
    image: "/assets/images/abb-hotel/sitting-area/DSC_3338.webp",
    size: "normal",
  },
  {
    id: 6,
    category: "Reception",
    image: "/assets/images/abb-hotel/reception/DSC_3304.webp",
    size: "normal",
  },
  {
    id: 7,
    category: "Rooms & Stays",
    image: "/assets/images/abb-hotel/rooms/DSC_3267.webp",
    size: "large",
  },
  {
    id: 8,
    category: "Interior",
    image: "/assets/images/abb-hotel/exterior/DSC_3316.webp",
    size: "normal",
  },
  {
    id: 9,
    category: "Reception",
    image: "/assets/images/abb-hotel/reception/DSC_3303.webp",
    size: "normal",
  },
  {
    id: 11,
    category: "Interior",
    image: "/assets/images/abb-hotel/exterior/DSC_3391.webp",
    size: "normal",
  },
  {
    id: 12,
    category: "Interior",
    image: "/assets/images/abb-hotel/exterior/DSC_3395.webp",
    size: "normal",
  },
  {
    id: 13,
    category: "Exterior",
    image: "/assets/images/abb-hotel/interior/DSC_3292.webp",
    size: "normal",
  },
  {
    id: 14,
    category: "Exterior",
    image: "/assets/images/abb-hotel/interior/DSC_3321.webp",
    size: "large",
  },
  {
    id: 15,
    category: "Exterior",
    image: "/assets/images/abb-hotel/interior/DSC_3327.webp",
    size: "tall",
  },
  {
    id: 16,
    category: "Exterior",
    image: "/assets/images/abb-hotel/interior/DSC_3363.webp",
    size: "normal",
  },
  {
    id: 17,
    category: "Exterior",
    image: "/assets/images/abb-hotel/interior/DSC_3364.webp",
    size: "large",
  },
  {
    id: 18,
    category: "Exterior",
    image: "/assets/images/abb-hotel/interior/DSC_3366.webp",
    size: "normal",
  },
  {
    id: 19,
    category: "Exterior",
    image: "/assets/images/abb-hotel/interior/DSC_3369.webp",
    size: "tall",
  },
  {
    id: 20,
    category: "Exterior",
    image: "/assets/images/abb-hotel/interior/DSC_3381.webp",
    size: "normal",
  },
  {
    id: 21,
    category: "Exterior",
    image: "/assets/images/abb-hotel/interior/DSC_3385.webp",
    size: "tall",
  },
  {
    id: 22,
    category: "Rooms & Stays",
    image: "/assets/images/abb-hotel/rooms/DSC_3269.webp",
    size: "large",
  },
  {
    id: 23,
    category: "Rooms & Stays",
    image: "/assets/images/abb-hotel/rooms/DSC_3272.webp",
    size: "tall",
  },
  {
    id: 24,
    category: "Rooms & Stays",
    image: "/assets/images/abb-hotel/rooms/DSC_3274.webp",
    size: "normal",
  },
  {
    id: 25,
    category: "Rooms & Stays",
    image: "/assets/images/abb-hotel/rooms/DSC_3341.webp",
    size: "large",
  },
  {
    id: 26,
    category: "Rooms & Stays",
    image: "/assets/images/abb-hotel/rooms/DSC_3347.webp",
    size: "normal",
  },
  {
    id: 27,
    category: "Rooms & Stays",
    image: "/assets/images/abb-hotel/rooms/DSC_3348.webp",
    size: "normal",
  },
  {
    id: 28,
    category: "Rooms & Stays",
    image: "/assets/images/abb-hotel/rooms/DSC_3349.webp",
    size: "tall",
  },
  {
    id: 29,
    category: "Rooms & Stays",
    image: "/assets/images/abb-hotel/rooms/DSC_3355.webp",
    size: "large",
  },
  {
    id: 30,
    category: "Rooms & Stays",
    image: "/assets/images/abb-hotel/rooms/DSC_3358.webp",
    size: "normal",
  },
  {
    id: 31,
    category: "Reception",
    image: "/assets/images/abb-hotel/reception/DSC_3298.webp",
    size: "normal",
  },
  {
    id: 32,
    category: "Reception",
    image: "/assets/images/abb-hotel/reception/DSC_3295.webp",
    size: "large",
  },
  {
    id: 33,
    category: "Sitting Area",
    image: "/assets/images/abb-hotel/sitting-area/DSC_3286.webp",
    size: "tall",
  },
  {
    id: 34,
    category: "Sitting Area",
    image: "/assets/images/abb-hotel/sitting-area/DSC_3290.webp",
    size: "normal",
  },
  {
    id: 35,
    category: "Sitting Area",
    image: "/assets/images/abb-hotel/sitting-area/DSC_3337.webp",
    size: "large",
  },
];

// ======================================
// IMAGE URL HELPERS
// ======================================

const getOptimizedImage = (image: string) =>
  image.replace(/\.webp$/i, "-optimized.webp");

// ======================================
// GALLERY PAGE
// ======================================

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] =
    useState<string>("All Photos");

  const [selectedImage, setSelectedImage] =
    useState<GalleryImage | null>(null);

  const [loadedImages, setLoadedImages] =
    useState<number[]>([]);

  // ======================================
  // FILTER IMAGES
  // ======================================

  const filteredImages: GalleryImage[] =
    activeCategory === "All Photos"
      ? galleryImages
      : galleryImages.filter(
          (item) => item.category === activeCategory
        );

  // ======================================
  // SELECTED IMAGE INDEX
  // ======================================

  const selectedIndex = filteredImages.findIndex(
    (item) => item.id === selectedImage?.id
  );

  // ======================================
  // IMAGE LOADED
  // ======================================

  const handleImageLoad = (id: number) => {
    setLoadedImages((previous) =>
      previous.includes(id) ? previous : [...previous, id]
    );
  };

  // ======================================
  // CLOSE LIGHTBOX
  // ======================================

  const closeLightbox = () => {
    setSelectedImage(null);
  };

  // ======================================
  // NEXT IMAGE
  // ======================================

  const showNext = () => {
    if (selectedIndex === -1 || filteredImages.length === 0) {
      return;
    }

    const nextIndex =
      (selectedIndex + 1) % filteredImages.length;

    setSelectedImage(filteredImages[nextIndex]);
  };

  // ======================================
  // PREVIOUS IMAGE
  // ======================================

  const showPrevious = () => {
    if (selectedIndex === -1 || filteredImages.length === 0) {
      return;
    }

    const previousIndex =
      (selectedIndex - 1 + filteredImages.length) %
      filteredImages.length;

    setSelectedImage(filteredImages[previousIndex]);
  };

  // ======================================
  // KEYBOARD NAVIGATION
  // ======================================

  useEffect(() => {
    if (!selectedImage) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeLightbox();
      }

      if (event.key === "ArrowRight") {
        setSelectedImage((current) => {
          if (!current) return null;

          const index = filteredImages.findIndex(
            (item) => item.id === current.id
          );

          if (index === -1) return current;

          return filteredImages[
            (index + 1) % filteredImages.length
          ];
        });
      }

      if (event.key === "ArrowLeft") {
        setSelectedImage((current) => {
          if (!current) return null;

          const index = filteredImages.findIndex(
            (item) => item.id === current.id
          );

          if (index === -1) return current;

          return filteredImages[
            (index - 1 + filteredImages.length) %
              filteredImages.length
          ];
        });
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [selectedImage, filteredImages]);

  // ======================================
  // RENDER
  // ======================================

  return (
    <main className="abb-gallery">

      {/* INTRO SECTION */}

      <section className="gallery-intro">
        <div className="container">
          <div className="section-wrapper tw-mb-14">
            <h6 className="section-subtitle tw-text-xl fw-medium text-uppercase tw-mb-4 text-main-600 text-center">
              CRAFTING MEMORABLE STAYS
            </h6>

            <h2 className="section-title fw-normal tw-mb-7 tw-char-animation text-center">
              Every Corner Has
              <br />
              <span>A Story to Tell.</span>
            </h2>
          </div>
        </div>
      </section>

      {/* GALLERY MAIN SECTION */}

      <section className="gallery-main">
        <div className="container">

          {/* CATEGORY TABS */}

          <div className="gallery-filter-wrapper">
            <div
              className="gallery-filters"
              role="tablist"
              aria-label="Gallery categories"
            >
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === category}
                  className={`gallery-filter ${
                    activeCategory === category ? "active" : ""
                  }`}
                  onClick={() => {
                    setActiveCategory(category);
                    setSelectedImage(null);
                  }}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* IMAGE GRID */}

          <div className="gallery-grid">

            {filteredImages.map((item, index) => (
              <button
                key={item.id}
                type="button"
                className={`gallery-card gallery-card-${item.size} ${
                  loadedImages.includes(item.id) ? "image-loaded" : ""
                }`}
                onClick={() => setSelectedImage(item)}
                aria-label={`View ${item.category} photo`}
              >

                {!loadedImages.includes(item.id) && (
                  <div className="gallery-image-placeholder" />
                )}

                <img
                  src={getOptimizedImage(item.image)}
                  alt={`${item.category} at ABB Hotel`}
                  loading="lazy"
                  decoding="async"
                  fetchPriority={index < 4 ? "high" : "auto"}
                  width={1000}
                  height={750}
                  onLoad={() => handleImageLoad(item.id)}
                  onError={(event) => {
                    const img = event.currentTarget;

                    if (!img.src.endsWith(item.image)) {
                      img.src = item.image;
                    }
                  }}
                />

                <div className="gallery-card-overlay" />

              </button>
            ))}

          </div>

          {/* EMPTY STATE */}

          {filteredImages.length === 0 && (
            <div className="gallery-empty">
              <h3>No photos available</h3>
              <p>Please select another category.</p>
            </div>
          )}

        </div>
      </section>

      {/* LIGHTBOX */}

      {selectedImage && (
        <div
          className="gallery-lightbox"
          onClick={closeLightbox}
          role="dialog"
          aria-modal="true"
          aria-label="Image preview"
        >

          {/* CLOSE BUTTON */}

          <button
            type="button"
            className="lightbox-close"
            onClick={closeLightbox}
            aria-label="Close image"
          >
            ×
          </button>

          {/* PREVIOUS BUTTON */}

          <button
            type="button"
            className="lightbox-nav lightbox-prev"
            onClick={(event) => {
              event.stopPropagation();
              showPrevious();
            }}
            aria-label="Previous image"
          >
            ‹
          </button>

          {/* IMAGE CONTENT */}

          <div
            className="lightbox-content"
            onClick={(event) => event.stopPropagation()}
          >

            <img
              src={selectedImage.image}
              alt={`${selectedImage.category} at ABB Hotel`}
              decoding="async"
            />

            <div className="lightbox-caption">
              <span>{selectedImage.category}</span>

              <h3>{selectedImage.category}</h3>

              <p>
                {selectedIndex + 1} / {filteredImages.length}
              </p>
            </div>

          </div>

          {/* NEXT BUTTON */}

          <button
            type="button"
            className="lightbox-nav lightbox-next"
            onClick={(event) => {
              event.stopPropagation();
              showNext();
            }}
            aria-label="Next image"
          >
            ›
          </button>

        </div>
      )}

    </main>
  );
}
