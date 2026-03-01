import type { Context } from "@b9g/crank";
import { twMerge } from "tailwind-merge";
import type { WithClassName } from "./types";

export type InputProps = {
  name: string;
  onblur?: (e: FocusEvent) => void;
  oninput?: (e: InputEvent) => void;
  onfocus?: (e: FocusEvent) => void;
  value?: string;
} & JSX.IntrinsicAttributes;

export function* Input(this: Context<typeof Input>, { }: WithClassName<InputProps>) {
  for ({} of this) {

    yield (
      <input
        {...this.props}
        className={twMerge(
          "h-min w-full p-1",
          "border-1 rounded border-gray-800",
          this.props.className
        )}
      />
    );
  }
}
