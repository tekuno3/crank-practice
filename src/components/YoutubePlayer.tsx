import { type Context } from "@b9g/crank";
import { twMerge } from "tailwind-merge";
import { useId, youtubePlayer } from "../utils";
import type { WithClassName } from "./types";
import { Flex } from "./Flex";

export type YoutubePlayerProps = {
  videoId: string;
} & JSX.IntrinsicAttributes;

export async function* YoutubePlayer(this: Context<typeof YoutubePlayer>, { videoId }: WithClassName<YoutubePlayerProps>) {
  const id = useId();
  let player = null as YT.Player | null;

  let loop = true;
  const handleCheck = (e: InputEvent) => {
    if (!(e.target instanceof HTMLInputElement)) { return; }
    loop = e.target.checked;
  }

  const handleYtEvent = (e: YT.OnStateChangeEvent) => {
    if (e.data === YT.PlayerState.ENDED && loop) {
      player?.playVideo();
    }
  }

  this.after(async () => {
    player = await youtubePlayer(id, {
      videoId,
      events: {
        onStateChange: handleYtEvent,
      }
    });
  });

  const playerEl = (
    <div
      id={id}
      key={id}
      className="w-full h-full"
    />
  );

  for (const { videoId: newVideoId } of this) {
    if (newVideoId !== videoId) {
      player?.loadVideoById(newVideoId);
      videoId = newVideoId;
    }

    yield (
      <>
        <div
          copy="children"
          className={twMerge("w-full h-auto aspect-video", this.props.className)}
        >
          {playerEl}
        </div>
        <Flex>
          <input
            id={`${id}-checkbox`}
            type="checkbox"
            defaultChecked={loop}
            onchange={handleCheck}
          />
          <label htmlFor={`${id}-checkbox`}>
            Loop
          </label>
        </Flex>
      </>
    );
  }

  player?.destroy();
}
