import * as RE from 'rogue-engine';
import HTMLUI from './HTMLUI.re';

@RE.registerComponent
export default class HTMLFlex extends HTMLUI {
  @RE.props.group("Flex", true)
  @RE.props.num()
  get gap() {return this._gap}
  set gap(value: number) {
    this._gap = value;

    if (this.element) {
      this.element.style.gap = value + "rem";
    }
  }
  private _gap = 0;

  @RE.props.num()
  get flexGrow() {return this._flexGrow}
  set flexGrow(value: number) {
    this._flexGrow = value;

    if (this.element) {
      this.element.style.flexGrow = value + "";
    }
  }
  private _flexGrow = 0;

  @RE.props.select()
  get direction() {return this._direction}
  set direction(value: string) {
    this._direction = value;

    if (this.element) {
      this.element.style.flexDirection = value;
    }
  }
  directionOptions = [
    {name: "row", value: "row"},
    {name: "column", value: "column"},
    {name: "row-reverse", value: "row-reverse"},
    {name: "column-reverse", value: "column-reverse"},
  ];
  private _direction = "row";

  @RE.props.select()
  get justifyContent() {return this._justifyContent}
  set justifyContent(value: string) {
    this._justifyContent = value;

    if (this.element) {
      this.element.style.justifyContent = value;
    }
  }
  justifyContentOptions = [
    {name: "normal", value: "normal"},
    {name: "center", value: "center"},
    {name: "start", value: "flex-start"},
    {name: "end", value: "flex-end"},
  ];
  private _justifyContent = "normal";

  @RE.props.select()
  get alignContent() {return this._alignContent}
  set alignContent(value: string) {
    this._alignContent = value;

    if (this.element) {
      this.element.style.alignContent = value;
    }
  }
  alignContentOptions = [
    {name: "normal", value: "normal"},
    {name: "center", value: "center"},
    {name: "start", value: "flex-start"},
    {name: "end", value: "flex-end"},
  ];
  private _alignContent = "normal";

  @RE.props.select()
  get alignItems() {return this._alignItems}
  set alignItems(value: string) {
    this._alignItems = value;

    if (this.element) {
      this.element.style.alignItems = value;
    }
  }
  alignItemsOptions = [
    {name: "normal", value: "normal"},
    {name: "center", value: "center"},
    {name: "start", value: "flex-start"},
    {name: "end", value: "flex-end"},
  ];
  private _alignItems = "normal";

  awake() {
    this.element.style.flexWrap = "wrap";
    this.direction = this._direction;
    this.justifyContent = this._justifyContent;
    this.alignContent = this._alignContent;
    this.alignItems = this._alignItems;
    super.awake();
  }
}
