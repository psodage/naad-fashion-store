const defaultImage = `${process.env.PUBLIC_URL}/images/hero-shoe.svg`;

export function getProductImage(image) {
  if (!image) return defaultImage;
  if (image.startsWith('http') || image.startsWith(`${process.env.PUBLIC_URL}`)) {
    return image;
  }
  return `${process.env.PUBLIC_URL}${image}`;
}
