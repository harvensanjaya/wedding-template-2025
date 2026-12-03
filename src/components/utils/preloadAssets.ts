import type { CoupleData } from "../../types/couple";

export function preloadImage(
  src?: string | null,
  timeoutMs = 8000,
): Promise<void> {
  return new Promise((resolve) => {
    if (!src) return resolve();

    const timer = setTimeout(resolve, timeoutMs);
    const done = () => {
      clearTimeout(timer);
      resolve();
    };

    const img = new Image();
    img.onload = () => {
      // decode() memastikan gambar siap dirender, bukan cuma terunduh
      img
        .decode()
        .catch(() => {})
        .finally(done);
    };
    img.onerror = done;
    img.src = src;
  });
}

export function preloadAudio(
  src?: string | null,
  timeoutMs = 5000,
): Promise<void> {
  return new Promise((resolve) => {
    if (!src) return resolve();

    const timer = setTimeout(resolve, timeoutMs);
    const done = () => {
      clearTimeout(timer);
      resolve();
    };

    const audio = new Audio();
    audio.preload = "auto";
    audio.onloadedmetadata = done; // durasi & metadata sudah ada
    audio.oncanplaythrough = done;
    audio.onerror = done;
    audio.src = src;
    audio.load();
  });
}

// Berapa foto gallery yang ditunggu. Sisanya di-preload di background.
const GALLERY_AWAIT_COUNT = 6;

export async function preloadCoupleAssets(couple: CoupleData): Promise<void> {
  const galleryPhotos = couple.gallery
    .slice()
    .sort((a, b) => a.row_order - b.row_order)
    .flatMap((row) => row.photos);

  // Section di atas (above the fold) dan section awal: WAJIB ditunggu
  const critical = [
    couple.image_cover,
    couple.image_jumbotron,
    couple.couple_photo,
    couple.groom.photo,
    couple.bride.photo,
    ...(couple.filter?.images ?? []),
    couple.wish_section_image,
    ...galleryPhotos.slice(0, GALLERY_AWAIT_COUNT),
  ];

  // Sisanya: hangatkan cache saja, tidak ditunggu
  galleryPhotos.slice(GALLERY_AWAIT_COUNT).forEach((src) => {
    void preloadImage(src, 20000);
  });

  await Promise.all([
    ...critical.map((src) => preloadImage(src)),
    preloadAudio(couple.wedding_song.url),
  ]);
}
