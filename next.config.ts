import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // URL lama (sebelum redesign) dialihkan permanen.
  async redirects() {
    return [
      { source: "/keranjang", destination: "/katalog", permanent: true },
      { source: "/produk/filter-oli-tf70", destination: "/katalog", permanent: true },
      { source: "/produk/filter-solar-tf", destination: "/produk/filter-solar", permanent: true },
      { source: "/produk/v-belt-b48", destination: "/katalog", permanent: true },
      { source: "/produk/bearing-6205", destination: "/produk/ball-bearing-6205", permanent: true },
      { source: "/produk/filter-udara-tf", destination: "/katalog", permanent: true },
      { source: "/produk/ring-piston-tf85", destination: "/produk/ring-piston", permanent: true },
      { source: "/produk/pisau-potong-harvester", destination: "/katalog", permanent: true },
      { source: "/produk/v-belt-harvester-c", destination: "/katalog", permanent: true },
      { source: "/produk/bearing-6306-harvester", destination: "/katalog", permanent: true },
      { source: "/produk/filter-oli-hidrolik", destination: "/katalog", permanent: true },
      { source: "/produk/rantai-crawler", destination: "/katalog", permanent: true },
      { source: "/produk/karet-crawler-guide", destination: "/katalog", permanent: true },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
