/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export: the site is prerendered to out/, no server needed.
  output: "export",
  images: { unoptimized: true },
  poweredByHeader: false,
  // Only for npm run dev: a static export has no rewrites, so the live site uses the one in vercel.json.
  ...(process.env.NODE_ENV === "development" && {
    rewrites: async () => [{ source: "/play/:app", destination: "/play/:app/index.html" }],
  }),
};

export default nextConfig;
