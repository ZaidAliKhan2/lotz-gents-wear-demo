const basePath = "/lotz-gents-wear-demo";

const config = {
  basePath,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  images: { unoptimized: true, remotePatterns: [{ protocol: "https", hostname: "images.pexels.com" }] },
  poweredByHeader: false,
};

export default config;
