import { type Context } from "@b9g/crank";
import { twMerge } from "tailwind-merge";
import { useId, youtubePlayer } from "../utils";
import type { WithClassName } from "./types";
import { Flex } from "./Flex";

export type YoutubePlayerProps = {
  videoId: string;
} & JSX.IntrinsicAttributes;

export async function* YoutubePlayer(this: Context<typeof YoutubePlayer>, { }: WithClassName<YoutubePlayerProps>) {
  const id = useId();
  let player = null as YT.Player | null;

  const handleYtEvent = (e: YT.OnStateChangeEvent) => {
    if (e.data === YT.PlayerState.ENDED && loop) {
      player?.playVideo();
    }
  }

  let loop = true;
  const handleCheck = (e: InputEvent) => {
    if (!(e.target instanceof HTMLInputElement)) { return; }
    loop = e.target.checked;
  }

  this.after(async () => {
    player = await youtubePlayer(id, {
      videoId: this.props.videoId,
      events: {
        onStateChange: handleYtEvent,
      }
    });
  });

  yield (
    <>
      <div
        id={id}
        className={twMerge("w-full h-auto aspect-video", this.props.className)}
      />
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

  for ({} of this) {
    player?.loadVideoById(this.props.videoId);
    yield null;
  }

  player?.destroy();
}
