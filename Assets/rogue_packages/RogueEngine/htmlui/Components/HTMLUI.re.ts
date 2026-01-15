import * as RE from 'rogue-engine';
import * as THREE from 'three';

@RE.registerComponent
export default class HTMLUI extends RE.Component {
  element = document.createElement("div");

  @RE.props.checkbox()
  get display() {return this._display}
  set display(value: boolean) {
    this._display = value;

    if (this.element) {
      if (value) this.element.style.display = "flex";
      else this.element.style.display = "none";
    }
  }

  private _display = true;


  @RE.props.list.text()
  get classes() {return this._classes}
  set classes(value: string[]) {
    this._classes = value;

    if (this.element) {
      let classes: string[] = [];
      this.element.classList.forEach(c => classes.push(c));
      classes.forEach(c => this.element.classList.remove(c));
      value.forEach(className => {
        if (!className) return;
        this.element.classList.add(className);
      })
    }
  }

  private _classes: string[] = [];

  @RE.props.group("Transform", true)
  @RE.props.text()
  get width() {return this._width}
  set width(value: string) {
    this._width = value;

    if (this.element) {
      this.element.style.width = value;
    }
  }

  private _width = "auto";

  @RE.props.text()
  get height() {return this._height}
  set height(value: string) {
    this._height = value;

    if (this.element) {
      this.element.style.height = value;
    }
  }

  private _height = "auto";

  @RE.props.text()
  get padding() {return this._padding}
  set padding(value: string) {
    this._padding = value;

    if (this.element) {
      this.element.style.padding = value;
    }
  }

  private _padding = "0";

  @RE.props.text()
  get margin() {return this._margin}
  set margin(value: string) {
    this._margin = value;

    if (this.element) {
      this.element.style.margin = value;
    }
  }

  private _margin = "0";

  @RE.props.group("Aesthetic", true)
  @RE.props.select()
  get cursor() {return this._cursor}
  set cursor(value: string) {
    this._cursor = value;

    if (this.element) {
      this.element.style.cursor = value;
    }
  }
  cursorOptions = [
    {name: "default", value: "default"},
    {name: "pointer", value: "pointer"},
  ];
  private _cursor = "default";

  @RE.props.select()
  get textAlign() {return this._textAlign}
  set textAlign(value: string) {
    this._textAlign = value;

    if (this.element) {
      this.element.style.textAlign = value;
    }
  }
  textAlignOptions = [
    {name: "inherit", value: "inherit"},
    {name: "center", value: "center"},
    {name: "justify", value: "justify"},
    {name: "left", value: "left"},
    {name: "right", value: "right"},
    {name: "start", value: "start"},
    {name: "end", value: "end"},
  ];
  private _textAlign = "inherit";

  @RE.props.color(true)
  get backgroundColor() {return this._backgroundColor}
  set backgroundColor(value: string) {
    this._backgroundColor = value;

    if (this.element) {
      this.element.style.backgroundColor = value;
    }
  }
  private _backgroundColor = "none";

  @RE.props.text()
  get background() {return this._background}
  set background(value: string) {
    this._background = value;

    if (this.element) {
      this.element.style.background = value;
    }
  }
  private _background = "none";

  @RE.props.select()
  get borderStyle() {return this._borderStyle}
  set borderStyle(value: string) {
    this._borderStyle = value;

    if (this.element) {
      this.element.style.borderStyle = value;
    }
  }
  borderStyleOptions = [
    {name: "none", value: "none"},
    {name: "solid", value: "solid"},
    {name: "dashed", value: "dashed"},
  ];
  private _borderStyle = "none";

  @RE.props.num()
  get border() {return this._border}
  set border(value: number) {
    this._border = value;

    if (this.element) {
      this.element.style.borderWidth = value + "px";
    }
  }
  private _border = 0;

  @RE.props.color()
  get borderColor() {return this._borderColor}
  set borderColor(value: THREE.Color) {
    this._borderColor.set(value.getHex());

    if (this.element) {
      this.element.style.borderColor = value.getStyle();
    }
  }
  private _borderColor = new THREE.Color();

  pointerUp = false;

  awake() {
    // this.element.style.pointerEvents = "all";
    this.element.style.position = "relative";
    this.element.style.flexWrap = "wrap";
    this.display = this._display;

    this.backgroundColor = this._backgroundColor;
    this.cursor = this._cursor;
    this.border = this._border;
    this.borderColor = this._borderColor;
    this.textAlign = this._textAlign || "inherit";

    if (!this.object3d.parent) {
      this.addToContainer();
    } else {
      const parentElem = HTMLUI.get(this.object3d.parent);
      if (!parentElem) {
        this.addToContainer();
      } else {
        this.addToParent();
      }
    }

    this.object3d.children.forEach((child, i) => {
      const htmlUI = HTMLUI.get(child);
      if (!htmlUI) return;
      this.element.append(htmlUI.element);
    });

    this.element.onpointerup = (e) => {
      this.pointerUp = true;
      e.stopPropagation();

      if (!RE.Runtime.isRunning) {
        if (!e.altKey) return;
        const next = RE.onNextFrame;
        next(() => next(() => next(() => {
          window["rogue-editor"].Project.selectObject(this.object3d);
        })));
      }
    }
  }

  afterUpdate(): void {
    this.pointerUp = false;
  }

  clearHMLElement(elem: HTMLElement) {
    let nodes: ChildNode[] = [];
    elem.childNodes.forEach(node => nodes.push(node));
    nodes.forEach(node => node.remove());
  }

  addToContainer() {
    if (RE.Runtime.isRunning) {
      RE.Runtime.uiContainer.append(this.element);
    } else {
      const htmluiEditor = document.getElementById("hmlui-container")
      if (htmluiEditor) {
        htmluiEditor.append(this.element);
      }
    }
  }

  addToParent() {
    if (!this.object3d.parent) return;
    const parentElem = HTMLUI.get(this.object3d.parent);
    const i = this.object3d.parent.children.indexOf(this.object3d);

    if (!parentElem || i < 0) return;

    if (i === 0) {
      parentElem?.element?.prepend(this.element);
    } else {
      const beforeSibling = parentElem.element.childNodes[i - 1];
      const afterSibling = parentElem.element.childNodes[i + 1];
      if (beforeSibling) {
        beforeSibling.after(this.element);
      } 
      else if (afterSibling) {
        afterSibling.before(this.element);
      } else {
        parentElem?.element?.append(this.element);
      }
    }
  }
}
