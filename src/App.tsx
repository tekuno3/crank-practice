import type { Context } from "@b9g/crank";
import { Flex, YoutubePlayer, Input } from "./components";
import { debounce } from "./utils";
import { tryExtractVideoId } from "./utils/extractVideoId";
import { twMerge } from "tailwind-merge";

export function* App(this: Context) {
  let text = "https://www.youtube.com/watch?v=9Z1IGjr2cT0";
  let videoId = tryExtractVideoId(text)!;

  const updateText = (e: InputEvent) => this.refresh(() => {
    if (!(e.target instanceof HTMLInputElement)) { return; }
    let value = e.target.value;
    text = value;
    tryUpdateVideoId();
  });

  const tryUpdateVideoId = debounce(() => this.refresh(() => {
    videoId = tryExtractVideoId(text) ?? videoId;
  }), 500);

  const selectAllText = (e: FocusEvent) => {
    if (!(e.target instanceof HTMLInputElement)) { return; }
    e.target.select();
  }

  for ({} of this) {
    yield (
      <Flex
        className={twMerge(
          "h-full w-full overflow-hidden",
          "flex-col items-start",
          "light:bg-gray-500 dark:bg-gray-700",
        )}
      >
        <header
          className={twMerge(
            "w-full p-2",
            "border-b border-gray-800",
          )}
        >
          Youtubeループするやつ
        </header>
        <Flex
          className={twMerge(
            "h-full min-h-px mx-auto px-4",
            "md:w-4/5 w-full max-w-3xl",
            "overflow-auto",
            "flex-col items-start",
          )}
        >
          <Input
            name="url"
            onfocus={selectAllText}
            oninput={updateText}
            value={text}
          />
          <YoutubePlayer videoId={videoId} />
        </Flex>
      </Flex>
    );
  }
}
