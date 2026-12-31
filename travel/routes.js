'use strict';
// Independent, static travel demo. All inventory, prices and orders are illustrative.
const tripMeta={
  island:{category:'境外旅行',loc:'普吉岛',meet:[['普吉国际机场','Phuket International Airport, Thailand','10:00']],dates:['2027-01-16','2027-01-23','2027-02-06'],slots:[12,8,5],days:['抵达普吉，集合入住','皮皮岛乘船游览','珊瑚岛海边活动','普吉老城自由漫步','早餐后返程']},
  fuji:{category:'境外旅行',loc:'日本山梨县',meet:[['东京站丸之内南口','Tokyo Station Marunouchi South Exit, Japan','08:30']],dates:['2027-03-20','2027-03-27','2027-04-03'],slots:[10,6,4],days:['抵达东京','新仓山浅间公园','河口湖游览','箱根温泉','东京自由活动','返程']},
  karst:{category:'国内长线',loc:'桂林',meet:[['桂林站出站口','桂林站','09:00']],dates:['2027-01-09','2027-01-16','2027-01-23'],slots:[12,6,3],days:['抵达桂林，漓江风光','阳朔西街与遇龙河','乡村漫步后返程']},
  sayram:{category:'国内长线',loc:'伊宁',meet:[['伊宁站出站口','伊宁站','09:00']],dates:['2027-01-16','2027-01-23','2027-02-06'],slots:[8,5,2],days:['伊宁集合','赛里木湖环湖','果子沟风景','伊宁老街与返程']},
  hengshan:{category:'周边一日游',loc:'长沙',meet:[['四方坪地铁站 2 号口','四方坪地铁站2号口','07:20'],['望城坡地铁站 2C 口','望城坡地铁站2C口','07:50']],dates:['2027-01-01','2027-01-02','2027-01-03'],slots:[6,9,12],days:['07:20 四方坪集合','07:50 望城坡集合','10:45 登山口集合热身','12:30 自备路餐','15:30 山顶停留','16:30 下山','18:00 山下晚餐','18:30 返程','20:30 预计抵达长沙']}
};
tours.push({id:'hengshan',city:'衡阳',name:'衡山 · 新年登高一日游',days:1,price:168,tag:'周边徒步',points:['南岳衡山','祝融峰','山野徒步'],intro:'从长沙出发，走进南岳山林，以登高迎接新年。这是依照参考截图整理的示例行程，并非山行户外实际活动或山屿旅行真实发团。'});
const officialBase='https://jwm0203.github.io/yunshang-zixishi/travel/';
const routeURL=i=>officialBase+'#/route/'+tours[i].id;
const routeArt=t=>t.id==='hengshan'?'./assets/hengshan.webp':'./assets/'+t.id+'.webp';
const hengPhotos=[
 {file:'hengshan.webp',title:'云雾中的南岳群峰',author:'王计',source:'https://commons.wikimedia.org/wiki/File:Mount_Heng_in_Hunan,_20150302.jpg',license:'CC BY 2.5',licenseURL:'https://creativecommons.org/licenses/by/2.5/'},
 {file:'hengshan-panorama.webp',title:'衡山山谷远眺',author:'牛糞',source:'https://commons.wikimedia.org/wiki/File:%E5%8D%97%E5%B2%B3%E8%A1%A1%E5%B1%B1_-_panoramio.jpg',license:'CC BY-SA 3.0',licenseURL:'https://creativecommons.org/licenses/by-sa/3.0/'},
 {file:'hengshan-temple.webp',title:'祝融峰 · 祝融殿',author:'Huangdan2060',source:'https://commons.wikimedia.org/wiki/File:Zhurong_Hall,_Mount_Heng_(Hunan),_picture8.jpg',license:'CC0 1.0',licenseURL:'https://creativecommons.org/publicdomain/zero/1.0/'},
 {file:'hengshan-stele.webp',title:'祝融峰石碑',author:'神樂坂秀吉',source:'https://commons.wikimedia.org/wiki/File:%E8%A1%A1%E5%B1%B1%E7%A5%9D%E8%9E%8D%E5%B3%B0%E7%A2%91.jpg',license:'CC0 1.0',licenseURL:'https://creativecommons.org/publicdomain/zero/1.0/'}
];
function photoCredit(p){return '<span class="photo-credit">摄影：'+p.author+' · <a href="'+p.source+'" target="_blank" rel="noopener">原图</a> · <a href="'+p.licenseURL+'" target="_blank" rel="noopener">'+p.license+'</a>（缩放、格式转换；部分展示裁切）</span>'}
function hengGallery(){return '<div class="route-gallery">'+hengPhotos.slice(1).map(p=>'<figure><img src="./assets/'+p.file+'" alt="'+p.title+'" loading="lazy" decoding="async"><figcaption><strong>'+p.title+'</strong>'+photoCredit(p)+'</figcaption></figure>').join('')+'</div>'}
const routeName=t=>t.days===1?'一日游':t.days+'天'+(t.days-1)+'晚';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const routeState={filter:'全部',date:{},active:null};
const orders=()=>member().orders??(member().orders=[]);
function available(i,d){
  const t=tours[i],m=tripMeta[t.id];
  return Math.max(0,m.slots[d]-orders().filter(o=>o.id===t.id&&o.date===m.dates[d]).reduce((s,o)=>s+o.count,0));
}
function chosenDate(i){return routeState.date[i]??0}
function routeGrid(list){
  return '<div class="tours">'+list.map(i=>{const t=tours[i];return btn('tour:'+i,
    '<span class="scenic"><img src="'+routeArt(t)+'" alt="'+t.city+'风光"><span class="tag">'+icon('pin',13)+t.city+'</span></span><span class="description"><strong>'+t.name+'</strong><span class="sub">'+routeName(t)+'<i></i>'+t.tag+'</span><span class="price"><b><small>¥</small>'+fmt(t.price)+'</b>／人</span></span>','tour');}).join('')+'</div>';
}
tourGrid=()=>routeGrid([0,1,2,3]);
function featuredRoute(){
  const i=tours.findIndex(t=>t.id==='hengshan'),t=tours[i];
  return btn('tour:'+i,'<span class="feature-image"><img src="'+routeArt(t)+'" alt="衡山实景云海"><span>新线路</span></span><span class="feature-body"><strong>'+t.name+'</strong><span class="feature-info">元旦 1月1–3日 · 一日游 · 演示</span><span class="feature-bottom"><b>'+amount(t.price)+'<small>／人起</small></b><span class="feature-cta">查看行程 '+next+'</span></span></span>','feature-route');
}
home=()=>'<div class="overview">'+card()+'<div class="right">'+shortcuts()+banner()+'</div></div>'+sectionTitle('近期主推',link('trips','全部线路'+next))+featuredRoute()+sectionTitle('精选线路',link('trips','全部线路'+next))+tourGrid();
qrImages.scan='data:image/png;base64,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';
trips=()=>'<div class="page-intro"><h1>旅行线路</h1><span>发现山海 · 会员余额抵扣</span></div><div class="route-filters">'+['全部','周边一日游','国内长线','境外旅行'].map((c,i)=>btn('filterRoute:'+i,c,routeState.filter===c?'selected':'')).join('')+'</div>'+routeGrid([4,0,1,2,3].filter(i=>routeState.filter==='全部'||tripMeta[tours[i].id].category===routeState.filter));
const originalMe=me;
me=()=>originalMe().replace('<section class="menu">','<section class="menu">'+btn('orders',icon('calendar',21)+'我的报名'+next));
const originalRender=render;
const routeIndex=()=>tours.findIndex(t=>location.hash==='#/route/'+t.id);
function routeSection(title,body,id=''){return '<section class="route-panel" '+(id?'id="'+id+'"':'')+'><h2>'+title+'</h2>'+body+'</section>'}
function datesMarkup(i,d,action){const m=tripMeta[tours[i].id];return '<div class="route-dates">'+m.dates.map((date,j)=>{const dt=new Date(date+'T12:00:00');return btn(action+':'+j,'<b>'+date.slice(5).replace('-','月')+'日</b><span>'+['周日','周一','周二','周三','周四','周五','周六'][dt.getDay()]+' · 余'+available(i,j)+'</span>',d===j?'selected':'')}).join('')+'</div>'}
const sampleNotice='此页为产品体验，所有价格、排期、余位、费用与报名均为示例，不代表真实活动。';
function routeDetails(i){
  const t=tours[i],m=tripMeta[t.id],d=chosenDate(i),h=t.id==='hengshan';
  return '<div class="route-breadcrumb">'+link('trips',icon('back',17)+'全部线路')+'</div><article class="route-detail"><div class="route-hero"><img src="'+routeArt(t)+'" alt="'+t.city+'线路封面"><div class="route-cover-label">'+icon('pin',15)+t.city+' · '+routeName(t)+(h?' · 实景摄影':'')+'</div></div>'+(h?photoCredit(hengPhotos[0]):'')+
  routeSection('<span class="route-price">'+amount(t.price)+'<small>／人起</small></span><span class="trial">演示线路</span>','<h1>'+t.name+'</h1><div class="stops">'+[m.category,t.tag,'精选路线'].map(s=>'<span>'+s+'</span>').join('')+'</div><p>'+t.intro+'</p>'+
  btn('routeBenefits:'+i,'<span>会员优惠</span><strong>余额抵扣 · 消费积分</strong>'+next,'route-row')+
  btn('meet:'+i,'<span>集合地点</span><strong>'+m.meet[0][0]+(m.meet.length>1?' 等'+m.meet.length+'处':'')+'</strong>'+next,'route-row'))+
  routeSection('出发排期 <small>共 '+m.dates.length+' 期</small>',datesMarkup(i,d,'routeDate')+'<div class="route-package"><div><b>'+routeName(t)+'</b><small>余位 '+available(i,d)+' · '+amount(t.price)+'／人</small></div><span>'+ (available(i,d)?'报名演示':'已满')+'</span></div>')+
  routeSection('详情亮点','<div class="stops">'+t.points.map(x=>'<span>'+x+'</span>').join('')+'</div><p>'+ (h?'参考行程：往返车程约 5–6 小时，徒步约 10 公里，累计爬升约 1,000 米。须核实景区开放、天气与合法线路，本页面不提供实际领队。':'依照示例行程了解目的地、景点和交通安排。实际信息待运营方确认。')+'</p>'+(h?hengGallery():''))+
  routeSection('行程安排','<ol class="route-timeline">'+m.days.map((s,j)=>'<li><span>'+ (h?s.slice(0,5):'D'+(j+1))+'</span><div>'+ (h?s.slice(6):s)+'</div></li>').join('')+'</ol><p class="note">参考安排，不作为实际出行指引。</p>')+
  routeSection('费用详情','<div class="fee-grid"><div><h3>费用包含（样例）</h3><p>交通组织、领队服务、行程基础保障。</p></div><div><h3>费用不含（样例）</h3><p>个人餐饮、门票、非约定交通及个人消费。实际收费待确认。</p></div></div>')+
  routeSection('装备建议','<div class="stops">'+(h?['防滑徒步鞋','保暖防风衣','饮水和路餐','登山杖','头灯','雨具','充电宝']:['舒适鞋服','证件','充电宝','防晒用品','常用物品']).map(x=>'<span>'+x+'</span>').join('')+'</div><p>按实际天气与活动强度准备，出发前核对当地安全信息。</p>')+
  routeSection('报名须知与退费','<p>户外活动存在不确定性，真实活动应先核对身体状况、天气、装备与运营方安全安排。未成年人须由监护人陪伴。</p><p>退费规则须由正式运营方在下单前明确；本体验不发生支付，不存在实际退费。</p>'+btn('rules:'+i,'查看演示报名须知'+next,'center-link'))+
  routeSection('用户评价','<p>暂无真实评价。上线后可展示已完成订单的用户评价。</p>')+
  routeSection('为你推荐',routeGrid([4,0,1,2,3].filter(j=>j!==i).slice(0,2)))+
  '</article><div class="route-dock"><a href="#/trips">'+icon('map',22)+'线路</a>'+btn('shareRoute:'+i,icon('arrow',22)+'分享')+btn('askRoute:'+i,icon('help',22)+'咨询')+btn('bookRoute:'+i,'立即报名 · '+amount(t.price),'route-join')+'</div>';
}
render=()=>{
  const i=routeIndex();
  document.body.classList.toggle('route-open',i>=0);
  if(i<0){routeState.active=null;return originalRender()}
  routeState.active=i;currentPage='trips';
  document.title=tours[i].name+' · 山屿旅行';
  $('header').innerHTML=header();$('mobile').hidden=true;
  $('main').innerHTML=routeDetails(i)+'<footer>山屿旅行 · 体验版<br>'+sampleNotice+'</footer>';
};
tour=i=>{if(!tours[i])return;hide();if(location.hash==='#/route/'+tours[i].id)render();else location.hash='#/route/'+tours[i].id;window.scrollTo(0,0)};
function meet(i){
  const t=tours[i],m=tripMeta[t.id];
  openSheet('集合地点',m.meet.map(([label,_,time],j)=>'<div class="meet-item"><div><b>'+icon('pin',18)+label+'</b><p>示例集合时间：'+time+' · 请提前确认</p></div>'+btn('map'+j+':'+i,'导航','mini')+'</div>').join('')+note('仅跳转到第三方地图搜索指定地点，不采集你的位置，也不代表已确认真实集合点。'));
}
function mapSheet(i,j){
  const t=tours[i],m=tripMeta[t.id],p=m.meet[j];
  const q=encodeURIComponent(p[1]+(m.category==='境外旅行'?'':'，'+m.loc));
  const apple='https://maps.apple.com/?daddr='+q+'&dirflg=w';
  const amap='https://uri.amap.com/search?keyword='+encodeURIComponent(p[1])+'&city='+encodeURIComponent(m.loc)+'&src=shanyu-travel&callnative=1';
  const google='https://www.google.com/maps/dir/?api=1&destination='+q+'&travelmode=walking';
  const android='geo:0,0?q='+q;
  const ios=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1),and=/Android/i.test(navigator.userAgent);
  const item=(url,title,desc)=>'<a class="map-choice" href="'+url+'" '+(url.startsWith('https:')?'target="_blank" rel="noopener noreferrer"':'')+'><div><b>'+title+'</b><small>'+desc+'</small></div>'+next+'</a>';
  openSheet('打开地图导航','<div class="summary"><span>目的地 · 示例集合点</span><h3>'+p[0]+'</h3><span>'+p[2]+'</span></div>'+
   (ios?item(apple,'苹果地图（推荐）','步行路线'):and?item(android,'安卓默认地图（尝试）','取决于系统与已安装地图'):'')+
   (m.category!=='境外旅行'?item(amap,'高德地图','地点搜索，尝试唤起 App'):'')+
   (!ios?item(apple,'苹果地图','可使用网页或支持的设备'): '')+item(google,'Google Maps','步行路线，适合境外')+
   btn('copyPlace'+j+':'+i,'复制地点名称','secondary')+note('微信内可能拦截外部应用；可在系统浏览器打开或复制地点到地图 App。地图结果请核实具体出口。'),'meet:'+i);
}
async function copyText(text){try{await navigator.clipboard.writeText(text);notify('已复制')}catch{const input=document.createElement('textarea');input.value=text;sheet.querySelector('.sheet-body')?.append(input);input.select();notify('请长按选中文字复制')}}
function routeBenefits(i){const m=member();openSheet('会员优惠',pair('可用余额',amount(m.cash+m.gift))+pair('可用优惠券',m.discounts.length+' 张')+pair('消费积分','每实付 1 元积 1 分')+note('优惠券按订单金额校验，不捏造实际会员卡价格；不产生真实付款。')+primary('coupons','查看我的优惠券')+secondary('recharge','体验储值赠礼'))}
function routeRules(i){openSheet('报名须知','<div class="info"><h3>体验说明</h3><p>'+sampleNotice+'</p><h3>出行安全</h3><p>真实出行需核验开放路线、天气及领队安排，量力而行。报名信息仅用演示人员，不要输入姓名、手机号、证件号码等个人资料。</p><h3>费用及退费</h3><p>体验不会扣款；正式退改规则由运营方确认后另行展示。</p></div>'+primary('close','我知道了'))}
function routeBook(i){
  const t=tours[i];if(!t)return;
  ui={routeBooking:true,tourIndex:i,coupon:-1,date:chosenDate(i),meet:0,count:1,agreed:false,remark:''};
  bookingSheet();
}
function bookingSheet(){
 const i=ui.tourIndex,t=tours[i],m=tripMeta[t.id],qty=Math.min(available(i,ui.date),ui.count);
 openSheet('确认报名','<div class="trip-line"><img src="'+routeArt(t)+'" alt=""><div><b>'+t.name+'</b><span>'+routeName(t)+' · '+amount(t.price)+'／人</span></div></div><h3>出发日期</h3>'+datesMarkup(i,ui.date,'bookDate')+
 '<div class="route-package"><b>选择项目 · '+routeName(t)+'</b><span>余位 '+available(i,ui.date)+'</span></div>'+
 '<label class="pair">集合地点<select id="book-meet">'+m.meet.map(([l,,time],j)=>'<option value="'+j+'" '+(ui.meet===j?'selected':'')+'>'+l+' '+time+'</option>').join('')+'</select></label>'+
 '<label class="pair">演示人员数量<select id="book-count">'+Array.from({length:Math.min(available(i,ui.date),6)},(_,j)=>'<option '+(ui.count===j+1?'selected':'')+'>'+ (j+1)+'</option>').join('')+'</select></label>'+
 '<div class="sample-people">'+Array.from({length:qty},(_,j)=>'<span>演示游客 '+(j+1)+'</span>').join('')+'</div><label class="route-remark">备注（可选，勿填写个人信息）<textarea id="book-remark" maxlength="100" placeholder="例如：希望靠窗座位">'+esc(ui.remark)+'</textarea></label>'+
 '<input id="cost" type="hidden" value="'+t.price*qty+'"><div class="pair"><span>团费合计</span><strong>'+amount(t.price*qty)+'</strong></div><label class="pair">优惠券<select id="discount" aria-label="优惠券"></select></label><label class="pair">使用会员余额（'+amount(member().cash+member().gift)+'）<input type="checkbox" id="use-wallet" '+(ui.useWallet===false?'':'checked')+'></label><div id="breakdown"></div>'+
 '<details class="route-rules"><summary>报名须知</summary><p>'+sampleNotice+' 不采集真实身份。请核实实际行程与安全信息。</p></details><label class="check-terms"><input type="checkbox" id="book-agree" '+(ui.agreed?'checked':'')+'>我已阅读并同意演示报名须知</label><button class="primary" id="settle" data-do="checkoutRoute">确认模拟报名</button>');
 const refresh=()=>{recalc();$('settle').disabled=!ui.agreed||qty<1||qty>available(i,ui.date);$('settle').textContent='确认模拟报名'};
 $('book-agree').onchange=e=>{ui.agreed=e.target.checked;refresh()};
 $('book-count').onchange=e=>{ui.count=Number(e.target.value);bookingSheet()};
 $('book-meet').onchange=e=>{ui.meet=Number(e.target.value)};
 $('book-remark').oninput=e=>{ui.remark=e.target.value};
 $('discount').onchange=e=>{ui.coupon=Number(e.target.value);refresh()};
 $('use-wallet').onchange=e=>{ui.useWallet=e.target.checked;refresh()};
 refresh();
}
function checkoutRoute(){
 if(!ui.routeBooking||!ui.agreed||$('settle').disabled)return;
 const i=ui.tourIndex,t=tours[i],m=tripMeta[t.id],u=member();
 if(ui.count>available(i,ui.date)||ui.count<1)return;
 const {total,wallet,bonus,used}=recalc();
 if(used)u.discounts.splice(ui.coupon,1);u.cash-=wallet-bonus;u.gift-=bonus;u.points+=total;
 const o={id:t.id,date:m.dates[ui.date],meet:ui.meet,count:ui.count,total,wallet,code:'DEMO-'+Date.now().toString(36).toUpperCase()};
 // Remarks are used in the current interface only and not persisted.
 orders().unshift(o);log(u,{name:'模拟线路报名',note:t.name+' · '+o.count+'人',points:total,balance:-wallet});
 ui={};success('模拟报名成功','订单 '+o.code+' · 获得 '+fmt(total)+' 积分。没有实际扣款或真实订位。',secondary('orders','查看我的报名')+secondary('shareRoute:'+i,'分享活动'));
}
function showOrders(){
 openSheet('我的报名',orders().length?orders().map((o,j)=>{const t=tours.find(t=>t.id===o.id);return '<div class="order-card"><h3>'+t.name+'</h3><p>'+o.date+' · '+o.count+'人 · '+amount(o.total)+'</p><small>'+o.code+'</small>'+btn('order:'+j,'查看订单和集合点'+next,'center-link')+'</div>'}).join('')+note('订单仅在当前演示会员与浏览器保存。'):empty('暂无模拟报名'));
}
function orderDetail(j){
 const o=orders()[j],i=tours.findIndex(t=>t.id===o?.id);if(i<0)return;
 const m=tripMeta[o.id],p=m.meet[o.meet];
 openSheet('报名详情',pair('订单号',o.code)+pair('日期',o.date)+pair('人数',o.count+' 人')+pair('合计',amount(o.total))+pair('集合点',p[0])+pair('集合时间',p[2])+primary('map'+o.meet+':'+i,'导航到集合点')+secondary('shareRoute:'+i,'扫码分享线路')+note('真实活动群二维码和客服联系方式待商家配置。此处不使用其他公司的二维码。'),'orders');
}
function askRoute(i){openSheet('活动咨询','<div class="info"><h3>'+tours[i].name+'</h3><p>这里展示活动客服入口。正式运营前可配置客服二维码、微信号、服务热线及活动群入口。目前没有真实客服，不会发送咨询。</p></div>'+primary('copyRoute:'+i,'复制活动链接')+secondary('meet:'+i,'查看集合地点'))}
const routeQrs={"island": "data:image/png;base64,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", "fuji": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAXEAAAFxCAAAAACg7Md4AAAFlklEQVR4nO3dyY4cNxQAwZHh//9l+eS+ECa4KUaCM06Gep0ED36oavLHz69Qf333F/jfqbhWca3iWsW1imsV1yquVVyruFZxreJaxbWKaxXXKq5VXKu4VnGt4lrFtYprFdcqrlVcq7hWca3iWsW1imsV1yquVVyruFZx7e+VJ/24+4zxp0Y/Fh6avM/48lff8PlfOmqNaxXXKq5VXKu4VnGt4lrFtaUJ6GNr24TLaWL80JXBZ/Lk0cq0tWLrL22NaxXXKq5VXKu4VnGt4lrFtb0J6ONsdhhftfU+Z9eALi8YvZqSPlrjWsW1imsV1yquVVyruFZx7XACAibXd7Yu9Gw9GWiNaxXXKq5VXKu4VnGt4lrFtd93Alq5lnR5DehbRqHWuFZxreJaxbWKaxXXKq5VXDucgF7NDis3tk3GnJXfAW196OTJr7TGtYprFdcqrlVcq7hWca3i2t4EJDc3uByOVj5r4tVfOmqNaxXXKq5VXKu4VnGt4lrFtR/yTrCzrdu2ppuJ7/35z0drXKu4VnGt4lrFtYprFdcqri1NQJfbqZ2NHt8y+IC/qzWuVVyruFZxreJaxbWKaxXXbu+C27qIs/LQ5CMmX2Picko622xhojWuVVyruFZxreJaxbWKaxXXliaglRnkbPBZ+axXr7q8v278l7M95VrjWsW1imsV1yquVVyruFZx7fAa0Mq8szIXXG5KcHaH29awNvkaZ3sstMa1imsV1yquVVyruFZxreLa3u+APs7uTLu8GHS54dvlzXiTzxofmmiNaxXXKq5VXKu4VnGt4lrFtb1rQL/u3JzL0WNicorQ2ZR0uVF2a1yruFZxreJaxbWKaxXXKq4dnog6Wjm1Z+vl40Nfw3Ne3Zm29X0uP6I1rlVcq7hWca3iWsW1imsV1/bOAzq77+vVtglbJ6I+v6j0arZqjWsV1yquVVyruFZxreJaxbVn5wGdXZc5u040utwS4WxT7skbTrTGtYprFdcqrlVcq7hWca3i2vu74D7AQaiXR6O+muy2tMa1imsV1yquVVyruFZxreLaswno1XlAk3e+vAa0cqVm5dCfzgP6w1Rcq7hWca3iWsW1imsV1579Dujy6snZTDRxdhvbmSag31rFtYprFdcqrlVcq7hWce1wN+zLo3lWPuLjbPPqX3di0eW+361xreJaxbWKaxXXKq5VXKu4tjQBbV3febUN9dlztnaxnjz0878f2vrQUWtcq7hWca3iWsW1imsV1yquvT8RdeXk0K1DdiZvuLXL3OVo9nF5Vag1rlVcq7hWca3iWsW1imsV1w53Qni+KcHl/Wxn16Qu92o4m61a41rFtYprFdcqrlVcq7hWce3wPKDxoa/hOZfbC4xenUYEvsZEa1yruFZxreJaxbWKaxXXKq7t7QV3+2H//sflvWq/7jygrc/qGtCfoeJaxbWKaxXXKq5VXKu4drgTwpZxV4GVJ299+sqrtvZYeHXA0Kg1rlVcq7hWca3iWsW1imsV157thDBamUG2Lr6svPPWHm6jrTODzi6ftca1imsV1yquVVyruFZxreLa9+yEsPLOWztUXz75ckrqLrjfWsW1imsV1yquVVyruFZx7XACugR2qB4fOvshz+V+caPWuFZxreJaxbWKaxXXKq5VXPueCWhr8Fm5n23roKLxa0z+ZeWdt7TGtYprFdcqrlVcq7hWca3i2uEEdPY//2e/zTkbfC5fdTl2TbTGtYprFdcqrlVcq7hWca3i2t4EdLkp3PPBZ2s8mfzqZ+VHQ6P2gvszVFyruFZxreJaxbWKaxXX6HlA+WqNexXXKq5VXKu4VnGt4lrFtYprFdcqrlVcq7hWca3iWsW1imsV1yquVVyruFZxreJaxbWKaxXXKq5VXKu4VnGt4lrFtYprFdcqrv0DTzz8/XzZar0AAAAASUVORK5CYII=", "karst": "data:image/png;base64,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", "sayram": "data:image/png;base64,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", "hengshan": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAXEAAAFxCAAAAACg7Md4AAAFkklEQVR4nO3dyY7lNABAUQrx/7/crAiLCMvTu10lzlm1qAxPV15gOXG+fv1B6s/f/QP+dxSvKV5TvKZ4TfGa4jXFa4rXFK8pXlO8pnhN8ZriNcVritcUryleU7ymeE3xmuI1xWuK1xSvKV5TvKZ4TfGa4jXFa4rXFK8pXvtr5qCvs3u8XzX6+u8/zRicvvRTD0+fueCbMV5TvKZ4TfGa4jXFa4rXFK9NzYAeSxOW92xiML94/+nXxJ/eBmfNnL50zGNp3mSM1xSvKV5TvKZ4TfGa4jXFa2szoMfe/OI9PVma3ez9npmzBjc9nEm9GeM1xWuK1xSvKV5TvKZ4TfHa5gxoz9JCz8zk6D2FmXlA7vAZvEPGeE3xmuI1xWuK1xSvKV5TvJbOgJamMEtnLd398GWfQ8Z4TfGa4jXFa4rXFK8pXlO8tjkDur6DwfvKgyfl3hccnD6zPDRwfZ3IGK8pXlO8pnhN8ZriNcVritfWZkDB6snMzGVm5WjvXu8/XWeM1xSvKV5TvKZ4TfGa4jXFa1MzoFvrIO/rXN+W7X3W0mJQ8GaQMV5TvKZ4TfGa4jXFa4rXFK99zfw//95Hdq6fdWsnhKWfcf2xOmO8pnhN8ZriNcVritcUrylem5oB/Xv0P/84/OzO9d3Ybn3JdGkfhsF1BozxmuI1xWuK1xSvKV5TvKZ47XQvuJlNpwcHv886vPutzwnNzImsAf0MitcUryleU7ymeE3xmuK106fgbq2e7J1168cPDr61F/fDGK8pXlO8pnhN8ZriNcVritfWZkBL04GlP+09X/e594AGZx0+uWeM1xSvKV5TvKZ4TfGa4jXFa5trQLdWRg73vr6+iHP45J73gL4jxWuK1xSvKV5TvKZ4TfHaB3dCeOy9OBNMhZbuNXPWDGO8pnhN8ZriNcVritcUryle+0lrQG+H+xUcPhfnPaCfQfGa4jXFa4rXFK8pXlO8du09oIHruyUMbvG+zt5y1eA6M38aMMZritcUryleU7ymeE3xmuK10xnQ5w7e20hh4PDZuZmbeg/oO1K8pnhN8ZriNcVritcUr22+B7Tn1nLM4Jilg8vXmh7GeE3xmuI1xWuK1xSvKV5TvDb1RdSlic/ehgMzpy9532Jvfcd7QD+e4jXFa4rXFK8pXlO8pnht8ym4zy0G7d3it+x7YA3oZ1C8pnhN8ZriNcVritcUr23uBTdw/dOon/s9S6d7D+inUrymeE3xmuI1xWuK1xSvTT0F9wi2zr7+BdLBTa+vQM0wxmuK1xSvKV5TvKZ4TfGa4rW1GdDjc2/07H0h6HDjuMOZ1BJjvKZ4TfGa4jXFa4rXFK8pXtucAQ0sfcl0YO9DqHvbHQzutfRUnqfgviPFa4rXFK8pXlO8pnhN8drabtinN3v9l71pxee+mrr0M5aOeRjjNcVritcUryleU7ymeE3x2v3dsN8O9zRYWtZ5n7X0as/nvv36MMZritcUryleU7ymeE3xmuK1zd2wpy69ctbhyzUzVx7Ym6PtfRrVGK8pXlO8pnhN8ZriNcVritdOd0J4u7WL9eHpv17/GFzwcOc3a0DfmuI1xWuK1xSvKV5TvKZ47f5OCDP2try+vjvczA9buvIMY7ymeE3xmuI1xWuK1xSvKV77PTOgx3s2sbdR22Nv24SlLwTtPfz2MMZritcUryleU7ymeE3xmuK1zRnQ4ds6Sws0S3u4Lc1KBsfc2vntzRivKV5TvKZ4TfGa4jXFa4rX1nZC2LO0jLK01HK4vvM+5u3WbOthjNcUryleU7ymeE3xmuI1xWvp94D4wxjvKV5TvKZ4TfGa4jXFa4rXFK8pXlO8pnhN8ZriNcVritcUryleU7ymeE3xmuI1xWuK1xSvKV5TvKZ4TfGa4jXFa4rXFK8pXlO89jf2YwLylgpAqwAAAABJRU5ErkJggg=="};
function shareRoute(i){
 const t=tours[i];openSheet('分享活动','<div class="route-poster"><img class="poster-photo" src="'+routeArt(t)+'" alt=""><div class="poster-body"><span>山屿旅行 · 体验版</span><h2>'+t.name+'</h2><p>'+routeName(t)+' · '+t.tag+'</p><b>'+amount(t.price)+'／人起</b><img class="poster-qr" src="'+routeQrs[t.id]+'" alt="扫码进入该线路"><small>扫一扫查看线路（仅模拟）</small></div></div>'+(t.id==='hengshan'?photoCredit(hengPhotos[0]):'')+primary('copyRoute:'+i,'复制活动链接')+secondary('copyArticle:'+i,'复制推广文案')+secondary('nativeShare:'+i,'系统分享')+secondary('downloadPoster:'+i,'保存分享海报')+note('二维码直接打开本活动详情，不是支付码或真实活动微信群。'));
}
async function downloadPoster(i){
 const t=tours[i],canvas=document.createElement('canvas');canvas.width=750;canvas.height=1080;
 const ctx=canvas.getContext('2d');
 const load=src=>new Promise((resolve,reject)=>{const im=new Image();im.onload=()=>resolve(im);im.onerror=reject;im.src=src});
 try{const [photo,qr]=await Promise.all([load(routeArt(t)),load(routeQrs[t.id])]);
 ctx.fillStyle='#eaf6ef';ctx.fillRect(0,0,750,1080);
 const ratio=Math.max(750/photo.width,440/photo.height),w=photo.width*ratio,h=photo.height*ratio;ctx.save();ctx.beginPath();ctx.rect(0,0,750,440);ctx.clip();ctx.drawImage(photo,(750-w)/2,(440-h)/2,w,h);ctx.restore();
 ctx.fillStyle='#095344';ctx.font='bold 34px sans-serif';ctx.fillText('山屿旅行 · 体验版',38,495);
 ctx.font='bold 40px sans-serif';ctx.fillText(t.name,38,557,674);
 ctx.font='26px sans-serif';ctx.fillText(routeName(t)+' · '+t.tag,38,608);ctx.fillStyle='#eb602c';ctx.font='bold 52px sans-serif';ctx.fillText(amount(t.price)+'／人起',38,682);
 ctx.imageSmoothingEnabled=false;ctx.drawImage(qr,240,720,270,270);ctx.fillStyle='#095344';ctx.font='24px sans-serif';ctx.textAlign='center';ctx.fillText('扫码查看线路 · 仅模拟，不产生真实交易',375,1032);if(t.id==='hengshan'){ctx.font='17px sans-serif';ctx.fillText('摄影：王计 · CC BY 2.5 · 裁切｜creativecommons.org/licenses/by/2.5/',375,1064,720)}
 canvas.toBlob(b=>{if(!b)return;const url=URL.createObjectURL(b),a=document.createElement('a');a.href=url;a.download=t.id+'-shanyu-demo.png';a.click();setTimeout(()=>URL.revokeObjectURL(url),30000)},'image/png');
 }catch{notify('海报生成失败，请截图保存')}
}
const categories=['全部','周边一日游','国内长线','境外旅行'];
Object.assign(actions,{tour,book:routeBook,filterRoute:i=>{routeState.filter=categories[i];render()},routeDate:d=>{const i=routeIndex();if(i>=0){routeState.date[i]=d;const x=window.scrollY;render();window.scrollTo(0,x)}},meet,routeBenefits,bookRoute:routeBook,bookDate:d=>{ui.date=d;ui.count=1;ui.agreed=false;bookingSheet()},checkoutRoute,orders:showOrders,order:orderDetail,rules:routeRules,askRoute,shareRoute,copyRoute:i=>copyText(routeURL(i)),copyArticle:i=>copyText(tours[i].name+'｜'+routeName(tours[i])+'，'+amount(tours[i].price)+'／人起（体验线路）。查看行程：'+routeURL(i)),nativeShare:async i=>{if(navigator.share){try{await navigator.share({title:tours[i].name,text:'山屿旅行体验线路',url:routeURL(i)})}catch(e){if(e.name!=='AbortError')await copyText(routeURL(i))}}else await copyText(routeURL(i))},downloadPoster});
for(let j=0;j<2;j++){actions['map'+j]=i=>mapSheet(i,j);actions['copyPlace'+j]=i=>copyText(tripMeta[tours[i].id].meet[j][0]+' '+tripMeta[tours[i].id].loc)}
render();
