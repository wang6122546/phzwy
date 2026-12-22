(() => {
 const params=new URLSearchParams(location.search);
 const readAreas=()=>{try{const a=JSON.parse(params.get('monitorAreas')||'[]');return Array.isArray(a)?a.filter(x=>typeof x==='string'):[];}catch{return [];}};
 if(params.get('fromMonitor')==='1'){
  const start=params.get('start'),end=params.get('end'),valid=s=>/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/.test(s||'')&&Number.isFinite(new Date(s.replace(' ','T')).getTime());
  if(valid(start)&&valid(end)&&start<=end)window.MonitorRouteContext={source:params.get('source')==='fire'?'fire':'ai',scope:params.get('alarmScope')==='today'?'today':'all',start,end,range:[new Date(start.replace(' ','T')).getTime(),new Date(end.replace(' ','T')).getTime()],areas:readAreas(),keyword:params.get('keyword')||'',fireCategory:params.get('fireCategory')||'火警'};
 }
 const url=({source,scope,start,end,areas=[],keyword='',fireCategory='火警'})=>{
  const fire=source==='fire',target=new URL(fire?'隐患违章管理-违章查处.html':'AI隐患核查.html',location.href);
  for(const [key,value] of Object.entries({fromMonitor:'1',source:fire?'fire':'ai',alarmScope:scope==='today'?'today':'all',start,end,monitorAreas:JSON.stringify(areas),keyword,...(fire?{fireCategory}:{})}))target.searchParams.set(key,value);
  return target.href;
 };
 window.MonitorNavigation={url};
})();
