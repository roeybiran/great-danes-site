/** @type {import('next').NextConfig} */
module.exports = {
  output: 'export',
  // Cloudflare Workers serves the export as static files and has no
  // Next.js image optimizer, so images are served as-is.
  images: {
    unoptimized: true,
  },
  compiler: {
    styledComponents: true,
  },
};
