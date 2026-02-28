import { renderer } from "@b9g/crank/dom";
import { Counter } from "./counter";

renderer.render(
  <Counter />,
  document.getElementById("app")!
);
