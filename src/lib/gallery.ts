export function normalizeImageList(images: string[] = []) {
  return images.filter(Boolean).filter((image, index, list) => {
    return list.indexOf(image) === index;
  });
}

export function getGalleryImages(
  featuredImage?: string | null,
  images: string[] = [],
) {
  return normalizeImageList([
    ...(featuredImage ? [featuredImage] : []),
    ...images,
  ]);
}
