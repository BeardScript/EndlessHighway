import HTMLUI from '@RE/RogueEngine/htmlui/Components/HTMLUI.re';
import HTMLUICss from '@RE/RogueEngine/htmlui/Components/HTMLUICss.re';
import * as RE from 'rogue-engine';
import * as THREE from 'three';

const REditor = window["rogue-editor"];

@RE.registerComponent
export default class HTMLUIEditor extends RE.Component {
  static isEditorComponent = true;

  selected: THREE.Object3D;
  uiContainer = document.createElement("div");
  uiSelector = document.createElement("div");

  private handleOnObjectSelected = { stop: () => { } };
  private handleOnObjectAdded = { stop: () => { } };
  private handleOnComponentAdded = { stop: () => { } };
  private handleOnComponentRemoved = { stop: () => { } };

  private handleOnPlay = { stop: () => { } };

  private onObjectAdded = (object: THREE.Object3D) => {
    // // if (object.userData.isEditorObject) return;
    // RE.onNextFrame(() => {
    //   if (!object.parent) return;
    //   // const htmlUI = HTMLUI.get(object.parent);
    //   // htmlUI && console.log("Object Added");
    //   // console.log(htmlUI);
    //   // htmlUI?.awake();
      

    //   const htmlUI = HTMLUI.get(object.parent);
    //   if (htmlUI) console.log("Object Added", object.parent.name);
    //   htmlUI?.awake();
    //   // object.parent.traverse(obj => {
    //   //   const htmlUI = HTMLUI.get(obj);
    //   //   htmlUI?.awake();
    //   // });
    // });
  }

  private onObjectSelected = (object: THREE.Object3D) => {
    const htmlUI = HTMLUI.get(object);
    if (htmlUI) {
      this.uiSelector
    }
  }

  private onComponentAdded = (component: RE.Component) => {
    console.log("Component Added");
    component instanceof HTMLUI && component.awake();
  }

  private onComponentRemoved = (component: RE.Component) => {
    console.log("Component Removed");
    component instanceof HTMLUI && component.element.remove();
  }

  private onKeyDown = (e: KeyboardEvent) => {
    this.uiContainer.style.pointerEvents = e.altKey ? "visible" : "none";
  }

  start() {
    this.removeOldSelector();
    this.uiSelector = document.createElement("div");
    this.uiSelector.id = "htmlui-editor-selector";
    this.uiSelector.style.position = "absolute";
    this.uiSelector.style.width = "0";
    this.uiSelector.style.height = "0";
    this.uiSelector.style.outline = "none";
    this.uiSelector.style.pointerEvents = "none";

    this.uiContainer = document.createElement("div");
    this.uiContainer.id = "hmlui-container";
    this.uiContainer.style.pointerEvents = "none";
    this.uiContainer.style.position = "absolute";
    this.uiContainer.style.width = "100%";
    this.uiContainer.style.height = "100%";
    this.uiContainer.style.top = "0";
    this.uiContainer.style.overflow = "hidden";

    // this.uiContainer.onpointermove = e => e.preventDefault()

    window.addEventListener("keydown", this.onKeyDown);
    window.addEventListener("keyup", this.onKeyDown);

    document.body.append(this.uiSelector);

    document.getElementById(this.uiContainer.id)?.remove();

    RE.App.sceneController.rogueDOMContainer.append(this.uiContainer);

    // const roots = RE.getComponents(HTMLUI);

    // roots.forEach(root => {
    //   root?.object3d.traverse(obj => {
    //     const htmlUI = HTMLUI.get(obj);
    //     htmlUI?.awake();
    //   });
    // });

    RE.App.currentScene.traverse(obj => {
      const htmlUI = HTMLUI.get(obj);
      const htmlStyles = HTMLUICss.get(obj);
      htmlUI?.awake();
      htmlStyles?.awake();
    });

    this.handleOnObjectAdded.stop();
    this.handleOnComponentAdded.stop();
    this.handleOnComponentRemoved.stop();
    this.handleOnPlay.stop();

    this.handleOnObjectAdded = RE.onObjectAdded(this.onObjectAdded);
    this.handleOnComponentAdded = RE.onComponentAdded(this.onComponentAdded);
    this.handleOnComponentRemoved = RE.onComponentRemoved(this.onComponentRemoved);

    this.handleOnPlay = RE.Runtime.onPlay(() => {
      this.handleOnObjectAdded.stop();
      this.handleOnComponentAdded.stop();
      this.handleOnComponentRemoved.stop();
      this.uiContainer.remove();
      this.uiSelector.remove();
      window.removeEventListener("keydown", this.onKeyDown);
      window.removeEventListener("keyup", this.onKeyDown);
    });
  }

  selectedHTMLUI: HTMLUI;
  selectedIndex: number;
  curParent: THREE.Object3D;

  update() {
    if (this.selected !== REditor.Project.selectedObjects[0]) {
      this.selected = REditor.Project.selectedObjects[0];
      this.removeSelector();

      this.curParent = this.selected?.parent as THREE.Object3D;
      this.selectedHTMLUI = HTMLUI.get(this.selected);

      if (!this.selected?.parent) return;

      this.selectedIndex = this.curParent.children.indexOf(this.selected);

      let parentOrItself = HTMLUI.get(this.selected.parent) || this.selectedHTMLUI;
      parentOrItself?.awake();

      if (!this.selectedHTMLUI) return;
      
      this.setupSelector();
    }

    if (this.selected && this.selectedHTMLUI) {
      if (!this.selectedHTMLUI.display) this.removeSelector();
      else this.setupSelector();

      if (this.curParent !== this.selected.parent) {
        this.curParent = this.selected.parent as THREE.Object3D;
        let parentOrItself = HTMLUI.get(this.curParent) || this.selectedHTMLUI;
        parentOrItself?.awake();
      } else {
        const curIndex = this.curParent.children.indexOf(this.selected) as number;
    
        if (this.selectedIndex !== curIndex) {
          this.selectedIndex = curIndex;
          let parentOrItself = HTMLUI.get(this.curParent) || this.selectedHTMLUI;
          parentOrItself?.awake();
        }
      }
    }
  }

  setupSelector() {
    const rect = this.selectedHTMLUI.element.getBoundingClientRect();

    this.uiSelector.style.width = rect.width + "px";
    this.uiSelector.style.height = rect.height + "px";
    this.uiSelector.style.left = (rect.left) + "px";
    this.uiSelector.style.top = (rect.top) + "px";
    this.uiSelector.style.outline = "solid 2px #99f";
  }

  removeOldSelector() {
    const selector = document.getElementById("htmlui-editor-selector");
    selector?.remove();
  }

  removeSelector() {
    this.uiSelector.style.width = "0";
    this.uiSelector.style.height = "0";
    this.uiSelector.style.outline = "none";
  }

  clearHMLElement(elem: HTMLElement) {
    let nodes: ChildNode[] = [];
    elem.childNodes.forEach(node => nodes.push(node));
    nodes.forEach(node => node.remove());
  }

  getRootHTMLUI(selected: THREE.Object3D) {
    let root = HTMLUI.get(selected);

    selected.traverseAncestors(obj => {
      const parentHTMLUI = HTMLUI.get(obj);
      if (parentHTMLUI) root = parentHTMLUI;
    });

    return root;
  }

  onBeforeRemoved() {
    this.handleOnObjectAdded.stop();
    this.handleOnComponentAdded.stop();
    this.handleOnComponentRemoved.stop();
    this.handleOnPlay.stop();
    window.removeEventListener("keydown", this.onKeyDown);
    window.removeEventListener("keyup", this.onKeyDown);
  }
}
