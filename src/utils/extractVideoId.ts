export function tryExtractVideoId(urlStr: string) {
  if (!URL.canParse(urlStr)) { return null; }

  const url = new URL(urlStr);
  const videoIdParam = url.searchParams.get("v");

  return videoIdParam;
}
