import HTMLText from "../Components/HTMLText.re";
import HTMLUI from "../Components/HTMLUI.re";
import * as RE from "rogue-engine";

RE.VisualComponent.defineAction({
  type: "Action",
  name: "HTMLUI:Display",
  params: [
    {type: "Component", valueType: "HTMLUI", name: "HTMLUI"} as any, 
    {type: "Boolean", name: "display", value: true}
  ],
  do(args, htmlUI: HTMLUI, display: boolean) {
    htmlUI.display = display;
  },
});

RE.VisualComponent.defineAction({
  type: "Action",
  name: "HTMLUI:IsDisplaying",
  params: [
    {type: "Component", valueType: "HTMLUI", name: "HTMLUI"} as any, 
  ],
  returns: [{type: "Boolean", name: "displaying"}],
  do(args, htmlUI: HTMLUI) {
    return htmlUI.display;
  },
});

RE.VisualComponent.defineAction({
  type: "Action",
  name: "HTMLUI:PointerUp",
  params: [
    {type: "Component", valueType: "HTMLUI", name: "HTMLUI"} as any, 
  ],
  returns: [{type: "Boolean", name: "pointerUp"}],
  do(args, htmlUI: HTMLUI) {
    return htmlUI.pointerUp;
  },
});

RE.VisualComponent.defineAction({
  type: "Action",
  name: "HTMLText:Set",
  params: [
    {type: "Component", valueType: "HTMLText", name: "HTMLText"} as any, 
    {type: "Any", name: "value"}
  ],
  do(args, htmlText: HTMLText, value: any) {
    htmlText.element.textContent = String(value);
  },
});

