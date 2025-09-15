/** @type {import('next').NextConfig} */
const nextConfig = {
  // Remove or change the output option
  // output: 'export', // This might not be needed or should be 'standalone'
  trailingSlash: true,
  reactStrictMode: true,
  swcMinify: true,
  images: {
    domains: ['open.cruip.com','ucarecdn.com', 'www.svgrepo.com','images.unsplash.com', 'res.cloudinary.com'],
    unoptimized: true  // Keep this for static export
  },
  webpack(config) {
    config
      .module
      .rules
      .push({test: /\.svg$/, use: ["@svgr/webpack"]});
    return config;
  }
}

module.exports = nextConfig