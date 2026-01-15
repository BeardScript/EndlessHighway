
import * as RE from 'rogue-engine';
import * as THREE from 'three';

@RE.registerComponent
export default class VCVehicleController extends RE.VisualComponent {
  @RE.props.num() rotationDegrees: number = 10;
  @RE.props.num() smoothness: number = 0.5;
  @RE.props.audio(true) engineSFX: THREE.Audio;
  @RE.props.audio(true) crashSFX: THREE.Audio;
  gameLogic: RE.Component;

  static data: any = {
  "fields": [
    {
      "name": "rotationDegrees",
      "type": "Number",
      "value": 10,
      "mode": "Inspect",
      "config": {}
    },
    {
      "name": "smoothness",
      "type": "Number",
      "value": 0.5,
      "mode": "Inspect",
      "config": {}
    },
    {
      "name": "engineSFX",
      "type": "Audio",
      "mode": "Inspect",
      "config": {
        "isPositional": true
      }
    },
    {
      "name": "crashSFX",
      "type": "Audio",
      "mode": "Inspect",
      "config": {
        "isPositional": true
      }
    },
    {
      "name": "gameLogic",
      "type": "Component",
      "valueType": "VCProceduralScroller"
    }
  ],
  "methods": {},
  "awake": [],
  "start": [
    {
      "id": "4x5w0c",
      "type": "Action",
      "name": "RE:Audio:SetLoop",
      "params": [
        {
          "type": "Field",
          "value": "engineSFX"
        },
        {
          "type": "Boolean",
          "value": true
        }
      ]
    },
    {
      "id": "0o4c64",
      "type": "Action",
      "name": "RE:Audio:Play",
      "params": [
        {
          "type": "Field",
          "value": "engineSFX"
        },
        {
          "type": "Number",
          "value": 0
        }
      ]
    },
    {
      "id": "3p116a",
      "type": "Action",
      "name": "RE:SetField",
      "params": [
        {
          "type": "String",
          "value": "gameLogic"
        },
        {
          "id": "6c5m67",
          "type": "Action",
          "name": "RE:GetComponent",
          "params": [
            {
              "type": "Any",
              "value": "VCProceduralScroller"
            },
            {
              "id": "2y0l5v",
              "type": "Action",
              "name": "RE:Scene"
            }
          ]
        }
      ]
    }
  ],
  "update": [
    {
      "id": "5d3v58",
      "type": "Condition",
      "name": "RE:IF",
      "params": [
        {
          "type": "Expression",
          "valueType": "Boolean",
          "params": [
            {
              "type": "Action",
              "name": "RE:VC:GetField",
              "params": [
                {
                  "type": "Field",
                  "value": "gameLogic"
                },
                {
                  "type": "Any",
                  "value": "gameState"
                }
              ]
            },
            "===",
            {
              "type": "String",
              "value": "over"
            },
            "&&",
            {
              "type": "Action",
              "name": "RE:Audio:IsPlaying",
              "params": [
                {
                  "type": "Field",
                  "value": "engineSFX"
                }
              ]
            }
          ]
        }
      ],
      "block": [
        {
          "id": "62006c",
          "type": "Action",
          "name": "RE:Audio:Stop",
          "params": [
            {
              "type": "Field",
              "value": "engineSFX"
            }
          ]
        },
        {
          "id": "322b52",
          "type": "Action",
          "name": "RE:Audio:Play",
          "params": [
            {
              "type": "Field",
              "value": "crashSFX"
            },
            {
              "type": "Number",
              "value": 0
            }
          ]
        }
      ]
    },
    {
      "id": "336p0q",
      "type": "Condition",
      "name": "RE:IF",
      "params": [
        {
          "id": "5w5t52",
          "type": "Action",
          "name": "RE:Bool:Not",
          "params": [
            {
              "id": "511x5b",
              "type": "Action",
              "name": "RE:Bool:Equals",
              "params": [
                {
                  "id": "0p6948",
                  "type": "Action",
                  "name": "RE:VC:GetField",
                  "params": [
                    {
                      "type": "Field",
                      "value": "gameLogic"
                    },
                    {
                      "type": "Any",
                      "value": "gameState"
                    }
                  ]
                },
                {
                  "type": "String",
                  "value": "started"
                }
              ]
            }
          ]
        }
      ],
      "block": [
        {
          "id": "231r5g",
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
      "id": "6i092a",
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
          "name": "moveY"
        }
      ]
    },
    {
      "id": "6o1j17",
      "type": "Action",
      "name": "RE:Var",
      "params": [
        {
          "type": "Expression",
          "valueType": "Number",
          "params": [
            "-",
            {
              "type": "BlockParam",
              "value": {
                "type": "Number",
                "name": "6i092a:moveX"
              }
            },
            "*",
            {
              "type": "Action",
              "name": "RE:Math:DegToRad",
              "params": [
                {
                  "type": "Field",
                  "value": "rotationDegrees"
                }
              ]
            }
          ]
        }
      ],
      "returns": [
        {
          "type": "Number",
          "name": "speed"
        }
      ]
    },
    {
      "id": "705q5m",
      "type": "Action",
      "name": "RE:Object3D:RotateY",
      "params": [
        {
          "id": "1f263u",
          "type": "Action",
          "name": "RE:Local:Object3D"
        },
        {
          "id": "0m3k36",
          "type": "Action",
          "name": "RE:Math:Lerp",
          "params": [
            {
              "id": "0l3z73",
              "type": "Action",
              "name": "RE:Object3D:GetRotationY",
              "params": [
                {
                  "id": "1d0k6k",
                  "type": "Action",
                  "name": "RE:Local:Object3D"
                }
              ]
            },
            {
              "type": "BlockParam",
              "value": {
                "type": "Number",
                "name": "6o1j17:speed"
              }
            },
            {
              "type": "Field",
              "value": "smoothness"
            }
          ]
        }
      ]
    }
  ]
}
}
