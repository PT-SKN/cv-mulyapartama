import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  images: {
    // Foto produk diambil dari CDN Shopee (lihat data-import/shopee-photos.txt).
    remotePatterns: [
      new URL("https://cf.shopee.co.id/file/**"),
      new URL("https://down-id.img.susercontent.com/file/**"),
    ],
    maximumRedirects: 3,
  },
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
      { source: "/produk/ball-bearing-6204", destination: "/katalog", permanent: true },
      { source: "/produk/ball-bearing-6205", destination: "/katalog", permanent: true },
      { source: "/produk/ball-bearing-6206", destination: "/katalog", permanent: true },
      { source: "/produk/pillow-block-ucp-205", destination: "/katalog", permanent: true },
      { source: "/produk/pillow-block-ucp-206", destination: "/katalog", permanent: true },
      { source: "/produk/v-belt-a-40", destination: "/katalog", permanent: true },
      { source: "/produk/v-belt-b-52", destination: "/katalog", permanent: true },
      { source: "/produk/v-belt-b-68", destination: "/katalog", permanent: true },
      { source: "/produk/pulley-besi-cor", destination: "/katalog", permanent: true },
      { source: "/produk/oil-seal-25-x-47-x-7", destination: "/katalog", permanent: true },
      { source: "/produk/oil-seal-35-x-52-x-7", destination: "/katalog", permanent: true },
      { source: "/produk/o-ring", destination: "/katalog", permanent: true },
      { source: "/produk/gland-packing", destination: "/katalog", permanent: true },
      { source: "/produk/rantai-rs-40", destination: "/katalog", permanent: true },
      { source: "/produk/rantai-rs-50", destination: "/katalog", permanent: true },
      { source: "/produk/sprocket-rs-40", destination: "/katalog", permanent: true },
      { source: "/produk/kopling-rantai", destination: "/katalog", permanent: true },
      { source: "/produk/rubber-roll-6-inci", destination: "/katalog", permanent: true },
      { source: "/produk/rubber-roll-10-inci", destination: "/katalog", permanent: true },
      { source: "/produk/saringan-mesin-poles", destination: "/katalog", permanent: true },
      { source: "/produk/batu-poles-beras", destination: "/katalog", permanent: true },
      { source: "/produk/mangkok-elevator", destination: "/katalog", permanent: true },
      { source: "/produk/ring-piston", destination: "/katalog", permanent: true },
      { source: "/produk/nozzle-injector", destination: "/katalog", permanent: true },
      { source: "/produk/filter-solar", destination: "/katalog", permanent: true },
      { source: "/produk/gasket-set", destination: "/katalog", permanent: true },
      { source: "/produk/cylinder-liner", destination: "/katalog", permanent: true },
      { source: "/katalog/bearing", destination: "/katalog/bearing-bush", permanent: true },
      { source: "/katalog/v-belt-pulley", destination: "/katalog/gear-transmisi", permanent: true },
      { source: "/katalog/seal-packing", destination: "/katalog/seal-gasket", permanent: true },
      { source: "/katalog/rantai-gear", destination: "/katalog/gear-transmisi", permanent: true },
      { source: "/katalog/part-penggilingan", destination: "/katalog/karet-penggilingan", permanent: true },
      { source: "/katalog/part-diesel", destination: "/mesin/diesel", permanent: true },
      { source: "/mesin/konveyor", destination: "/katalog", permanent: true },
      { source: "/mesin/pompa", destination: "/katalog", permanent: true },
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
