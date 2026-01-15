import * as RE from 'rogue-engine';

@RE.registerComponent
export default class HTMLUICss extends RE.Component {
  @RE.props.group("Styles")
  @RE.props.code("html")
  get css() {return this._css}
  set css(value: string) {
    this._css = value;
    if (this.element) this.element.innerHTML = this._css;
  }
  protected _css = 
`<style>

</style>`;

  element: HTMLElement = document.createElement("div");

  awake() {
    this.css = this._css;

    if (RE.Runtime.isRunning) {
      RE.Runtime.uiContainer.prepend(this.element);
    } else {
      const htmluiEditor = document.getElementById("hmlui-container")
      if (htmluiEditor) {
        htmluiEditor.prepend(this.element);
      }
    }
  }
}
