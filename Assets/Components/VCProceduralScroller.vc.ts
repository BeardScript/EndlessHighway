
import * as RE from 'rogue-engine';
import * as THREE from 'three';

@RE.registerComponent
export default class VCProceduralScroller extends RE.VisualComponent {
  @RE.props.num() tileAmount: number = 10;
  @RE.props.num() tileDistance: number = 10;
  @RE.props.num() tileStartAt: number = -10;
  @RE.props.num() tileSpeed: number = 10;
  @RE.props.num() swapDistance: number = -40;
  @RE.props.num() obstaclesPerTile: number = 3;
  @RE.props.num() booster: number = 1;
  @RE.props.prefab() tilePrefab: RE.Prefab;
  @RE.props.prefab() playerPrefab: RE.Prefab;
  @RE.props.component("HTMLUI") startGameUI: RE.Component;
  @RE.props.component("HTMLUI") inGameUI: RE.Component;
  @RE.props.component("HTMLUI") gameOverUI: RE.Component;
  @RE.props.component("HTMLText") scoreUI: RE.Component;
  @RE.props.component("HTMLText") finalScoreUI: RE.Component;
  @RE.props.component("HTMLUI") restartButton: RE.Component;
  gameState: string = "ready";
  score: number = 0;
  curTileSpeed: number = 0;
  instantiateCount: number = 0;
  curTiles: THREE.Object3D[] = [] = [];
  obstacles: any[] = [] = [];
  playerController: RE.Component;

  startGame = () => this.callMethod("startGame");
  generateTiles = () => this.callMethod("generateTiles");
  moveTiles = () => this.callMethod("moveTiles");
  moveObstacles = () => this.callMethod("moveObstacles");
  cleanupScene = () => this.callMethod("cleanupScene");
  setScore = (score: number) => this.callMethod("setScore", score);
  swapTile = (tile: THREE.Object3D) => this.callMethod("swapTile", tile);
  instantiateObstacles = (tile: THREE.Object3D) => this.callMethod("instantiateObstacles", tile);
  stopObstacles = () => this.callMethod("stopObstacles");

