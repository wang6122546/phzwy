window.ALARM_DEMO_RECORDS = [
  {
    "id": "BJ2024051800001",
    "type": "货架区未佩戴安全帽",
    "time": "2024-05-18 10:24:36",
    "device": "123水平固定摄像头",
    "confidence": "92.6%",
    "level": "一级",
    "area": "井下运输大巷-123水平",
    "owner": "张三",
    "photo": "sample-no-helmet.jpg",
    "status": "待复核",
    "result": "-",
    "reviewer": "—",
    "reviewTime": "—",
    "overdue": "否"
  },
  {
    "id": "BJ2024051800002",
    "type": "行人未走人行通道",
    "time": "2024-05-18 10:21:15",
    "device": "50水平皮带机头摄像头",
    "confidence": "85.3%",
    "level": "二级",
    "area": "主运输巷道-50水平",
    "owner": "王伟",
    "photo": "sample-normal-scene.jpg",
    "status": "待复核",
    "result": "-",
    "reviewer": "—",
    "reviewTime": "—",
    "overdue": "超期2分钟"
  },
  {
    "id": "BJ2024051800003",
    "type": "人员入侵",
    "time": "2024-05-18 10:18:34",
    "device": "125水平岔口摄像头",
    "confidence": "90.7%",
    "level": "一级",
    "area": "井下运输大巷-125水平",
    "owner": "刘刚",
    "photo": "sample-blocked-passage.jpg",
    "status": "已复核",
    "result": "确认违规",
    "reviewer": "张安全",
    "reviewTime": "2024-05-18 10:35:20",
    "overdue": "否"
  },
  {
    "id": "BJ2024051800004",
    "type": "违规吸烟",
    "time": "2024-05-18 10:15:42",
    "device": "材料库东门摄像头",
    "confidence": "78.9%",
    "level": "四级",
    "area": "材料库-存放区",
    "owner": "赵强",
    "photo": "sample-normal-scene.jpg",
    "status": "已复核",
    "result": "误报",
    "reviewer": "李强",
    "reviewTime": "2024-05-18 10:28:16",
    "overdue": "否"
  },
  {
    "id": "BJ2024051800005",
    "type": "未佩戴安全带",
    "time": "2024-05-18 10:12:08",
    "device": "井口平台摄像头",
    "confidence": "89.1%",
    "level": "三级",
    "area": "提升井口-作业平台",
    "owner": "李四",
    "photo": "sample-safety-belt.jpg",
    "status": "已复核",
    "result": "计划内事件",
    "reviewer": "—",
    "reviewTime": "—",
    "overdue": "否"
  }
];

// Screenshot fire reminder: retain the supplied location, device and original alarm time.
(() => {
 const id='FIRE-REMINDER-YONGCHUAN-20260512-112221';
 if(!window.ALARM_DEMO_RECORDS.some(r=>r.id===id))window.ALARM_DEMO_RECORDS.push({
  id,kind:'fire',sourceType:'fire',type:'火警',alarmType:'火警',
  device:'点型感烟火灾探测器',deviceType:'点型感烟火灾探测器',
  area:'永川分公司综合楼',deviceLocation:'永川分公司综合楼',
  time:'2026-05-12 11:22:21',status:'待处置',alarmStatus:'待处置'
 });
})();
