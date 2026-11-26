import type { MetadataRoute } from "next";

// Нужен для иконок 192/512 (Android, «Добавить на главный экран»)
export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Алексей Рыбин — продуктовый дизайнер",
    short_name: "Алексей Рыбин",
    start_url: "/",
    display: "browser",
    background_color: "#0b0c0f",
    theme_color: "#0b0c0f",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
