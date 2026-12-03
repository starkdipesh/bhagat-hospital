/**
 * Extracts an embed URL from either a raw URL or a pasted <iframe src="..."> snippet,
 * or converts a stored Google Maps URL into an embeddable iframe URL without an API key.
 */
export const extractIframeSrc = (value?: string): string => {
  const raw = (value ?? '').trim();
  if (!raw) return '';
  if (raw.toLowerCase().includes('<iframe')) {
    const srcMatch = raw.match(/src=["']([^"']+)["']/i);
    if (srcMatch?.[1]) return srcMatch[1].trim();
  }
  return raw;
};

export const toGoogleMapsEmbedUrl = (
  mapEmbedUrl?: string,
  mapsUrl?: string,
  fallbackAddress?: string
): string => {
  const explicitEmbed = extractIframeSrc(mapEmbedUrl);
  if (explicitEmbed) return explicitEmbed;

  const raw = (mapsUrl ?? '').trim();
  if (raw) {
    if (raw.includes('/maps/embed') || raw.includes('output=embed')) {
      return raw;
    }

    try {
      const parsed = new URL(raw);
      const queryParam =
        parsed.searchParams.get('query') ||
        parsed.searchParams.get('q') ||
        parsed.searchParams.get('destination');

      if (queryParam) {
        return `https://maps.google.com/maps?q=${encodeURIComponent(queryParam)}&z=16&output=embed`;
      }

      const coordMatch = raw.match(/@(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/);
      if (coordMatch) {
        return `https://maps.google.com/maps?q=${coordMatch[1]},${coordMatch[2]}&z=16&output=embed`;
      }

      const placeMatch = parsed.pathname.match(/\/maps\/place\/([^/]+)/);
      if (placeMatch?.[1]) {
        const placeName = decodeURIComponent(placeMatch[1].replace(/\+/g, ' '));
        return `https://maps.google.com/maps?q=${encodeURIComponent(placeName)}&z=16&output=embed`;
      }
    } catch {
      // Fall through to address fallback
    }
  }

  const address = (fallbackAddress ?? '').trim();
  if (!address) return '';
  return `https://maps.google.com/maps?q=${encodeURIComponent(address)}&z=16&output=embed`;
};
