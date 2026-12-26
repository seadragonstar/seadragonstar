import type { ImageMetadata } from 'astro';

const files = import.meta.glob<ImageMetadata>('/images/*.{jpg,jpeg,png,webp,avif}', {
  eager: true,
  import: 'default',
});

/** images/ から、拡張子を除いたファイル名がスポットの ID と一致する画像を探す。 */
export function getImage(id: string): ImageMetadata {
  const path = Object.keys(files).find(
    (file) => file.slice(file.lastIndexOf('/') + 1, file.lastIndexOf('.')) === id,
  );
  if (!path) {
    throw new Error(`images/: no image found for "${id}" (expected e.g. images/${id}.jpg)`);
  }
  return files[path];
}
