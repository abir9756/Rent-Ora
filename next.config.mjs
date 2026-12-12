import { remoteImageHosts } from "./lib/remote-images.js"

const nextConfig = {
  images: {
    remotePatterns: remoteImageHosts.map((hostname) => ({
      protocol: "https",
      hostname,
    })),
  },
}

export default nextConfig
