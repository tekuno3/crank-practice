function init() {
  if(document.getElementById("youtube-player-api-init")) {
    return;
  }

  const tag = document.createElement("script");
  tag.id = "youtube-player-api-init";
  tag.src = "https://www.youtube.com/iframe_api";
  
  const firstScriptTag = document.getElementsByTagName("script")[0]!;
  firstScriptTag.parentNode!.insertBefore(tag, firstScriptTag);
}

export async function youtubePlayer(el: string | HTMLElement, options?: ConstructorParameters<typeof YT.Player>[1]) {
  init();

  const { promise, resolve } = Promise.withResolvers<YT.Player>();
  window.onYouTubeIframeAPIReady = () => {
    const player = new YT.Player(el as never, options);

    resolve(player);
  };
  return promise;
}
