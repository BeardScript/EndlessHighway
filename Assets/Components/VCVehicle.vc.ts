
import * as RE from 'rogue-engine';
import * as THREE from 'three';

@RE.registerComponent
export default class VCVehicle extends RE.VisualComponent {
  @(RE.VisualComponent.vcRequire("VCObstacle", false)) thisObstacle: RE.Component;
  @(RE.VisualComponent.vcRequire("RapierBody", false)) body: RE.Component;
  @RE.props.num() sideSpeed: number = 0;
  @RE.props.num() rotationDegrees: number = 0;
  @RE.props.num() rotationSmoothness: number = 0.5;
  @RE.props.num() laneMovement: number = 0;
  @RE.props.num() laneChangeChance: number = 0;
  isChangingLanes: boolean = false;
  laneMoveDir: number = 1;
  moveAmt: number = 0;
  hitSomething: boolean = false;

  changeLanesHandler = () => this.callMethod("changeLanesHandler");

  static data: any = {
  "fields": [
    {
      "name": "thisObstacle",
      "type": "Component",
      "valueType": "VCObstacle",
      "mode": "Require",
      "config": {}
    },
    {
      "name": "body",
      "type": "Component",
      "valueType": "RapierBody",
      "mode": "Require",
      "config": {}
    },
    {
      "name": "sideSpeed",
      "type": "Number",
      "value": 0,
      "mode": "Inspect",
      "config": {}
    },
    {
      "name": "rotationDegrees",
      "type": "Number",
      "value": 0,
      "mode": "Inspect",
      "config": {}
    },
    {
      "name": "rotationSmoothness",
      "type": "Number",
      "value": 0.5,
      "mode": "Inspect",
      "config": {}
    },
    {
      "name": "laneMovement",
      "type": "Number",
      "value": 0,
      "mode": "Inspect",
      "config": {}
    },
    {
      "name": "laneChangeChance",
      "type": "Number",
      "value": 0,
      "mode": "Inspect",
      "config": {}
    },
    {
      "name": "isChangingLanes",
      "type": "Boolean",
      "value": false
    },
    {
      "name": "laneMoveDir",
      "type": "Number",
      "value": 1
    },
    {
      "name": "moveAmt",
      "type": "Number",
      "value": 0
    },
    {
      "name": "hitSomething",
      "type": "Boolean",
      "value": false
    }
  ],
  "methods": {
    "changeLanesHandler": {
      "type": "Function",
      "blockParams": [],
      "block": [
        {
          "id": "6p3x1m",
          "type": "Action",
          "name": "RE:Vector:Length",
          "params": [
            {
              "id": "3z096n",
              "type": "Action",
              "name": "Rapier:GetLinearVelocity",
              "params": [
                {
                  "type": "Field",
                  "value": "body"
                }
              ]
            }
          ],
          "returns": [
            {
              "type": "Number",
              "name": "totalVelocity"
            }
          ]
        },
        {
          "id": "0z046e",
          "type": "Condition",
          "name": "RE:IF",
          "params": [
            {
              "type": "Expression",
              "valueType": "Boolean",
              "params": [
                "(",
                {
                  "type": "Field",
                  "value": "sideSpeed"
                },
                "<=",
                {
                  "type": "Number",
                  "value": 0
                },
                ")",
                "||",
                "(",
                {
                  "type": "BlockParam",
                  "value": {
                    "type": "Number",
                    "name": "6p3x1m:totalVelocity"
                  }
                },
                "===",
                {
                  "type": "Number",
                  "value": 0
                },
                ")"
              ]
            }
          ],
          "block": [
            {
              "id": "4y464o",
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
          "id": "5m5f6g",
          "type": "Condition",
          "name": "RE:IF",
          "params": [
            {
              "id": "535143",
              "type": "Action",
              "name": "RE:Bool:Not",
              "params": [
                {
                  "type": "Field",
                  "value": "isChangingLanes"
                }
              ]
            }
          ],
          "block": [
            {
              "id": "1x0y3v",
              "type": "Action",
              "name": "Rapier:MoveX",
              "params": [
                {
                  "type": "Field",
                  "value": "body"
                },
                {
                  "type": "Number",
                  "value": 0
                }
              ]
            },
            {
              "id": "646f6g",
              "type": "Action",
              "name": "RE:Random",
              "returns": [
                {
                  "type": "Number",
                  "name": "weMove"
                }
              ]
            },
            {
              "id": "0c4b07",
              "type": "Condition",
              "name": "RE:IF",
              "params": [
                {
                  "type": "Expression",
                  "valueType": "Boolean",
                  "params": [
                    {
                      "type": "BlockParam",
                      "value": {
                        "type": "Number",
                        "name": "646f6g:weMove"
                      }
                    },
                    "<=",
                    {
                      "type": "Field",
                      "value": "laneChangeChance"
                    }
                  ]
                }
              ],
              "block": [
                {
                  "id": "090r0d",
                  "type": "Action",
                  "name": "RE:SetField",
                  "params": [
                    {
                      "type": "String",
                      "value": "isChangingLanes"
                    },
                    {
                      "type": "Boolean",
                      "value": true
                    }
                  ]
                },
                {
                  "id": "0m1w0b",
                  "type": "Condition",
                  "name": "RE:IF",
                  "params": [
                    {
                      "type": "Field",
                      "value": "hitSomething"
                    }
                  ],
                  "block": [
                    {
                      "id": "2t1z2e",
                      "type": "Action",
                      "name": "RE:SetField",
                      "params": [
                        {
                          "type": "String",
                          "value": "laneMoveDir"
                        },
                        {
                          "id": "4q033x",
                          "type": "Action",
                          "name": "RE:Math:Negate",
                          "params": [
                            {
                              "type": "Field",
                              "value": "laneMoveDir"
                            }
                          ]
                        }
                      ]
                    }
                  ],
                  "else": [
                    {
                      "id": "6a6r60",
                      "type": "Action",
                      "name": "RE:SetField",
                      "params": [
                        {
                          "type": "String",
                          "value": "laneMoveDir"
                        },
                        {
                          "id": "2g4a3b",
                          "type": "Action",
                          "name": "RE:RandomRange",
                          "params": [
                            {
                              "type": "Number",
                              "value": -1
                            },
                            {
                              "type": "Number",
                              "value": 1.99
                            },
                            {
                              "type": "Boolean",
                              "value": true
                            }
                          ]
                        }
                      ]
                    }
                  ]
                }
              ]
            }
          ],
          "else": [
            {
              "id": "2n2p0m",
              "type": "Condition",
              "name": "RE:IF",
              "params": [
                {
                  "type": "Expression",
                  "valueType": "Boolean",
                  "params": [
                    {
                      "type": "Field",
                      "value": "moveAmt"
                    },
                    ">=",
                    {
                      "type": "Field",
                      "value": "laneMovement"
                    }
                  ]
                }
              ],
              "block": [
                {
                  "id": "2h3c0s",
                  "type": "Action",
                  "name": "RE:SetField",
                  "params": [
                    {
                      "type": "String",
                      "value": "isChangingLanes"
                    },
                    {
                      "type": "Boolean",
                      "value": false
                    }
                  ]
                },
                {
                  "id": "3m2k1p",
                  "type": "Action",
                  "name": "RE:SetField",
                  "params": [
                    {
                      "type": "String",
                      "value": "moveAmt"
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
              "id": "424p46",
              "type": "Action",
              "name": "RE:Math:Multiply",
              "params": [
                {
                  "type": "Field",
                  "value": "laneMoveDir"
                },
                {
                  "id": "5o3q39",
                  "type": "Action",
                  "name": "RE:Math:DegToRad",
                  "params": [
                    {
                      "type": "Field",
                      "value": "rotationDegrees"
                    }
                  ]
                }
              ],
              "returns": [
                {
                  "type": "Number",
                  "name": "rotSpeed"
                }
              ]
            },
            {
              "id": "626632",
              "type": "Action",
              "name": "RE:Math:Lerp",
              "params": [
                {
                  "id": "2b273r",
                  "type": "Action",
                  "name": "RE:Object3D:GetRotationY",
                  "params": [
                    {
                      "id": "673o5m",
                      "type": "Action",
                      "name": "RE:Local:Object3D"
                    }
                  ]
                },
                {
                  "type": "BlockParam",
                  "value": {
                    "type": "Number",
                    "name": "424p46:rotSpeed"
                  }
                },
                {
                  "type": "Field",
                  "value": "rotationSmoothness"
                }
              ],
              "returns": [
                {
                  "type": "Number",
                  "name": "interpolatedValue"
                }
              ]
            },
            {
              "id": "6x5m31",
              "type": "Action",
              "name": "RE:Object3D:RotateY",
              "params": [
                {
                  "id": "354e3y",
                  "type": "Action",
                  "name": "RE:Local:Object3D"
                },
                {
                  "type": "BlockParam",
                  "value": {
                    "type": "Number",
                    "name": "626632:interpolatedValue"
                  }
                }
              ]
            },
            {
              "id": "0y7134",
              "type": "Action",
              "name": "RE:Math:Multiply",
              "params": [
                {
                  "type": "Field",
                  "value": "sideSpeed"
                },
                {
                  "id": "6u254x",
                  "type": "Action",
                  "name": "RE:DeltaTime"
                }
              ],
              "returns": [
                {
                  "type": "Number",
                  "name": "movement"
                }
              ]
            },
            {
              "id": "0i4g1w",
              "type": "Action",
              "name": "RE:SetField",
              "params": [
                {
                  "type": "String",
                  "value": "moveAmt"
                },
                {
                  "id": "186d0s",
                  "type": "Action",
                  "name": "RE:Math:Add",
                  "params": [
                    {
                      "type": "Field",
                      "value": "moveAmt"
                    },
                    {
                      "type": "BlockParam",
                      "value": {
                        "type": "Number",
                        "name": "0y7134:movement"
                      }
                    }
                  ]
                }
              ]
            },
            {
              "id": "2l6x35",
              "type": "Action",
              "name": "RE:VC:SetField",
              "params": [
                {
                  "type": "Field",
                  "value": "thisObstacle"
                },
                {
                  "type": "Any",
                  "value": "sideSpeed"
                },
                {
                  "type": "Expression",
                  "valueType": "Number",
                  "params": [
                    {
                      "type": "Field",
                      "value": "sideSpeed"
                    },
                    "*",
                    {
                      "type": "Field",
                      "value": "laneMoveDir"
                    }
                  ]
                }
              ]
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
      "id": "6i0x3a",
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
          "id": "6f6b35",
          "type": "Condition",
          "name": "RE:IF",
          "params": [
            {
              "id": "5a6557",
              "type": "Action",
              "name": "RE:Bool:Equals",
              "params": [
                {
                  "id": "5y1569",
                  "type": "Action",
                  "name": "RE:Object3D:GetName",
                  "params": [
                    {
                      "type": "BlockParam",
                      "value": {
                        "type": "Object3D",
                        "name": "6i0x3a:other"
                      }
                    }
                  ]
                },
                {
                  "type": "String",
                  "value": "Player"
                }
              ]
            }
          ],
          "block": [
            {
              "id": "395u2f",
              "type": "Action",
              "name": "RE:VC:RunMethod",
              "params": [
                {
                  "type": "Field",
                  "value": "thisObstacle"
                },
                {
                  "type": "Any",
                  "value": "onCollisionStart"
                },
                {
                  "type": "Params",
                  "value": [
                    {
                      "type": "BlockParam",
                      "value": {
                        "type": "Object3D",
                        "name": "6i0x3a:other"
                      }
                    },
                    {
                      "type": "BlockParam",
                      "value": {
                        "type": "Component",
                        "name": "6i0x3a:otherCollider",
                        "valueType": "RapierCollider"
                      }
                    },
                    {
                      "type": "BlockParam",
                      "value": {
                        "type": "Component",
                        "name": "6i0x3a:ownCollider",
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
        },
        {
          "id": "0r6263",
          "type": "Condition",
          "name": "RE:IF",
          "params": [
            {
              "id": "0c3n35",
              "type": "Action",
              "name": "RE:Bool:Not",
              "params": [
                {
                  "id": "116y5e",
                  "type": "Action",
                  "name": "Rapier:ColliderIsSensor",
                  "params": [
                    {
                      "type": "BlockParam",
                      "value": {
                        "type": "Component",
                        "name": "6i0x3a:otherCollider",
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
              "id": "5j556h",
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
          "id": "6w1a6j",
          "type": "Action",
          "name": "RE:GetComponent",
          "params": [
            {
              "type": "Any",
              "value": "VCVehicle"
            },
            {
              "type": "BlockParam",
              "value": {
                "type": "Object3D",
                "name": "6i0x3a:other"
              }
            }
          ],
          "returns": [
            {
              "type": "Component",
              "name": "otherVehicle",
              "valueType": "VCVehicle"
            }
          ]
        },
        {
          "id": "6p2p24",
          "type": "Condition",
          "name": "RE:IF",
          "params": [
            {
              "id": "3n425w",
              "type": "Action",
              "name": "RE:IsNotDefined",
              "params": [
                {
                  "type": "BlockParam",
                  "value": {
                    "type": "Component",
                    "name": "6w1a6j:otherVehicle",
                    "valueType": "VCObstacle"
                  }
                }
              ]
            }
          ],
          "block": [
            {
              "id": "1w5v00",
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
          "id": "4z4102",
          "type": "Action",
          "name": "RE:VC:GetField",
          "params": [
            {
              "type": "BlockParam",
              "value": {
                "type": "Component",
                "name": "6w1a6j:otherVehicle",
                "valueType": "VCVehicle"
              }
            },
            {
              "type": "Any",
              "value": "thisObstacle"
            }
          ],
          "returns": [
            {
              "type": "Component",
              "name": "otherObstacle",
              "valueType": "VCObstacle"
            }
          ]
        },
        {
          "id": "5a4n6h",
          "type": "Action",
          "name": "RE:Math:Max",
          "params": [
            {
              "id": "4c044t",
              "type": "Action",
              "name": "RE:VC:GetField",
              "params": [
                {
                  "type": "Field",
                  "value": "thisObstacle"
                },
                {
                  "type": "Any",
                  "value": "speed"
                }
              ]
            },
            {
              "id": "1b5u4h",
              "type": "Action",
              "name": "RE:VC:GetField",
              "params": [
                {
                  "type": "BlockParam",
                  "value": {
                    "type": "Component",
                    "name": "4z4102:otherObstacle",
                    "valueType": "VCObstacle"
                  }
                },
                {
                  "type": "Any",
                  "value": "speed"
                }
              ]
            }
          ],
          "returns": [
            {
              "type": "Number",
              "name": "biggest"
            }
          ]
        },
        {
          "id": "5w030l",
          "type": "Action",
          "name": "RE:VC:SetField",
          "params": [
            {
              "type": "Field",
              "value": "thisObstacle"
            },
            {
              "type": "Any",
              "value": "speed"
            },
            {
              "type": "BlockParam",
              "value": {
                "type": "Number",
                "name": "5a4n6h:biggest"
              }
            }
          ]
        },
        {
          "id": "5q2y12",
          "type": "Action",
          "name": "RE:VC:SetField",
          "params": [
            {
              "type": "BlockParam",
              "value": {
                "type": "Component",
                "name": "6w1a6j:otherVehicle",
                "valueType": "VCObstacle"
              }
            },
            {
              "type": "Any",
              "value": "speed"
            },
            {
              "type": "BlockParam",
              "value": {
                "type": "Number",
                "name": "5a4n6h:biggest"
              }
            }
          ]
        },
        {
          "id": "432k5b",
          "type": "Action",
          "name": "RE:SetField",
          "params": [
            {
              "type": "String",
              "value": "isChangingLanes"
            },
            {
              "type": "Boolean",
              "value": false
            }
          ]
        },
        {
          "id": "2a4q41",
          "type": "Action",
          "name": "RE:SetField",
          "params": [
            {
              "type": "String",
              "value": "moveAmt"
            },
            {
              "type": "Number",
              "value": 0
            }
          ]
        },
        {
          "id": "06064d",
          "type": "Action",
          "name": "RE:SetField",
          "params": [
            {
              "type": "String",
              "value": "hitSomething"
            },
            {
              "type": "Boolean",
              "value": true
            }
          ]
        }
      ]
    }
  ],
  "update": [
    {
      "id": "4i2u27",
      "type": "Action",
      "name": "RE:RunMethod",
      "params": [
        {
          "type": "String",
          "value": "changeLanesHandler"
        },
        {
          "type": "Params",
          "value": []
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
}
