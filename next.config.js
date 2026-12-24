// GitHub Pages serves the site from /portfolio, other hosts from the root
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

module.exports = {
  basePath,
  ...(basePath && { output: 'export', images: { unoptimized: true } }),
};
