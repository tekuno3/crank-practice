import type { Context } from "@b9g/crank";
import { twMerge } from "tailwind-merge";
import type { WithClassName } from "./types";

export type IframeProps = {
  [key: string]: unknown;
  url?: string;
} & JSX.IntrinsicAttributes;

export function* Iframe(this: Context<typeof Iframe>, { }: WithClassName<IframeProps>) {

  for ({} of this) {

    yield (
      <iframe
        className={twMerge("h-full w-full", this.props.className)}
        src={this.props.url}
        {...this.props}
      />
    );
  }
}
