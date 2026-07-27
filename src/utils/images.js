export function picsumUrl(seed, width = 800, height = 600) {
  return `https://picsum.photos/seed/${seed}/${width}/${height}`
}

export function hotelThumbnail(hotel, width = 640, height = 480) {
  return picsumUrl(`${hotel.seed}-1`, width, height)
}

export function hotelGallery(hotel, width = 900, height = 650) {
  const count = hotel.imageCount ?? 4
  return Array.from({ length: count }, (_, index) =>
    picsumUrl(`${hotel.seed}-${index + 1}`, width, height),
  )
}
