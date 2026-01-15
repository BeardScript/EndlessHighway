
import * as RE from 'rogue-engine';
import * as THREE from 'three';

@RE.registerComponent
export default class VCScrollerController extends RE.VisualComponent {
  @RE.props.num() sideSpeed: number = 10;
  @(RE.VisualComponent.vcRequire("RapierBody", false)) body: RE.Component;


  static data: any = {
  "fields": [
    {
      "name": "sideSpeed",
      "type": "Number",
      "value": 10,
      "mode": "Inspect",
      "config": {}
    },
    {
      "name": "body",
      "type": "Component",
      "valueType": "RapierBody",
      "mode": "Require",
      "config": {}
    }
  ],
  "methods": {},
  "awake": [],
  "start": [],
  "update": [
    {
      "id": "6y6m3p",
      "type": "Action",
      "name": "RE:Input:GetAxes",
      "params": [
        {
          "type": "String",
          "value": "Move"
        }
      ],
      "returns": [
        {
          "type": "Number",
          "name": "moveX"
        },
        {
          "type": "Number",
          "name": "y"
        }
      ]
    },
    {
      "id": "5u0t16",
      "type": "Action",
      "name": "Rapier:Move",
      "params": [
        {
          "type": "Field",
          "value": "body"
        },
        {
          "type": "Vector3",
          "value": {
            "x": {
              "type": "BlockParam",
              "value": {
                "type": "Number",
                "name": "6y6m3p:moveX"
              }
            },
            "y": {
              "type": "Number",
              "value": 0
            },
            "z": {
              "type": "Number",
              "value": 0
            }
          }
        },
        {
          "type": "Field",
          "value": "sideSpeed"
        }
      ]
    }
  ]
}
}
