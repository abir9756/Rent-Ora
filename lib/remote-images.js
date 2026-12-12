// Hosts that next/image is allowed to load remote equipment photos from.
// Imported by next.config.mjs so the allow-list and the runtime check in
// components/all-equipment/equipment-utils.js can never drift apart.
// Generic placeholder services (placehold.co, example.com) are intentionally
// excluded: cards fall back to real category photos instead.
export const remoteImageHosts = ["i.ibb.co", "images.pexels.com"]
