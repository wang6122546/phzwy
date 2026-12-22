// The monitoring map only connects these fire/IoT device types; AI cameras remain a separate source.
(() => {
 const groups=[
  {id:'independent',label:'独立式报警设备',types:[['electrical','独立式电气火灾监控探测器','electrical','fa-bolt'],['video-channel','视频通道（鲲云视频盒子）','video-channel','fa-film']]},
  {id:'iot',label:'物联网监测设备',types:[['flood','水浸监测装置','flood','fa-umbrella'],['water-level','水位监测装置','water-level','fa-tint'],['water-indoor','水压监测装置（室内消火栓）','water','fa-tint'],['water-outdoor','水压监测装置（室外消火栓）','water','fa-tint'],['water-sprinkler','水压监测装置（喷淋末端）','water','fa-tint'],['water-pump','水压监测装置（消防泵出水口）','water','fa-tint']]},
  {id:'transmission',label:'物联网传输设备',types:[['user-transmitter','用户信息传输装置','transmitter','fa-exchange'],['fire-gateway','消防物联网信息网关','gateway','fa-sitemap']]},
  {id:'other-iot',label:'其它物联网设备',types:[['bluetooth','蓝牙标签','bluetooth','fa-bluetooth-b'],['video-terminal','视频采集终端','video-terminal','fa-video-camera']]},
  {id:'gas',label:'可燃气体探测报警系统',types:[['gas-controller','可燃气体报警控制器','gas-controller','fa-dashboard'],['gas-detector','可燃气体探测器','gas-detector','fa-exclamation-triangle']]}
 ];
 const types=groups.flatMap(group=>group.types.map(([id,label,family,icon])=>({id,label,family,icon,groupId:group.id,groupLabel:group.label})));
 const normalize=value=>String(value||'').replace(/\s/g,'').replace(/\(/g,'（').replace(/\)/g,'）');
 const aliases={'视频采集终端（可见光）':'视频采集终端','水位监测设备':'水位监测装置','水浸监测设备':'水浸监测装置','独立式电气火灾监控探测器':'独立式电气火灾监控探测器'};
 const classify=asset=>{
  if(!asset)return null;
  const explicit=asset.deviceType||asset.fullType||asset.typeName;
  if(explicit){const text=normalize(explicit);return types.find(t=>normalize(t.label)===text||normalize(t.label)===aliases[text])||null;}
  const name=normalize(asset.name||asset.device||'');
  const exact=types.find(t=>name.includes(normalize(t.label)));
  if(exact)return exact;
  for(const [alias,label] of Object.entries(aliases)){if(name.includes(alias))return types.find(t=>t.label===label)||null;}
  return null;
 };
 window.MonitorDeviceTypes={groups,types,classify};
})();
