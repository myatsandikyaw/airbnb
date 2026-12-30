import { useState } from 'react'
import { Grid2X2, X, ChevronLeft, ChevronRight } from 'lucide-react'

interface RoomGalleryProps {
  title: string
  images: string[]
}

export default function RoomGallery({ title, images }: RoomGalleryProps) {
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [activeIndex, setActiveIndex] = useState(0)

  const safeImages = images.length > 0 ? images : ['/placeholder.jpg']
  const hero = safeImages[0]
  const thumbs = [1, 2, 3, 4].map((idx) => safeImages[idx] ?? hero)

  const openAt = (index: number) => {
    setActiveIndex(index)
    setLightboxOpen(true)
  }

  return (
    <>
      <div className="relative overflow-hidden rounded-2xl">
        <div className="grid grid-cols-1 gap-2 md:h-[390px] md:grid-cols-4 md:grid-rows-2">
          <button
            type="button"
            onClick={() => openAt(0)}
            className="group relative h-[270px] w-full cursor-pointer overflow-hidden bg-gray-100 md:col-span-2 md:row-span-2 md:h-full"
          >
            <img
              src={hero}
              alt={`${title} main photo`}
              className="h-full w-full object-cover transition-transform duration-300"
            />
          </button>

          {thumbs.map((src, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => openAt(idx + 1)}
              className="group relative hidden h-full w-full cursor-pointer overflow-hidden bg-gray-100 md:block"
            >
              <img
                src={src}
                alt={`${title} photo ${idx + 2}`}
                className="h-full w-full object-cover transition-transform duration-300 "
              />
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => openAt(0)}
          className="absolute bottom-4 right-4 flex cursor-pointer items-center gap-2 rounded-lg border border-[#222222] bg-white px-3.5 py-1.5 text-[13px] font-semibold text-[#222222] shadow-sm transition hover:bg-gray-50"
        >
          <Grid2X2 size={15} />
          <span>Show all photos</span>
        </button>
      </div>

      {lightboxOpen && (
        <div className="fixed inset-0 z-50 flex flex-col bg-black/95 text-white">
          <div className="flex items-center justify-between px-6 py-4">
            <span className="text-[14px] font-medium">
              {activeIndex + 1} / {safeImages.length}
            </span>
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close gallery"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white/10 hover:bg-white/20"
            >
              <X size={20} />
            </button>
          </div>

          <div className="relative flex flex-1 items-center justify-center px-14">
            <button
              type="button"
              onClick={() =>
                setActiveIndex((prev) =>
                  prev === 0 ? safeImages.length - 1 : prev - 1,
                )
              }
              aria-label="Previous photo"
              className="absolute left-4 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-white/15 hover:bg-white/25"
            >
              <ChevronLeft size={22} />
            </button>

            <img
              src={safeImages[activeIndex]}
              alt={`${title} ${activeIndex + 1}`}
              className="max-h-[82vh] max-w-full rounded-lg object-contain"
            />

            <button
              type="button"
              onClick={() =>
                setActiveIndex((prev) => (prev + 1) % safeImages.length)
              }
              aria-label="Next photo"
              className="absolute right-4 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-white/15 hover:bg-white/25"
            >
              <ChevronRight size={22} />
            </button>
          </div>
        </div>
      )}
    </>
  )
}
