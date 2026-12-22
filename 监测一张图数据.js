(() => {
 const D=window.ResponsibilityData;
 const anchors={'warehouse-1':[.23,.60],'warehouse-2':[.46,.43],'warehouse-3':[.64,.29],'warehouse-4':[.78,.19],support:[.63,.72]};
 const allDevices=D.videos.map((v,i)=>{const a=D.areas.find(a=>a.id===v.areaId),f=D.floors.find(f=>f.id===a.floorId),anchor=anchors[f.buildingId];return {id:v.id,name:v.name,kind:'ai',areaId:a.id,floorId:f.id,buildingId:f.buildingId,x:anchor[0]+((i%5)-2)*.018,y:anchor[1]+((Math.floor(i/5)%3)-1)*.024,online:i%17!==0,tags:['AI识别设备',i%2?'固定枪机':'固定球机']};});
 D.buildings.forEach((b,i)=>{const f=D.floors.find(f=>f.buildingId===b.id),a=D.areas.find(a=>a.floorId===f.id);allDevices.push({id:'fire-'+b.id,name:b.name+'消防监测主机',kind:'fire',areaId:a.id,floorId:f.id,buildingId:b.id,x:anchors[b.id][0]+.045,y:anchors[b.id][1]+.035,online:i!==3,tags:['消防设备','监测主机']});});
 // Include the fire/environment devices already configured in the responsibility scope.
 D.devices.forEach((v,i)=>{const a=D.areas.find(a=>a.id===v.areaId),f=D.floors.find(f=>f.id===a.floorId),anchor=anchors[f.buildingId];allDevices.push({...v,id:v.id,name:v.name,kind:'fire',areaId:a.id,floorId:f.id,buildingId:f.buildingId,x:anchor[0]+i*.016,y:anchor[1]+.05,online:i!==2,tags:['消防设备','环境监测']});});
 // Use explicit inventory types first; a single declared linked-event type can enrich a demo host.
 const taxonomy=window.MonitorDeviceTypes;
 let extra=[];try{extra=JSON.parse(localStorage.getItem('global-alarm-center-v1'))?.extra||[];}catch{}
 const eventMap=new Map((window.ALARM_DEMO_RECORDS||[]).map(r=>[r.id,r]));extra.forEach(r=>eventMap.set(r.id,r));
 const eventRecords=[...eventMap.values()];
 allDevices.forEach(d=>{if(d.kind!=='fire')return;const direct=taxonomy.classify(d),linked=eventRecords.filter(r=>r.deviceId===d.id).map(r=>taxonomy.classify(r)).filter(Boolean),unique=[...new Set(linked.map(t=>t.id))];const type=direct||(!d.deviceType&&unique.length===1?linked[0]:null);if(type){d.deviceType=type.label;d.monitorTypeId=type.id;d.systemType=type.groupLabel;}});
 const devices=allDevices.filter(d=>d.kind==='ai'||taxonomy.classify(d));
 const supportsRecord=r=>!isFire(r)||!!taxonomy.classify(r)||(!r.deviceType&&!!taxonomy.classify(devices.find(d=>d.id===r.deviceId)));
 // Explicit legacy-name adapter. Unknown incoming devices are deliberately left unlocated.
 const names=[...new Set((window.ALARM_DEMO_RECORDS||[]).map(r=>r.device))];
 // Only exact configured names may locate legacy events; never assign buildings by array index.
 const legacy=Object.fromEntries(names.map(name=>[name,devices.find(d=>d.name===name)?.id]).filter(([,id])=>id));
 const isFire=r=>window.AlarmSourceRules?.isFire(r)||r.kind==='fire'||devices.find(d=>d.id===r.deviceId)?.kind==='fire';
 const fireName=r=>({'烟雾报警':'烟感火灾报警','焰火报警':'电气火灾剩余电流报警','消防通道堵塞':'消防水压偏低'}[r.type]||r.type);
 const phase=(r,receipts,disposals)=>isFire(r)?(r.alarmStatus||r.fireStatus?window.AlarmSourceRules.fireStatus(r):(disposals[r.id]?'已处置':'待处置')):r.status!=='已复核'?'待复核':r.result==='误报'?'误报':r.result==='计划内事件'?'计划内事件':r.result==='疑似'?'疑似':r.result==='确认违规'?(disposals[r.id]?'已处置':receipts[r.id]?'待处置':'待接收'):'待复核';
 const unfinished=s=>['待复核','待接收','待处置'].includes(s);
 const sort=(a,b)=>Number(unfinished(b.phase))-Number(unfinished(a.phase))||(unfinished(a.phase)&&unfinished(b.phase)&&!isFire(a)&&!isFire(b)?['一级','二级','三级','四级'].indexOf(a.level)-['一级','二级','三级','四级'].indexOf(b.level):0)||b.time.localeCompare(a.time)||a.id.localeCompare(b.id);
 const locate=r=>devices.find(d=>d.id===(r.deviceId||legacy[r.device]));
 const alarmDeviceType=r=>{const d=locate(r),configured=r.deviceType||d?.deviceType;if(configured&&!['监测主机','消防监测主机','环境监测'].includes(configured))return configured;const text=[r.type,r.device,d?.name].filter(Boolean).join(' ');return /水浸/.test(text)?'水浸监测装置':/水压|消防通道堵塞/.test(text)?'水压监测装置':/电气|剩余电流|焰火/.test(text)?'独立式电气火灾监控探测器':/烟感|烟雾|感烟/.test(text)?'点型感烟火灾探测器':r.device||d?.name||'物联网设备';};
 const alarmTitle=r=>isFire(r)?alarmDeviceType(r)+'报警':({'货架区未佩戴安全帽':'未佩戴安全帽','仓库人员未穿反光衣':'未穿反光衣'}[r.type]||r.type);
 const alarmCategory=r=>{const categories=['故障','动作','火警','疑似真警','离线','预警','隐患'],raw=r.alarmCategory||r.alarmType||r.eventCategory;return categories.includes(raw)?raw:categories.includes(r.type)?r.type:/离线/.test(r.type)?'离线':/故障/.test(r.type)?'故障':/火警|烟雾报警|烟感火灾|焰火报警|电气火灾/.test(r.type)?'火警':/水浸|消防通道堵塞/.test(r.type)?'隐患':/水压|水位|预警/.test(r.type)?'预警':'未分类';};
 window.MonitorData={supportsRecord,allDevices,alarmDeviceType,alarmTitle,alarmCategory,devices,legacy,isFire,fireName,phase,unfinished,sort,locate};
})();
