import type { Context } from "@b9g/crank";
import { twMerge } from "tailwind-merge";
import type { WithClassName } from "./types";

export type FlexProps = {
  children?: JSX.IntrinsicElements;
} & JSX.IntrinsicAttributes;

export function* Flex(this: Context<typeof Flex>, { }: WithClassName<FlexProps>) {
  for ({} of this) {

    yield (
      <div className={twMerge("flex gap-1", this.props.className)} >
        {this.props.children}
      </div>
    );
  }
}
