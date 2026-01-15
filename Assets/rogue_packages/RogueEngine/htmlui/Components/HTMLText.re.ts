import * as RE from 'rogue-engine';
import * as THREE from 'three';
import HTMLUI from './HTMLUI.re';

@RE.registerComponent
export default class HTMLText extends HTMLUI {
  @RE.props.group("Text", true)
  @RE.props.text()
  get font() {return this._font}
  set font(value: string) {
    this._font = value;

    if (this.element) {
      this.element.style.fontFamily = value;
    }
  }

  private _font = "inherit";

  @RE.props.num(0)
  get fontSize() {return this._fontSize}
  set fontSize(value: number) {
    this._fontSize = value;

    if (this.element) {
      this.element.style.fontSize = value + "rem";
    }
  }
  private _fontSize = 1;

  @RE.props.select()
  get fontWeight() {return this._fontWeight}
  set fontWeight(value: string) {
    this._fontWeight = value;

    if (this.element) {
      this.element.style.fontWeight = value;
    }
  }

  fontWeightOptions = [
    {name: "inherit", value: "inherit"},
    {name: "normal", value: "normal"},
    {name: "bold", value: "bold"},
  ];

  private _fontWeight = "inherit";

  @RE.props.color(true)
  get color() {return this._color}
  set color(value: string) {
    this._color = value;

    if (this.element) {
      this.element.style.color = value;
    }
  }
  private _color = "#fff";

  @RE.props.num()
  get textBorder() {return this._textBorder}
  set textBorder(value: number) {
    this._textBorder = value;
    if (this.element) {
      this.setTextBorder();
    }
  }
  protected _textBorder = 0;

  setTextBorder() {
    const value = this._textBorder;

    if (this.element && (!value || value <= 0)) {
      this.element.style.textShadow = "";
    }
    else if (this.element) {
      this.element.style.textShadow = `
      -${value}px -${value}px 0 ${this._textBorderColor.getStyle()},
      ${value}px -${value}px 0 ${this._textBorderColor.getStyle()}, 
      -${value}px ${value}px 0 ${this._textBorderColor.getStyle()},
      ${value}px ${value}px 0 ${this._textBorderColor.getStyle()}`;
    }
  }

  @RE.props.color()
  get textBorderColor() {return this._textBorderColor}
  set textBorderColor(value: THREE.Color) {
    this._textBorderColor.set(value);
    if (this.element) {
      this.setTextBorder();
    }
  }
  protected _textBorderColor = new THREE.Color("#000");

  @RE.props.text(true)
  get text() {return this._text}
  set text(value: string) {
    this._text = value;
    if (this.element) this.element.textContent = value;
  }
  private _text = `Hello World`;

  awake() {
    this.text = this._text;
    this.element.style.whiteSpace = "pre-wrap";
    super.awake();
    this.textBorder = this._textBorder;
    this.font = this._font;
    this.fontSize = this._fontSize;
    this.fontWeight = this._fontWeight;
    this.color = this._color;
  }
}
