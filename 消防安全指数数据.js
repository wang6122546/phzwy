// 参考页面评估快照，保留原始结果、说明与计分；不参与实时报警计算。
window.FireSafetyAssessment={
  "score": 50,
  "level": "危险",
  "time": "2026-11-26 17:39:45",
  "source": "https://www.tanzercloud.com/bw-fck-web/#/fire-index-safety/assessment/detail?id=1575566703276851200jbaxgrqetbkt18",
  "categories": [
    {
      "id": "category-0",
      "name": "建筑防火",
      "risk": 3,
      "groups": [
        {
          "id": "group-1-0",
          "name": "建筑合规性",
          "items": [
            {
              "id": "item-1",
              "name": "使用性质",
              "result": "一致",
              "description": "建筑物或场所的使用功能一致性情况，建筑物或场所的实际使用情况与消防验收、竣工验收备案、消防安全检查时确定的使用性质是否一致。改建、扩建、变更用途和内部装饰装修，依法取得相关手续。",
              "source": "人工填写",
              "abnormal": false
            }
          ]
        },
        {
          "id": "group-1-1",
          "name": "总平面布局",
          "items": [
            {
              "id": "item-2",
              "name": "防火间距",
              "result": "主建筑合规",
              "description": "建筑之间的防火间距是否符合规范要求",
              "source": "维保单位填报",
              "abnormal": true,
              "maxScore": 0.25,
              "score": 0.15
            },
            {
              "id": "item-3",
              "name": "消防车道",
              "result": "主建筑合规",
              "description": "消防车道的净宽、净高、转弯半径、消防车无障碍操作设置是否符合规范要求",
              "source": "维保单位填报",
              "abnormal": true,
              "maxScore": 0.25,
              "score": 0.15
            },
            {
              "id": "item-4",
              "name": "防火救援场地",
              "result": "主建筑合规",
              "description": "消防车登高操作场地和入口的设置是否符合规范要求（停机坪不考虑。）",
              "source": "维保单位填报",
              "abnormal": true,
              "maxScore": 0.5,
              "score": 0.3
            }
          ]
        },
        {
          "id": "group-1-2",
          "name": "平面布置",
          "items": [
            {
              "id": "item-5",
              "name": "防火、防烟分区",
              "result": "合规",
              "description": "防火防烟分区设置是否合理，防火分隔措施是否完整有效；是否有擅自变更防火分区后引发隐患",
              "source": "维保单位填报",
              "abnormal": false
            },
            {
              "id": "item-6",
              "name": "建筑功能场所的设置",
              "result": "合规",
              "description": "建筑内功能场所的设置是否符合规范；通信机房及仓库、办公室、休息区的布置位置和分隔措施是否合理到位",
              "source": "维保单位填报",
              "abnormal": false
            },
            {
              "id": "item-7",
              "name": "设备用房",
              "result": "合规",
              "description": "柴油发电机房、UPS电机房、消防水泵房、消防控制室、变配电室、空调机房、防排烟机房等设备用房的位置设置、防火分隔、耐火等级、消防设施是否符合规范要求",
              "source": "维保单位填报",
              "abnormal": false
            }
          ]
        },
        {
          "id": "group-1-3",
          "name": "安全疏散及避难",
          "items": [
            {
              "id": "item-8",
              "name": "安全出口",
              "result": "合规",
              "description": "安全出口的数量、宽度、距离是否符合规范要求",
              "source": "维保单位填报",
              "abnormal": false
            },
            {
              "id": "item-9",
              "name": "疏散门",
              "result": "合规",
              "description": "疏散门的位置和数量、疏散宽度、形式和开启方向是否符合规范要求",
              "source": "维保单位填报",
              "abnormal": false
            },
            {
              "id": "item-10",
              "name": "避难层/间、避难走道",
              "result": "合规",
              "description": "避难层/间、避难走道设置是否符合规范要求",
              "source": "维保单位填报",
              "abnormal": false
            }
          ]
        },
        {
          "id": "group-1-4",
          "name": "建筑内外墙保温及室内装修材料",
          "items": [
            {
              "id": "item-11",
              "name": "保温材料燃烧性能",
              "result": "合规",
              "description": "建筑内外墙保温系统中保温材料的燃烧性能是否符合规范要求",
              "source": "人工填写",
              "abnormal": false
            },
            {
              "id": "item-12",
              "name": "装修材料燃烧性能",
              "result": "合规",
              "description": "特别场所室内装修材料燃烧性能等级是否符合规范要求",
              "source": "人工填写",
              "abnormal": false
            },
            {
              "id": "item-13",
              "name": "外墙装修和建筑保温形式",
              "result": "合规",
              "description": "外墙装修和建筑保温形式是否影响灭火救援、防排烟和安全疏散",
              "source": "人工填写",
              "abnormal": false
            }
          ]
        },
        {
          "id": "group-1-5",
          "name": "防火分隔与耐火等级",
          "items": [
            {
              "id": "item-14",
              "name": "防火墙和防火隔墙",
              "result": "合规",
              "description": "防火墙和防火隔墙是否符合标准，防火封堵是否完好",
              "source": "人工填写",
              "abnormal": false
            },
            {
              "id": "item-15",
              "name": "耐火等级（人密）",
              "result": "合规",
              "description": "建筑的防火墙及防火分隔耐火等级是否符合要求。歌舞娱乐放映游艺场所，托儿所、幼儿园、儿童活动场所、老年人照料场所等设置的楼层、部位是否满足国家标准要求。这些场所应以耐火极限不小于2h的隔墙，1.5h不燃",
              "source": "人工填写",
              "abnormal": false
            },
            {
              "id": "item-16",
              "name": "建筑竖井",
              "result": "完好合规",
              "description": "建筑竖井（电梯井、管道井、电缆竖井）与相邻空间的封堵是否完好",
              "source": "人工填写",
              "abnormal": false
            },
            {
              "id": "item-17",
              "name": "防火门窗、防火卷帘",
              "result": "合规",
              "description": "防火门窗、防火卷帘设置是否合理，且可正常开闭",
              "source": "维保单位填报",
              "abnormal": false
            }
          ]
        },
        {
          "id": "group-1-6",
          "name": "配电线路及应急照明",
          "items": [
            {
              "id": "item-18",
              "name": "配电线路敷设",
              "result": "合规",
              "description": "架空电力线及非消防配电的敷设情况；消防配电线路的连续供电保障情况；电线电缆选用及敷设情况是否符合规范",
              "source": "人工填写",
              "abnormal": false
            },
            {
              "id": "item-19",
              "name": "应急照明设置",
              "result": "合规",
              "description": "疏散照明设置位置是否合理；应急照明的连续供电及照度是否达到要求",
              "source": "维保单位填报",
              "abnormal": false
            }
          ]
        }
      ]
    },
    {
      "id": "category-1",
      "name": "消防设施",
      "risk": 10,
      "groups": [
        {
          "id": "group-2-0",
          "name": "消防供配电设施",
          "items": [
            {
              "id": "item-20",
              "name": "消防电源",
              "result": "合规",
              "description": "消防电源负荷等级及常备切换是否符合规范要求",
              "source": "维保单位填报",
              "abnormal": false
            },
            {
              "id": "item-21",
              "name": "末端切换装置",
              "result": "正常",
              "description": "末端切换装置是否正常",
              "source": "维保单位填报",
              "abnormal": false
            }
          ]
        },
        {
          "id": "group-2-1",
          "name": "火灾自动报警系统",
          "items": [
            {
              "id": "item-22",
              "name": "火灾报警控制器功能",
              "result": "故障",
              "description": "火灾报警控制器报警功能、故障报警功能、火警优先功能等是否正常",
              "source": "平台智能判定",
              "abnormal": true,
              "maxScore": 2.25,
              "score": 0.0
            },
            {
              "id": "item-23",
              "name": "设备报警、故障和屏蔽情况",
              "result": "探测器异常1%",
              "description": "设备报警、故障和屏蔽情况",
              "source": "平台智能判定",
              "abnormal": true,
              "maxScore": 1.35,
              "score": 0.945
            },
            {
              "id": "item-24",
              "name": "超期故障",
              "result": "存在超期故障43",
              "description": "评估本单位当前超期未处置的故障数量。",
              "source": "平台智能判定",
              "abnormal": true,
              "maxScore": 0.9,
              "score": 0.0
            },
            {
              "id": "item-25",
              "name": "火灾自动报警系统建设情况",
              "result": "规范设置",
              "description": "是否按照规范要求设置火灾自动报警系统。",
              "source": "人工填写",
              "abnormal": false
            },
            {
              "id": "item-26",
              "name": "火灾确认后联动控制功能",
              "result": "正常",
              "description": "火灾确认后联动控制功能是否正常（启动声光警报、消防应急广播、切断非消防电源、消防电梯首层）",
              "source": "维保单位填报",
              "abnormal": false
            }
          ]
        },
        {
          "id": "group-2-2",
          "name": "消防给水设施",
          "items": [
            {
              "id": "item-27",
              "name": "消防水池（高位水箱）水位",
              "result": "水位异常8%",
              "description": "消防水池（高位水箱）水位监测",
              "source": "平台智能判定",
              "abnormal": true,
              "maxScore": 1.8,
              "score": 1.26
            },
            {
              "id": "item-28",
              "name": "消防水泵",
              "result": "正常",
              "description": "消防水泵和消防水泵控制柜",
              "source": "维保单位填报",
              "abnormal": false
            },
            {
              "id": "item-29",
              "name": "稳压泵、气压水罐",
              "result": "正常",
              "description": "稳压泵、气压水罐和稳压泵控制柜",
              "source": "维保单位填报",
              "abnormal": false
            },
            {
              "id": "item-30",
              "name": "消防水池进水功能",
              "result": "完好",
              "description": "消防水池进水功能是否正常",
              "source": "维保单位填报",
              "abnormal": false
            }
          ]
        },
        {
          "id": "group-2-3",
          "name": "消火栓系统",
          "items": [
            {
              "id": "item-31",
              "name": "室内消火栓压力",
              "result": "压力异常14%",
              "description": "室内消火栓压力监测",
              "source": "平台智能判定",
              "abnormal": true,
              "maxScore": 1.8,
              "score": 0.72
            },
            {
              "id": "item-32",
              "name": "消防管网",
              "result": "正常",
              "description": "消火栓管网应畅通、系统管道阀门应常开",
              "source": "维保单位填报",
              "abnormal": false
            },
            {
              "id": "item-33",
              "name": "室内外消火栓及组件",
              "result": "完整",
              "description": "室内外消火栓及组件是否完整",
              "source": "维保单位填报",
              "abnormal": false
            },
            {
              "id": "item-34",
              "name": "消火栓系统功能",
              "result": "正常",
              "description": "试验消火栓启泵是否正常",
              "source": "维保单位填报",
              "abnormal": false
            }
          ]
        },
        {
          "id": "group-2-4",
          "name": "自动喷水灭火系统",
          "items": [
            {
              "id": "item-35",
              "name": "末端试水压力",
              "result": "压力异常14%",
              "description": "末端试水装置压力监测",
              "source": "平台智能判定",
              "abnormal": true,
              "maxScore": 0.9,
              "score": 0.36
            },
            {
              "id": "item-36",
              "name": "报警阀组",
              "result": "完好",
              "description": "报警阀组的外观及联动是否完好",
              "source": "维保单位填报",
              "abnormal": false
            },
            {
              "id": "item-37",
              "name": "喷头",
              "result": "合规",
              "description": "喷头的选型、布置是否符合规范要求",
              "source": "维保单位填报",
              "abnormal": false
            },
            {
              "id": "item-38",
              "name": "系统功能",
              "result": "正常",
              "description": "末端试水装置及启泵是否正常",
              "source": "维保单位填报",
              "abnormal": false
            }
          ]
        },
        {
          "id": "group-2-5",
          "name": "气体灭火系统",
          "items": [
            {
              "id": "item-39",
              "name": "防护区、储瓶间环境",
              "result": "合规",
              "description": "1.防护区结构是否符合要求；2.储瓶间设置是否符合要求",
              "source": "维保单位填报",
              "abnormal": false
            },
            {
              "id": "item-40",
              "name": "保护区安全设施",
              "result": "合规",
              "description": "防护区疏散、应急照明、声光报警装置、气体喷放指示灯、排气装置、泄压装置、专用空气呼吸器等设置是否符合要求",
              "source": "维保单位填报",
              "abnormal": false
            },
            {
              "id": "item-41",
              "name": "系统组件",
              "result": "完好合规",
              "description": "驱动装置、集流管、选择阀、压力讯号器、单向阀、喷头等各组件安装、标识、连接、压力值是否符合要求",
              "source": "维保单位填报",
              "abnormal": false
            },
            {
              "id": "item-42",
              "name": "系统功能",
              "result": "完好",
              "description": "探测器报警功能是否正常；手动模拟启动测试功能是否正常；系统自动模拟启动测试是否正常",
              "source": "维保单位填报",
              "abnormal": false
            }
          ]
        },
        {
          "id": "group-2-6",
          "name": "防排烟系统",
          "items": [
            {
              "id": "item-43",
              "name": "排烟系统功能",
              "result": "正常",
              "description": "排烟系统启动是否正常",
              "source": "维保单位填报",
              "abnormal": false
            },
            {
              "id": "item-44",
              "name": "排烟系统关键参数",
              "result": "合规",
              "description": "排烟系统关键参数是否符合规范要求",
              "source": "维保单位填报",
              "abnormal": false
            },
            {
              "id": "item-45",
              "name": "防烟系统功能",
              "result": "正常",
              "description": "防烟系统启动是否正常",
              "source": "维保单位填报",
              "abnormal": false
            },
            {
              "id": "item-46",
              "name": "防烟系统关键参数",
              "result": "合规",
              "description": "防烟系统关键参数是否符合规范要求",
              "source": "维保单位填报",
              "abnormal": false
            }
          ]
        },
        {
          "id": "group-2-7",
          "name": "消防应急照明和疏散指示系统",
          "items": [
            {
              "id": "item-47",
              "name": "应急电源",
              "result": "合规",
              "description": "应急电源组成、供电与电源转换是否符合规范要求",
              "source": "维保单位填报",
              "abnormal": false
            },
            {
              "id": "item-48",
              "name": "消防应急照明",
              "result": "合规完好",
              "description": "具有应急照明灯具的设置场所、型号选择、安装位置及距离是否符合规范要求",
              "source": "维保单位填报",
              "abnormal": false
            },
            {
              "id": "item-49",
              "name": "疏散指示标志",
              "result": "合规完好",
              "description": "疏散指示标志设置场所、型号选择、安装位置及距离是否符合规范要求",
              "source": "维保单位填报",
              "abnormal": false
            }
          ]
        },
        {
          "id": "group-2-8",
          "name": "其他消防设施",
          "items": [
            {
              "id": "item-50",
              "name": "泡沫灭火系统",
              "result": "正常",
              "description": "泡沫灭火系统功能是否完好，设施是否运行正常。",
              "source": "维保单位填报",
              "abnormal": false
            }
          ]
        },
        {
          "id": "group-2-9",
          "name": "物联网设施",
          "items": [
            {
              "id": "item-51",
              "name": "消防物联网信息网关离线时间",
              "result": "离线时长23683.22小时",
              "description": "评估本单位消防物联网信息网关离线时长数据。",
              "source": "平台智能判定",
              "abnormal": true,
              "maxScore": 2.25,
              "score": 0.0
            },
            {
              "id": "item-52",
              "name": "独立式水压监测装置离线情况",
              "result": "离线时长23682.81小时",
              "description": "评估本单位独立式水压监测装置离线时长，如存在多台设备，以离线时间最长时间为准。",
              "source": "平台智能判定",
              "abnormal": true,
              "maxScore": 2.25,
              "score": 0.0
            },
            {
              "id": "item-53",
              "name": "独立式水位监测装置离线情况",
              "result": "离线时长23470.14小时",
              "description": "评估本单位独立式水位监测装置离线时长，如存在多台设备，以离线时间最长时间为准。",
              "source": "平台智能判定",
              "abnormal": true,
              "maxScore": 2.25,
              "score": 0.0
            },
            {
              "id": "item-54",
              "name": "物联网设施离在线情况",
              "result": "离线率63%",
              "description": "消防物联网设施离在线情况",
              "source": "平台智能判定",
              "abnormal": true,
              "maxScore": 2.25,
              "score": 0.9
            }
          ]
        }
      ]
    },
    {
      "id": "category-2",
      "name": "安全管理",
      "risk": 10,
      "groups": [
        {
          "id": "group-3-0",
          "name": "消防控制室管理",
          "items": [
            {
              "id": "item-55",
              "name": "消防控制室值班完成情况（近一个月）",
              "result": "消控室值班任务未执行率96%",
              "description": "近一个月内（昨天为第1天）消控室值班任务完成情况",
              "source": "平台智能判定",
              "abnormal": true,
              "maxScore": 6.0,
              "score": 0.0
            },
            {
              "id": "item-56",
              "name": "消防控制室值班规范情况",
              "result": "值班规范率33.33%",
              "description": "近30天内（昨天为第1天）消控室值班任务执行规范情况",
              "source": "平台智能判定",
              "abnormal": true,
              "maxScore": 4.5,
              "score": 0.0
            },
            {
              "id": "item-57",
              "name": "消防控制室值班离岗情况（无离岗监测扣分）",
              "result": "离岗时长73131分钟",
              "description": "消控室是否有人24小时值班，是否存在离岗情况（无离岗监测扣分）",
              "source": "平台智能判定",
              "abnormal": true,
              "maxScore": 5.0,
              "score": 0.0
            },
            {
              "id": "item-58",
              "name": "消控室人员持证情况",
              "result": "4人持证",
              "description": "消控室值班人员持证情况",
              "source": "平台智能判定",
              "abnormal": false
            }
          ]
        },
        {
          "id": "group-3-1",
          "name": "维保、检测、评估",
          "items": [
            {
              "id": "item-59",
              "name": "消防设施设备定期检查和维护保养记录（近3个月）",
              "result": "正常",
              "description": "近3个月（昨天为第1天）例行维保计划完成情况",
              "source": "平台智能判定",
              "abnormal": false
            },
            {
              "id": "item-60",
              "name": "检测和评估",
              "result": "已上传",
              "description": "单位是否在消防档案上传消防设施年度检测/评估报告。",
              "source": "平台智能判定",
              "abnormal": false
            },
            {
              "id": "item-61",
              "name": "例行维保测试点位覆盖率",
              "result": "无维保任务",
              "description": "维保工作质量维保-上一月例行维保测试点位覆盖率",
              "source": "平台智能判定",
              "abnormal": true,
              "maxScore": 6.0,
              "score": 0.0
            },
            {
              "id": "item-62",
              "name": "例行维保测试回路覆盖率",
              "result": "无维保任务",
              "description": "维保工作质量-上月例行维保测试回路覆盖率",
              "source": "平台智能判定",
              "abnormal": true,
              "maxScore": 6.0,
              "score": 0.0
            }
          ]
        },
        {
          "id": "group-3-2",
          "name": "防火巡查",
          "items": [
            {
              "id": "item-63",
              "name": "防火巡查(近一个月）",
              "result": "防火巡查任务未执行率90%",
              "description": "近一个月内（不含当天）巡检巡查任务完成情况",
              "source": "平台智能判定",
              "abnormal": true,
              "maxScore": 1.0,
              "score": 0.0
            },
            {
              "id": "item-64",
              "name": "防火巡查规范情况",
              "result": "防火巡查规范率100.0%",
              "description": "近一个月内（不含当天）防火巡查复核规范情况",
              "source": "平台智能判定",
              "abnormal": false
            }
          ]
        },
        {
          "id": "group-3-3",
          "name": "隐患整改",
          "items": [
            {
              "id": "item-65",
              "name": "消防隐患发现和整改",
              "result": "超过7天未整改完成率100%",
              "description": "消防隐患整改完成情况",
              "source": "平台智能判定",
              "abnormal": true,
              "maxScore": 2.0,
              "score": 0.0
            }
          ]
        },
        {
          "id": "group-3-4",
          "name": "火警复核",
          "items": [
            {
              "id": "item-66",
              "name": "火灾报警复核（近24小时）",
              "result": "无火警",
              "description": "近24小时，报警复核完成情况",
              "source": "平台智能判定",
              "abnormal": false
            },
            {
              "id": "item-67",
              "name": "核警处置规范情况（近一个月）",
              "result": "复核规范率56.25%",
              "description": "近一个月报警复核规范情况。",
              "source": "平台智能判定",
              "abnormal": true,
              "maxScore": 3.5,
              "score": 0.0
            }
          ]
        },
        {
          "id": "group-3-5",
          "name": "应急救援与疏散",
          "items": [
            {
              "id": "item-68",
              "name": "疏散通道是否被堵塞",
              "result": "正常",
              "description": "消防疏散通道是否被赌塞",
              "source": "人工填写/平台智能判定",
              "abnormal": false
            },
            {
              "id": "item-69",
              "name": "灭火和应急疏散预案",
              "result": "逾期未更新",
              "description": "评估本单位是否制定“灭火和应急疏散预案档案”，且每月及时更新。",
              "source": "平台智能判定",
              "abnormal": true,
              "maxScore": 1.0,
              "score": 0.0
            },
            {
              "id": "item-70",
              "name": "演练方案",
              "result": "逾期未更新",
              "description": "评估本单位是否在消防档案中制定“演练方案”且每月及时更新。",
              "source": "平台智能判定",
              "abnormal": true,
              "maxScore": 1.0,
              "score": 0.0
            }
          ]
        }
      ]
    }
  ]
};
