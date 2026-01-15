
import * as RE from 'rogue-engine';
import * as THREE from 'three';

@RE.registerComponent
export default class VCObstacle extends RE.VisualComponent {
  @(RE.VisualComponent.vcRequire("VCProceduralScroller", true)) gameLogic: RE.Component;
  @(RE.VisualComponent.vcRequire("RapierBody", false)) body: RE.Component;
  @RE.props.num() speed: number = 15;
  @RE.props.num() sideSpeed: number = 0;

  onCollisionStart = (other: THREE.Object3D, otherCollider: RE.Component, ownCollider: RE.Component) => this.callMethod("onCollisionStart", other, otherCollider, ownCollider);

  static data: any = {
  "fields": [
    {
      "name": "gameLogic",
      "type": "Component",
      "valueType": "VCProceduralScroller",
      "mode": "Require",
      "config": {
        "inAncestor": true
      }
    },
    {
      "name": "body",
      "type": "Component",
      "valueType": "RapierBody",
      "mode": "Require",
      "config": {}
    },
    {
      "name": "speed",
      "type": "Number",
      "value": 15,
      "mode": "Inspect",
      "config": {}
    },
    {
      "name": "sideSpeed",
      "type": "Number",
      "value": 0,
      "mode": "Inspect",
      "config": {}
    }
  ],
  "methods": {
    "onCollisionStart": {
      "type": "Function",
      "blockParams": [
        {
          "type": "Object3D",
          "name": "other"
        },
        {
          "type": "Component",
          "name": "otherCollider",
          "valueType": "RapierCollider"
        },
        {
          "type": "Component",
          "name": "ownCollider",
          "valueType": "RapierCollider"
        }
      ],
      "block": [
        {
          "id": "611f49",
          "type": "Condition",
          "name": "RE:IF",
          "params": [
            {
              "type": "Expression",
              "valueType": "Boolean",
              "params": [
                {
                  "type": "Action",
                  "name": "Rapier:ColliderIsSensor",
                  "params": [
                    {
                      "type": "BlockParam",
                      "value": {
                        "type": "Component",
                        "name": "onCollisionStart:otherCollider",
                        "valueType": "RapierCollider"
                      }
                    }
                  ]
                },
                "||",
                {
                  "type": "Action",
                  "name": "Rapier:ColliderIsSensor",
                  "params": [
                    {
                      "type": "BlockParam",
                      "value": {
                        "type": "Component",
                        "name": "onCollisionStart:ownCollider",
                        "valueType": "RapierCollider"
                      }
                    }
                  ]
                }
              ]
            }
          ],
          "block": [
            {
              "id": "2p5s34",
              "type": "Action",
              "name": "RE:Return",
              "params": [
                null
              ],
              "returns": [
                {
                  "type": "Undefined",
                  "name": "return"
                }
              ]
            }
          ]
        },
        {
          "id": "5k5c2y",
          "type": "Condition",
          "name": "RE:IF",
          "params": [
            {
              "type": "Expression",
              "valueType": "Boolean",
              "params": [
                {
                  "type": "Action",
                  "name": "RE:Object3D:GetName",
                  "params": [
                    {
                      "type": "BlockParam",
                      "value": {
                        "type": "Object3D",
                        "name": "onCollisionStart:other"
                      }
                    }
                  ]
                },
                "!==",
                {
                  "type": "String",
                  "value": "Player"
                }
              ]
            }
          ],
          "block": [
            {
              "id": "4t2g4v",
              "type": "Action",
              "name": "RE:Return",
              "params": [
                null
              ],
              "returns": [
                {
                  "type": "Undefined",
                  "name": "return"
                }
              ]
            }
          ]
        },
        {
          "id": "1f2q24",
          "type": "Action",
          "name": "RE:VC:SetField",
          "params": [
            {
              "type": "Field",
              "value": "gameLogic"
            },
            {
              "type": "Any",
              "value": "gameState"
            },
            {
              "type": "String",
              "value": "over"
            }
          ]
        },
        {
          "id": "424o02",
          "type": "Action",
          "name": "RE:GetComponent",
          "params": [
            {
              "type": "Any",
              "value": "VCScrollerController"
            },
            {
              "type": "BlockParam",
              "value": {
                "type": "Object3D",
                "name": "onCollisionStart:other"
              }
            }
          ],
          "returns": [
            {
              "type": "Component",
              "name": "playerController",
              "valueType": "VCScrollerController"
            }
          ]
        },
        {
          "id": "1n6s62",
          "type": "Action",
          "name": "RE:VC:SetField",
          "params": [
            {
              "type": "BlockParam",
              "value": {
                "type": "Component",
                "name": "424o02:playerController",
                "valueType": "VCScrollerController"
              }
            },
            {
              "type": "Any",
              "value": "sideSpeed"
            },
            {
              "type": "Number",
              "value": 0
            }
          ]
        }
      ],
      "return": {
        "type": "Undefined"
      }
    }
  },
  "awake": [],
  "start": [
    {
      "id": "3d3d5h",
      "type": "Event",
      "name": "Rapier:OnCollisionStart",
      "params": [
        {
          "id": "3c135q",
          "type": "Action",
          "name": "RE:Local:Object3D"
        }
      ],
      "block": [
        {
          "id": "6d4923",
          "type": "Action",
          "name": "RE:RunMethod",
          "params": [
            {
              "type": "String",
              "value": "onCollisionStart"
            },
            {
              "type": "Params",
              "value": [
                {
                  "type": "BlockParam",
                  "value": {
                    "type": "Object3D",
                    "name": "3d3d5h:other"
                  }
                },
                {
                  "type": "BlockParam",
                  "value": {
                    "type": "Component",
                    "name": "3d3d5h:otherCollider",
                    "valueType": "RapierCollider"
                  }
                },
                {
                  "type": "BlockParam",
                  "value": {
                    "type": "Component",
                    "name": "3d3d5h:ownCollider",
                    "valueType": "RapierCollider"
                  }
                }
              ]
            }
          ],
          "returns": [
            {
              "type": "Undefined",
              "name": "value"
            }
          ]
        }
      ]
    }
  ],
  "update": []
}
}
