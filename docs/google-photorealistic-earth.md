# Google Photorealistic 3D Earth mode

NOVA ENGINE can optionally show Google Maps Platform Photorealistic 3D Tiles in a dedicated CesiumJS view. This is a separate real-world map mode, not a replacement for the astronomy globe and not a source for extracting Earth textures.

## Enable it

1. Create a Google Cloud project, enable the Map Tiles API, configure billing, and create an API key.
2. Restrict the key to the Map Tiles API and to the deployed NOVA ENGINE website's allowed referrers.
3. Set `VITE_GOOGLE_MAPS_API_KEY=your_restricted_key` in the build environment.
4. Rebuild and deploy the Vite site. The key is public in a browser app, so API restrictions and quotas are essential. Never use an unrestricted key or a server secret as a client key.

The scene's **Google 3D Earth** button opens the CesiumJS viewer when the build has a key. The viewer enables on-screen credits/attributions as required by Google.

## Provider constraints

- Google tiles are requested and rendered live by the viewer.
- Do not scrape, bulk-download, cache, redistribute, or convert Google Maps imagery into Three.js texture maps or independent terrain models.
- Google coverage and detail vary by location; the service may incur charges.
- Check current Google Maps Platform terms, pricing, and coverage before public launch.

Official docs:
- https://developers.google.com/maps/documentation/tile/3d-tiles
- https://developers.google.com/maps/documentation/tile/policies
- https://developers.google.com/maps/documentation/tile/get-api-key
