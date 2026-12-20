import { expect, it } from "vitest";
import { dragLoop, type LoopDrag } from "./loop-drag";

const drag: LoopDrag = {
  id:1, x:10, width:100, anchor:40, original:[30,60], mode:"move", moved:true, editable:true,
};

it("moves without changing duration and stops at file limits", () => {
  expect(dragLoop(drag, 45, 100)).toEqual([35,65]);
  expect(dragLoop(drag, -5, 100)).toEqual([0,30]);
  expect(dragLoop(drag, 130, 100)).toEqual([70,100]);
});

it("keeps the untouched edge fixed and permits a one-frame selection", () => {
  expect(dragLoop({...drag, mode:"start"}, 49, 100)).toEqual([39,60]);
  expect(dragLoop({...drag, mode:"start"}, 95, 100)).toEqual([59,60]);
  expect(dragLoop({...drag, mode:"end"}, 0, 100)).toEqual([30,31]);
  expect(dragLoop({...drag, mode:"end"}, 85, 100)).toEqual([30,100]);
  expect(dragLoop({...drag, mode:"draw"}, 2, 100)).toEqual([2,40]);
});
