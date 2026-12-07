/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export: the site is prerendered to out/, no server needed.
  output: "export",
  images: { unoptimized: true },
  poweredByHeader: false,
};

export default nextConfig;
