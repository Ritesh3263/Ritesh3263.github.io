/** @type {import('next').NextConfig} */
export default {
  output: "export",
  trailingSlash: true,
  devIndicators: false,
  images: { unoptimized: true },
  experimental: { cpus: 2 },
  outputFileTracingRoot: process.cwd(),
};