  static data: any = {
  "fields": [
    {
      "name": "tileAmount",
      "type": "Number",
      "value": 10,
      "mode": "Inspect",
      "config": {}
    },
    {
      "name": "tileDistance",
      "type": "Number",
      "value": 10,
      "mode": "Inspect",
      "config": {}
    },
    {
      "name": "tileStartAt",
      "type": "Number",
      "value": -10,
      "mode": "Inspect",
      "config": {}
    },
    {
      "name": "tileSpeed",
      "type": "Number",
      "value": 10,
      "mode": "Inspect",
      "config": {}
    },
    {
      "name": "swapDistance",
      "type": "Number",
      "value": -40,
      "mode": "Inspect",
      "config": {}
    },
    {
      "name": "obstaclesPerTile",
      "type": "Number",
      "value": 3,
      "mode": "Inspect",
      "config": {}
    },
    {
      "name": "booster",
      "type": "Number",
      "value": 1,
      "mode": "Inspect",
      "config": {}
    },
    {
      "name": "tilePrefab",
      "type": "Prefab",
      "mode": "Inspect"
    },
    {
      "name": "playerPrefab",
      "type": "Prefab",
      "mode": "Inspect"
    },
    {
      "name": "startGameUI",
      "type": "Component",
      "valueType": "HTMLUI",
      "mode": "Inspect",
      "config": {}
    },
    {
      "name": "inGameUI",
      "type": "Component",
      "valueType": "HTMLUI",
      "mode": "Inspect",
      "config": {}
    },
    {
      "name": "gameOverUI",
      "type": "Component",
      "valueType": "HTMLUI",
      "mode": "Inspect",
      "config": {}
    },
    {
      "name": "scoreUI",
      "type": "Component",
      "valueType": "HTMLText",
      "mode": "Inspect",
      "config": {}
    },
    {
      "name": "finalScoreUI",
      "type": "Component",
      "valueType": "HTMLText",
      "mode": "Inspect",
      "config": {}
    },
    {
      "name": "restartButton",
      "type": "Component",
      "valueType": "HTMLUI",
      "mode": "Inspect",
      "config": {}
    },
    {
      "name": "gameState",
      "type": "String",
      "value": "ready"
    },
    {
      "name": "score",
      "type": "Number",
      "value": 0
    },
    {
      "name": "curTileSpeed",
      "type": "Number",
      "value": 0
    },
    {
      "name": "instantiateCount",
      "type": "Number",
      "value": 0
    },
    {
      "name": "curTiles",
      "type": "Array",
      "value": [],
      "valueType": "Object3D"
    },
    {
      "name": "obstacles",
      "type": "Array",
      "value": [],
      "valueType": {
        "type": "Component",
        "valueType": "VCObstacle"
      }
    },
    {
      "name": "playerController",
      "type": "Component",
      "valueType": "VCScrollerController"
    }
  ],
  "methods": {
    "startGame": {
      "type": "Function",
      "blockParams": [],
      "block": [
        {
          "id": "4r193s",
          "type": "Action",
          "name": "RE:SetField",
          "params": [
            {
              "type": "String",
              "value": "score"
            },
            {
              "type": "Number",
              "value": 0
            }
          ]
        },
        {
          "id": "4k4l08",
          "type": "Action",
          "name": "RE:SetField",
          "params": [
            {
              "type": "String",
              "value": "gameState"
            },
            {
              "type": "String",
              "value": "started"
            }
          ]
        },
        {
          "id": "5p5a5b",
          "type": "Action",
          "name": "HTMLUI:Display",
          "params": [
            {
              "type": "Field",
              "value": "inGameUI"
            },
            {
              "type": "Boolean",
              "value": true
            }
          ]
        },
        {
          "id": "4n301n",
          "type": "Action",
          "name": "RE:RunMethod",
          "params": [
            {
              "type": "String",
              "value": "setScore"
            },
            {
              "type": "Params",
              "value": [
                {
                  "type": "Field",
                  "value": "score"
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
        },
        {
          "id": "0g4k70",
          "type": "Action",
          "name": "RE:RunMethod",
          "params": [
            {
              "type": "String",
              "value": "generateTiles"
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
        },
        {
          "id": "141x6e",
          "type": "Action",
          "name": "RE:Prefab:Instantiate",
          "params": [
            {
              "type": "Field",
              "value": "playerPrefab"
            },
            null
          ],
          "returns": [
            {
              "type": "Object3D",
              "name": "playerInstance"
            }
          ]
        },
        {
          "id": "0n1302",
          "type": "Action",
          "name": "RE:Object3D:SetName",
          "params": [
            {
              "type": "BlockParam",
              "value": {
                "type": "Object3D",
                "name": "141x6e:playerInstance"
              }
            },
            {
              "type": "String",
              "value": "Player"
            }
          ]
        },
        {
          "id": "085c1c",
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
                "name": "141x6e:playerInstance"
              }
            }
          ],
          "returns": [
            {
              "type": "Component",
              "name": "controller",
              "valueType": "VCScrollerController"
            }
          ]
        },
        {
          "id": "510w42",
          "type": "Action",
          "name": "RE:SetField",
          "params": [
            {
              "type": "String",
              "value": "playerController"
            },
            {
              "type": "BlockParam",
              "value": {
                "type": "Component",
                "name": "085c1c:controller",
                "valueType": "VCScrollerController"
              }
            }
          ]
        }
      ],
      "return": {
        "type": "Undefined"
      }
    },
    "generateTiles": {
      "type": "Function",
      "blockParams": [],
      "block": [
        {
          "id": "52342q",
          "type": "Action",
          "name": "RE:RunMethod",
          "params": [
            {
              "type": "String",
              "value": "cleanupScene"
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
        },
        {
          "id": "720w4h",
          "type": "Action",
          "name": "RE:SetField",
          "params": [
            {
              "type": "String",
              "value": "curTileSpeed"
            },
            {
              "type": "Field",
              "value": "tileSpeed"
            }
          ]
        },
        {
          "id": "5p3z6i",
          "type": "Block",
          "name": "RE:Repeat",
          "params": [
            {
              "type": "Field",
              "value": "tileAmount"
            }
          ],
          "block": [
            {
              "id": "1a6216",
              "type": "Action",
              "name": "RE:Prefab:Instantiate",
              "params": [
                {
                  "type": "Field",
                  "value": "tilePrefab"
                },
                null
              ],
              "returns": [
                {
                  "type": "Object3D",
                  "name": "instance"
                }
              ]
            },
            {
              "id": "2y520l",
              "type": "Action",
              "name": "RE:Var",
              "params": [
                {
                  "id": "5z5s1c",
                  "type": "Action",
                  "name": "RE:Math:Add",
                  "params": [
                    {
                      "type": "Field",
                      "value": "tileStartAt"
                    },
                    {
                      "id": "1c4k0l",
                      "type": "Action",
                      "name": "RE:Math:Multiply",
                      "params": [
                        {
                          "type": "BlockParam",
                          "value": {
                            "type": "Number",
                            "name": "5p3z6i:index"
                          }
                        },
                        {
                          "type": "Field",
                          "value": "tileDistance"
                        }
                      ]
                    }
                  ]
                }
              ],
              "returns": [
                {
                  "type": "Number",
                  "name": "pos"
                }
              ]
            },
            {
              "id": "4u5a34",
              "type": "Action",
              "name": "RE:Object3D:SetPosition",
              "params": [
                {
                  "type": "BlockParam",
                  "value": {
                    "type": "Object3D",
                    "name": "1a6216:instance"
                  }
                },
                {
                  "type": "Vector3",
                  "value": {
                    "x": {
                      "type": "Number",
                      "value": 0
                    },
                    "y": {
                      "type": "Number",
                      "value": 0
                    },
                    "z": {
                      "type": "BlockParam",
                      "value": {
                        "type": "Any",
                        "name": "2y520l:pos"
                      }
                    }
                  }
                }
              ]
            },
            {
              "id": "4e6e4x",
              "type": "Action",
              "name": "RE:Array:Add",
              "params": [
                {
                  "type": "Field",
                  "value": "curTiles"
                },
                {
                  "type": "BlockParam",
                  "value": {
                    "type": "Object3D",
                    "name": "1a6216:instance"
                  }
                }
              ]
            }
          ]
        }
      ],
      "return": {
        "type": "Undefined"
      }
    },
    "moveTiles": {
      "type": "Function",
      "blockParams": [],
      "block": [
        {
          "id": "6q1l67",
          "type": "Block",
          "name": "RE:Iterate",
          "params": [
            {
              "type": "Field",
              "value": "curTiles"
            }
          ],
          "block": [
            {
              "id": "3n5u3n",
              "type": "Action",
              "name": "RE:Object3D:TranslateZ",
              "params": [
                {
                  "type": "BlockParam",
                  "value": {
                    "type": "Object3D",
                    "name": "6q1l67:value"
                  }
                },
                {
                  "type": "Expression",
                  "valueType": "Number",
                  "params": [
                    "-",
                    {
                      "type": "Field",
                      "value": "curTileSpeed"
                    },
                    "*",
                    {
                      "type": "Field",
                      "value": "booster"
                    },
                    "*",
                    {
                      "type": "Action",
                      "name": "RE:DeltaTime",
                      "params": []
                    }
                  ]
                }
              ]
            },
            {
              "id": "692031",
              "type": "Condition",
              "name": "RE:IF",
              "params": [
                {
                  "id": "3u0l3i",
                  "type": "Action",
                  "name": "RE:Bool:SmallerEqualThan",
                  "params": [
                    {
                      "id": "3c3569",
                      "type": "Action",
                      "name": "RE:Object3D:PositionZ",
                      "params": [
                        {
                          "type": "BlockParam",
                          "value": {
                            "type": "Object3D",
                            "name": "6q1l67:value"
                          }
                        },
                        {
                          "type": "Boolean",
                          "value": false
                        }
                      ]
                    },
                    {
                      "type": "Field",
                      "value": "swapDistance"
                    }
                  ]
                }
              ],
              "block": [
                {
                  "id": "3g3m23",
                  "type": "Action",
                  "name": "RE:RunMethod",
                  "params": [
                    {
                      "type": "String",
                      "value": "swapTile"
                    },
                    {
                      "type": "Params",
                      "value": [
                        {
                          "type": "BlockParam",
                          "value": {
                            "type": "Object3D",
                            "name": "6q1l67:value"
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
          ]
        }
      ],
      "return": {
        "type": "Undefined"
      }
    },
    "moveObstacles": {
      "type": "Function",
      "blockParams": [],
      "block": [
        {
          "id": "392c22",
          "type": "Action",
          "name": "RE:Array",
          "params": [
            {
              "type": "Any",
              "value": "Number"
            }
          ],
          "returns": [
            {
              "type": "Array",
              "name": "cleanup",
              "valueType": "Number"
            }
          ]
        },
        {
          "id": "6h0w5j",
          "type": "Block",
          "name": "RE:Iterate",
          "params": [
            {
              "type": "Field",
              "value": "obstacles"
            }
          ],
          "block": [
            {
              "id": "6y562h",
              "type": "Action",
              "name": "RE:Var",
              "params": [
                {
                  "type": "Expression",
                  "valueType": "Number",
                  "params": [
                    {
                      "type": "Action",
                      "name": "RE:VC:GetField",
                      "params": [
                        {
                          "type": "BlockParam",
                          "value": {
                            "type": "Component",
                            "name": "6h0w5j:value",
                            "valueType": "VCObstacle"
                          }
                        },
                        {
                          "type": "Any",
                          "value": "speed"
                        }
                      ]
                    },
                    "*",
                    {
                      "type": "Field",
                      "value": "booster"
                    }
                  ]
                }
              ],
              "returns": [
                {
                  "type": "Number",
                  "name": "fwdSpeed"
                }
              ]
            },
            {
              "id": "5t5d46",
              "type": "Action",
              "name": "RE:Var",
              "params": [
                {
                  "id": "5f1n5l",
                  "type": "Action",
                  "name": "RE:VC:GetField",
                  "params": [
                    {
                      "type": "BlockParam",
                      "value": {
                        "type": "Component",
                        "name": "6h0w5j:value",
                        "valueType": "VCObstacle"
                      }
                    },
                    {
                      "type": "Any",
                      "value": "sideSpeed"
                    }
                  ]
                }
              ],
              "returns": [
                {
                  "type": "Any",
                  "name": "sideSpeed"
                }
              ]
            },
            {
              "id": "5z1e2j",
              "type": "Action",
              "name": "Rapier:MoveZ",
              "params": [
                {
                  "id": "0e205b",
                  "type": "Action",
                  "name": "RE:VC:GetField",
                  "params": [
                    {
                      "type": "BlockParam",
                      "value": {
                        "type": "Component",
                        "name": "6h0w5j:value",
                        "valueType": "VCObstacle"
                      }
                    },
                    {
                      "type": "Any",
                      "value": "body"
                    }
                  ]
                },
                {
                  "type": "BlockParam",
                  "value": {
                    "type": "Number",
                    "name": "6y562h:fwdSpeed"
                  }
                }
              ]
            },
            {
              "id": "623r4g",
              "type": "Action",
              "name": "Rapier:MoveX",
              "params": [
                {
                  "id": "6a114l",
                  "type": "Action",
                  "name": "RE:VC:GetField",
                  "params": [
                    {
                      "type": "BlockParam",
                      "value": {
                        "type": "Component",
                        "name": "6h0w5j:value",
                        "valueType": "VCObstacle"
                      }
                    },
                    {
                      "type": "Any",
                      "value": "body"
                    }
                  ]
                },
                {
                  "type": "BlockParam",
                  "value": {
                    "type": "Any",
                    "name": "5t5d46:sideSpeed"
                  }
                }
              ]
            },
            {
              "id": "2b6n4t",
              "type": "Condition",
              "name": "RE:IF",
              "params": [
                {
                  "id": "540h5m",
                  "type": "Action",
                  "name": "RE:Bool:SmallerEqualThan",
                  "params": [
                    {
                      "id": "223b2a",
                      "type": "Action",
                      "name": "RE:Object3D:PositionZ",
                      "params": [
                        {
                          "id": "471863",
                          "type": "Action",
                          "name": "RE:VC:GetObject3D",
                          "params": [
                            {
                              "type": "BlockParam",
                              "value": {
                                "type": "Component",
                                "name": "6h0w5j:value",
                                "valueType": "VCObstacle"
                              }
                            }
                          ]
                        },
                        {
                          "type": "Boolean",
                          "value": false
                        }
                      ]
                    },
                    {
                      "type": "Field",
                      "value": "swapDistance"
                    }
                  ]
                }
              ],
              "block": [
                {
                  "id": "501i0d",
                  "type": "Action",
                  "name": "RE:Array:Add",
                  "params": [
                    {
                      "type": "BlockParam",
                      "value": {
                        "type": "Array",
                        "name": "392c22:cleanup",
                        "valueType": "Any"
                      }
                    },
                    {
                      "type": "BlockParam",
                      "value": {
                        "type": "Component",
                        "name": "6h0w5j:value",
                        "valueType": "VCObstacle"
                      }
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          "id": "4l1q4f",
          "type": "Block",
          "name": "RE:Iterate",
          "params": [
            {
              "type": "BlockParam",
              "value": {
                "type": "Array",
                "name": "392c22:cleanup",
                "valueType": "Any"
              }
            }
          ],
          "block": [
            {
              "id": "4f303c",
              "type": "Action",
              "name": "RE:Object3D:Remove",
              "params": [
                {
                  "id": "5u1i15",
                  "type": "Action",
                  "name": "RE:VC:GetObject3D",
                  "params": [
                    {
                      "type": "BlockParam",
                      "value": {
                        "type": "Any",
                        "name": "4l1q4f:value"
                      }
                    }
                  ]
                }
              ]
            },
            {
              "id": "23040f",
              "type": "Action",
              "name": "RE:Array:RemoveItem",
              "params": [
                {
                  "type": "Field",
                  "value": "obstacles"
                },
                {
                  "type": "BlockParam",
                  "value": {
                    "type": "Any",
                    "name": "4l1q4f:value"
                  }
                }
              ]
            }
          ]
        }
      ],
      "return": {
        "type": "Undefined"
      }
    },
    "cleanupScene": {
      "type": "Function",
      "blockParams": [],
      "block": [
        {
          "id": "1j6t37",
          "type": "Action",
          "name": "RE:Object3D:Remove",
          "params": [
            {
              "id": "376a6b",
              "type": "Action",
              "name": "RE:VC:GetObject3D",
              "params": [
                {
                  "type": "Field",
                  "value": "playerController"
                }
              ]
            }
          ]
        },
        {
          "id": "2j0m4o",
          "type": "Block",
          "name": "RE:Iterate",
          "params": [
            {
              "type": "Field",
              "value": "curTiles"
            }
          ],
          "block": [
            {
              "id": "292z67",
              "type": "Action",
              "name": "RE:Object3D:Remove",
              "params": [
                {
                  "type": "BlockParam",
                  "value": {
                    "type": "Object3D",
                    "name": "2j0m4o:value"
                  }
                }
              ]
            }
          ]
        },
        {
          "id": "22715g",
          "type": "Block",
          "name": "RE:Iterate",
          "params": [
            {
              "type": "Field",
              "value": "obstacles"
            }
          ],
          "block": [
            {
              "id": "5a081c",
              "type": "Action",
              "name": "RE:Object3D:Remove",
              "params": [
                {
                  "id": "4i4n2q",
                  "type": "Action",
                  "name": "RE:VC:GetObject3D",
                  "params": [
                    {
                      "type": "BlockParam",
                      "value": {
                        "type": "Component",
                        "name": "22715g:value",
                        "valueType": "VCObstacle"
                      }
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          "id": "3x4n6m",
          "type": "Action",
          "name": "RE:Array:Clear",
          "params": [
            {
              "type": "Field",
              "value": "curTiles"
            }
          ]
        },
        {
          "id": "3i4v61",
          "type": "Action",
          "name": "RE:Array:Clear",
          "params": [
            {
              "type": "Field",
              "value": "obstacles"
            }
          ]
        }
      ],
      "return": {
        "type": "Undefined"
      }
    },
    "setScore": {
      "type": "Function",
      "blockParams": [
        {
          "type": "Number",
          "name": "score"
        }
      ],
      "block": [
        {
          "id": "571250",
          "type": "Action",
          "name": "RE:SetField",
          "params": [
            {
              "type": "String",
              "value": "score"
            },
            {
              "type": "BlockParam",
              "value": {
                "type": "Number",
                "name": "setScore:score"
              }
            }
          ]
        },
        {
          "id": "4h2o4c",
          "type": "Action",
          "name": "HTMLText:Set",
          "params": [
            {
              "type": "Field",
              "value": "scoreUI"
            },
            {
              "type": "BlockParam",
              "value": {
                "type": "Number",
                "name": "setScore:score"
              }
            }
          ]
        }
      ],
      "return": {
        "type": "Undefined"
      }
    },
    "swapTile": {
      "type": "Function",
      "blockParams": [
        {
          "type": "Object3D",
          "name": "tile"
        }
      ],
      "block": [
        {
          "id": "6d3m6s",
          "type": "Action",
          "name": "RE:Array:GetLast",
          "params": [
            {
              "type": "Field",
              "value": "curTiles"
            }
          ],
          "returns": [
            {
              "type": "Object3D",
              "name": "last"
            }
          ]
        },
        {
          "id": "3h2k4a",
          "type": "Action",
          "name": "RE:Array:RemoveAt",
          "params": [
            {
              "type": "Field",
              "value": "curTiles"
            },
            {
              "type": "Number",
              "value": 0
            }
          ]
        },
        {
          "id": "2b3k0v",
          "type": "Action",
          "name": "RE:Object3D:SetPosition",
          "params": [
            {
              "type": "BlockParam",
              "value": {
                "type": "Object3D",
                "name": "swapTile:tile"
              }
            },
            {
              "type": "Vector3",
              "value": {
                "x": {
                  "type": "Number",
                  "value": 0
                },
                "y": {
                  "type": "Number",
                  "value": 0
                },
                "z": {
                  "id": "6t1c34",
                  "type": "Action",
                  "name": "RE:Math:Add",
                  "params": [
                    {
                      "id": "1n4n1t",
                      "type": "Action",
                      "name": "RE:Object3D:PositionZ",
                      "params": [
                        {
                          "type": "BlockParam",
                          "value": {
                            "type": "Object3D",
                            "name": "6d3m6s:last"
                          }
                        },
                        {
                          "type": "Boolean",
                          "value": false
                        }
                      ]
                    },
                    {
                      "type": "Field",
                      "value": "tileDistance"
                    }
                  ]
                }
              }
            }
          ]
        },
        {
          "id": "5f4r0r",
          "type": "Condition",
          "name": "RE:IF",
          "params": [
            {
              "type": "Expression",
              "valueType": "Boolean",
              "params": [
                {
                  "type": "Field",
                  "value": "instantiateCount"
                },
                "<",
                {
                  "type": "Number",
                  "value": 1
                }
              ]
            }
          ],
          "block": [
            {
              "id": "6h0m38",
              "type": "Action",
              "name": "RE:RunMethod",
              "params": [
                {
                  "type": "String",
                  "value": "instantiateObstacles"
                },
                {
                  "type": "Params",
                  "value": [
                    {
                      "type": "BlockParam",
                      "value": {
                        "type": "Object3D",
                        "name": "swapTile:tile"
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
          ],
          "else": [
            {
              "id": "0z5k1u",
              "type": "Action",
              "name": "RE:SetField",
              "params": [
                {
                  "type": "String",
                  "value": "instantiateCount"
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
          "id": "4u0v5w",
          "type": "Action",
          "name": "RE:Array:Add",
          "params": [
            {
              "type": "Field",
              "value": "curTiles"
            },
            {
              "type": "BlockParam",
              "value": {
                "type": "Object3D",
                "name": "swapTile:tile"
              }
            }
          ]
        },
        {
          "id": "4v262z",
          "type": "Action",
          "name": "RE:RunMethod",
          "params": [
            {
              "type": "String",
              "value": "setScore"
            },
            {
              "type": "Params",
              "value": [
                {
                  "id": "732939",
                  "type": "Action",
                  "name": "RE:Math:Add",
                  "params": [
                    {
                      "type": "Field",
                      "value": "score"
                    },
                    {
                      "type": "Number",
                      "value": 1
                    }
                  ]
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
      ],
      "return": {
        "type": "Undefined"
      }
    },
    "instantiateObstacles": {
      "type": "Function",
      "blockParams": [
        {
          "type": "Object3D",
          "name": "tile"
        }
      ],
      "block": [
        {
          "id": "1j354k",
          "type": "Action",
          "name": "RE:Object3D:GetByName",
          "params": [
            {
              "type": "String",
              "value": "Slots"
            },
            {
              "type": "BlockParam",
              "value": {
                "type": "Object3D",
                "name": "instantiateObstacles:tile"
              }
            }
          ],
          "returns": [
            {
              "type": "Object3D",
              "name": "slots"
            }
          ]
        },
        {
          "id": "2k3p59",
          "type": "Action",
          "name": "RE:Object3D:GetChildren",
          "params": [
            {
              "type": "BlockParam",
              "value": {
                "type": "Object3D",
                "name": "1j354k:slots"
              }
            }
          ],
          "returns": [
            {
              "type": "Array",
              "name": "children",
              "valueType": "Object3D"
            }
          ]
        },
        {
          "id": "320e4g",
          "type": "Action",
          "name": "RE:Array",
          "params": [
            {
              "type": "Any",
              "value": "Number"
            }
          ],
          "returns": [
            {
              "type": "Array",
              "name": "possibleIndexes",
              "valueType": "Number"
            }
          ]
        },
        {
          "id": "696j2m",
          "type": "Block",
          "name": "RE:Repeat",
          "params": [
            {
              "id": "2y0h10",
              "type": "Action",
              "name": "RE:Array:Length",
              "params": [
                {
                  "type": "BlockParam",
                  "value": {
                    "type": "Array",
                    "name": "2k3p59:children",
                    "valueType": "Object3D"
                  }
                }
              ]
            }
          ],
          "block": [
            {
              "id": "176u53",
              "type": "Action",
              "name": "RE:Array:Add",
              "params": [
                {
                  "type": "BlockParam",
                  "value": {
                    "type": "Array",
                    "name": "320e4g:possibleIndexes",
                    "valueType": "Any"
                  }
                },
                {
                  "type": "BlockParam",
                  "value": {
                    "type": "Number",
                    "name": "696j2m:index"
                  }
                }
              ]
            }
          ]
        },
        {
          "id": "6q3w2n",
          "type": "Block",
          "name": "RE:Repeat",
          "params": [
            {
              "type": "Field",
              "value": "obstaclesPerTile"
            }
          ],
          "block": [
            {
              "id": "2d6m4s",
              "type": "Event",
              "name": "RE:Prefab:InstantiateRandomFromPath",
              "params": [
                {
                  "type": "String",
                  "value": "Obstacles/"
                },
                null
              ],
              "block": [
                {
                  "id": "5l3y55",
                  "type": "Action",
                  "name": "RE:RandomPick",
                  "params": [
                    {
                      "type": "BlockParam",
                      "value": {
                        "type": "Array",
                        "name": "320e4g:possibleIndexes",
                        "valueType": "Number"
                      }
                    }
                  ],
                  "returns": [
                    {
                      "type": "Number",
                      "name": "picked"
                    }
                  ]
                },
                {
                  "id": "2a1y5l",
                  "type": "Action",
                  "name": "RE:Array:RemoveItem",
                  "params": [
                    {
                      "type": "BlockParam",
                      "value": {
                        "type": "Array",
                        "name": "320e4g:possibleIndexes",
                        "valueType": "Any"
                      }
                    },
                    {
                      "type": "BlockParam",
                      "value": {
                        "type": "Any",
                        "name": "5l3y55:picked"
                      }
                    }
                  ]
                },
                {
                  "id": "6r6d4q",
                  "type": "Action",
                  "name": "RE:Array:GetAt",
                  "params": [
                    {
                      "type": "BlockParam",
                      "value": {
                        "type": "Array",
                        "name": "2k3p59:children",
                        "valueType": "Object3D"
                      }
                    },
                    {
                      "type": "BlockParam",
                      "value": {
                        "type": "Any",
                        "name": "5l3y55:picked"
                      }
                    }
                  ],
                  "returns": [
                    {
                      "type": "Object3D",
                      "name": "slot"
                    }
                  ]
                },
                {
                  "id": "0t5013",
                  "type": "Action",
                  "name": "RE:Object3D:SetPosition",
                  "params": [
                    {
                      "type": "BlockParam",
                      "value": {
                        "type": "Object3D",
                        "name": "2d6m4s:instance"
                      }
                    },
                    {
                      "id": "3e5v59",
                      "type": "Action",
                      "name": "RE:Object3D:GetWorldPosition",
                      "params": [
                        {
                          "type": "BlockParam",
                          "value": {
                            "type": "Any",
                            "name": "6r6d4q:slot"
                          }
                        }
                      ]
                    }
                  ]
                },
                {
                  "id": "092q5g",
                  "type": "Action",
                  "name": "RE:Object3D:TranslateX",
                  "params": [
                    {
                      "type": "BlockParam",
                      "value": {
                        "type": "Object3D",
                        "name": "2d6m4s:instance"
                      }
                    },
                    {
                      "type": "Expression",
                      "valueType": "Number",
                      "params": [
                        {
                          "type": "Action",
                          "name": "RE:RandomRange",
                          "params": [
                            {
                              "type": "Number",
                              "value": -1
                            },
                            {
                              "type": "Number",
                              "value": 1
                            },
                            {
                              "type": "Boolean",
                              "value": false
                            }
                          ]
                        },
                        "*",
                        {
                          "type": "Number",
                          "value": 0.5
                        }
                      ]
                    }
                  ]
                },
                {
                  "id": "4u0u1w",
                  "type": "Action",
                  "name": "RE:Object3D:TranslateZ",
                  "params": [
                    {
                      "type": "BlockParam",
                      "value": {
                        "type": "Object3D",
                        "name": "2d6m4s:instance"
                      }
                    },
                    {
                      "type": "Expression",
                      "valueType": "Number",
                      "params": [
                        {
                          "type": "Action",
                          "name": "RE:RandomRange",
                          "params": [
                            {
                              "type": "Number",
                              "value": -1
                            },
                            {
                              "type": "Number",
                              "value": 1
                            },
                            {
                              "type": "Boolean",
                              "value": false
                            }
                          ]
                        },
                        "*",
                        {
                          "type": "Number",
                          "value": 0.02
                        }
                      ]
                    }
                  ]
                },
                {
                  "id": "2s551y",
                  "type": "Action",
                  "name": "RE:GetComponent",
                  "params": [
                    {
                      "type": "Any",
                      "value": "VCObstacle"
                    },
                    {
                      "type": "BlockParam",
                      "value": {
                        "type": "Object3D",
                        "name": "2d6m4s:instance"
                      }
                    }
                  ],
                  "returns": [
                    {
                      "type": "Component",
                      "name": "obstacle",
                      "valueType": "VCObstacle"
                    }
                  ]
                },
                {
                  "id": "1v2k5u",
                  "type": "Action",
                  "name": "RE:Array:Add",
                  "params": [
                    {
                      "type": "Field",
                      "value": "obstacles"
                    },
                    {
                      "type": "BlockParam",
                      "value": {
                        "type": "Component",
                        "name": "2s551y:obstacle",
                        "valueType": "VCObstacle"
                      }
                    }
                  ]
                },
                {
                  "id": "6g1q0l",
                  "type": "Action",
                  "name": "RE:SetField",
                  "params": [
                    {
                      "type": "String",
                      "value": "instantiateCount"
                    },
                    {
                      "id": "4i1f6e",
                      "type": "Action",
                      "name": "RE:Math:Add",
                      "params": [
                        {
                          "type": "Field",
                          "value": "instantiateCount"
                        },
                        {
                          "type": "Number",
                          "value": 1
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
      "return": {
        "type": "Undefined"
      }
    },
    "stopObstacles": {
      "type": "Function",
      "blockParams": [],
      "block": [
        {
          "id": "0f4n0m",
          "type": "Block",
          "name": "RE:Iterate",
          "params": [
            {
              "type": "Field",
              "value": "obstacles"
            }
          ],
          "block": [
            {
              "id": "2s5r4r",
              "type": "Action",
              "name": "Rapier:SetLinearVelocity",
              "params": [
                {
                  "id": "4y5q3d",
                  "type": "Action",
                  "name": "RE:VC:GetField",
                  "params": [
                    {
                      "type": "BlockParam",
                      "value": {
                        "type": "Component",
                        "name": "0f4n0m:value",
                        "valueType": "VCObstacle"
                      }
                    },
                    {
                      "type": "Any",
                      "value": "body"
                    }
                  ]
                },
                {
                  "type": "Vector3",
                  "value": {
                    "x": {
                      "type": "Number",
                      "value": 0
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
                }
              ]
            },
            {
              "id": "721x46",
              "type": "Action",
              "name": "RE:VC:SetField",
              "params": [
                {
                  "type": "BlockParam",
                  "value": {
                    "type": "Component",
                    "name": "0f4n0m:value",
                    "valueType": "VCObstacle"
                  }
                },
                {
                  "type": "Any",
                  "value": "speed"
                },
                {
                  "type": "Number",
                  "value": 0
                }
              ]
            },
            {
              "id": "674v42",
              "type": "Action",
              "name": "RE:VC:SetField",
              "params": [
                {
                  "type": "BlockParam",
                  "value": {
                    "type": "Component",
                    "name": "0f4n0m:value",
                    "valueType": "VCObstacle"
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
      "id": "4j2133",
      "type": "Action",
      "name": "HTMLUI:Display",
      "params": [
        {
          "type": "Field",
          "value": "startGameUI"
        },
        {
          "type": "Boolean",
          "value": true
        }
      ]
    },
    {
      "id": "6y5j01",
      "type": "Action",
      "name": "RE:RunMethod",
      "params": [
        {
          "type": "String",
          "value": "generateTiles"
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
  ],
  "update": [
    {
      "id": "3a526t",
      "type": "Condition",
      "name": "RE:IF",
      "params": [
        {
          "type": "Expression",
          "valueType": "Boolean",
          "params": [
            {
              "type": "Field",
              "value": "gameState"
            },
            "===",
            {
              "type": "String",
              "value": "over"
            },
            "&&",
            "!",
            {
              "type": "Action",
              "name": "HTMLUI:IsDisplaying",
              "params": [
                {
                  "type": "Field",
                  "value": "gameOverUI"
                }
              ]
            }
          ]
        }
      ],
      "block": [
        {
          "id": "5f1h44",
          "type": "Action",
          "name": "HTMLUI:Display",
          "params": [
            {
              "type": "Field",
              "value": "inGameUI"
            },
            {
              "type": "Boolean",
              "value": false
            }
          ]
        },
        {
          "id": "5k5m6c",
          "type": "Action",
          "name": "HTMLUI:Display",
          "params": [
            {
              "type": "Field",
              "value": "gameOverUI"
            },
            {
              "type": "Boolean",
              "value": true
            }
          ]
        },
        {
          "id": "6b302y",
          "type": "Action",
          "name": "HTMLText:Set",
          "params": [
            {
              "type": "Field",
              "value": "finalScoreUI"
            },
            {
              "type": "Field",
              "value": "score"
            }
          ]
        },
        {
          "id": "6z4i0w",
          "type": "Action",
          "name": "RE:RunMethod",
          "params": [
            {
              "type": "String",
              "value": "stopObstacles"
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
      ],
      "elseif": [
        {
          "name": "RE:Else IF",
          "type": "Condition",
          "block": [
            {
              "id": "4d395j",
              "type": "Condition",
              "name": "RE:IF",
              "params": [
                {
                  "id": "3o314n",
                  "type": "Action",
                  "name": "HTMLUI:PointerUp",
                  "params": [
                    {
                      "type": "Field",
                      "value": "restartButton"
                    }
                  ]
                }
              ],
              "block": [
                {
                  "id": "1s140b",
                  "type": "Action",
                  "name": "HTMLUI:Display",
                  "params": [
                    {
                      "type": "Field",
                      "value": "gameOverUI"
                    },
                    {
                      "type": "Boolean",
                      "value": false
                    }
                  ]
                },
                {
                  "id": "1y1e1c",
                  "type": "Action",
                  "name": "RE:RunMethod",
                  "params": [
                    {
                      "type": "String",
                      "value": "startGame"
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
          ],
          "params": [
            {
              "type": "Expression",
              "valueType": "Boolean",
              "params": [
                {
                  "type": "Field",
                  "value": "gameState"
                },
                "===",
                {
                  "type": "String",
                  "value": "over"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "5g6q22",
      "type": "Condition",
      "name": "RE:IF",
      "params": [
        {
          "id": "2c2r19",
          "type": "Action",
          "name": "RE:Bool:Equals",
          "params": [
            {
              "type": "Field",
              "value": "gameState"
            },
            {
              "type": "String",
              "value": "ready"
            }
          ]
        }
      ],
      "block": [
        {
          "id": "126216",
          "type": "Condition",
          "name": "RE:IF",
          "params": [
            {
              "id": "5n5w73",
              "type": "Action",
              "name": "RE:Input:GetDown",
              "params": [
                {
                  "type": "String",
                  "value": "View.Select"
                }
              ]
            }
          ],
          "block": [
            {
              "id": "204x4o",
              "type": "Action",
              "name": "HTMLUI:Display",
              "params": [
                {
                  "type": "Field",
                  "value": "startGameUI"
                },
                {
                  "type": "Boolean",
                  "value": false
                }
              ]
            },
            {
              "id": "4s055r",
              "type": "Action",
              "name": "HTMLUI:Display",
              "params": [
                {
                  "type": "Field",
                  "value": "gameOverUI"
                },
                {
                  "type": "Boolean",
                  "value": false
                }
              ]
            },
            {
              "id": "3q5z4r",
              "type": "Action",
              "name": "RE:RunMethod",
              "params": [
                {
                  "type": "String",
                  "value": "startGame"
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
      ]
    },
    {
      "id": "6k0l25",
      "type": "Condition",
      "name": "RE:IF",
      "params": [
        {
          "id": "250r6u",
          "type": "Action",
          "name": "RE:Bool:NotEquals",
          "params": [
            {
              "type": "Field",
              "value": "gameState"
            },
            {
              "type": "String",
              "value": "over"
            }
          ]
        }
      ],
      "block": [
        {
          "id": "327230",
          "type": "Action",
          "name": "RE:RunMethod",
          "params": [
            {
              "type": "String",
              "value": "moveTiles"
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
        },
        {
          "id": "5s2k5o",
          "type": "Action",
          "name": "RE:RunMethod",
          "params": [
            {
              "type": "String",
              "value": "moveObstacles"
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
  ]
}
}
