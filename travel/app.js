'use strict';
const $=id=>document.getElementById(id);
const fmt=n=>n.toLocaleString('en-US');
const amount=n=>'¥'+fmt(n);
const KEY='shanyu-demo.v1';
const ids=['86001028','86001029'];
const people=['林小满','陈小雨'];
const tours=[
  {id:'island',city:'普吉岛',name:'普吉岛 · 碧海双岛游',days:5,price:2680,tag:'海岛度假',points:['皮皮岛长尾船','珊瑚岛浮潜','普吉老城漫步'],intro:'沿着清澈的安达曼海出发，坐长尾船穿过石灰岩海湾。在老城的彩色街角，留一个午后喝咖啡。'},
  {id:'fuji',city:'富士山',name:'富士山 · 樱花之旅',days:6,price:3980,tag:'春日赏樱',points:['新仓山浅间公园','河口湖游船','箱根温泉'],intro:'从五重塔下看远山与樱花，乘船缓游河口湖。最后在箱根的温泉里，等一场粉色日落。'},
  {id:'karst',city:'桂林',name:'桂林 · 漓江山水游',days:3,price:880,tag:'山水慢游',points:['漓江游船','阳朔西街','遇龙河骑行'],intro:'清晨乘船穿过漓江薄雾，在阳朔小住两晚。沿遇龙河缓缓骑行，遇见山水画里的村落。'},
  {id:'sayram',city:'赛里木湖',name:'新疆 · 赛里木湖蓝冰',days:4,price:1880,tag:'雪山湖泊',points:['赛里木湖环湖','果子沟大桥','伊宁老街'],intro:'一路看天山雪线和湖边蓝冰，经过果子沟的山谷与森林。回到伊宁，漫步彩色老街。'}
];
const tickets=[
  {value:30,limit:300,price:600,name:'出游立减券'},
  {value:60,limit:600,price:1000,name:'会员旅行券'},
  {value:100,limit:1000,price:1600,name:'长途出游券'},
  {value:200,limit:2000,price:3000,name:'双人同行券'}
];
const packages=[[300,60],[500,200],[1000,1000]];
function blank(){
  return {points:0,cash:0,gift:0,discounts:[],rows:[],friends:0};
}
function initial(){
  const me={points:3680,cash:640,gift:640,discounts:[0,1,2],friends:2,rows:[
    {name:'消费返积分',note:'桂林周边游',points:720,balance:-720,time:'上次出游'},
    {name:'好友入会奖励',note:'已邀请 2 位好友',points:400,time:'上月'},
    {name:'储值赠礼',note:'本金 1,000 元，赠送 1,000 元旅行金',balance:2000,time:'上月'},
    {name:'消费返积分',note:'往期出游累计',points:2360,time:'往期'},
    {name:'新会员见面礼',note:'加入山屿旅行',points:200,time:'入会时'}
  ]};
  return {current:0,users:[me,blank()],claimed:[false,false]};
}
let data=initial(), ephemeral=false, toastId, ui={}, currentPage='home';
try{
  const prev=JSON.parse(localStorage.getItem(KEY));
  if(prev?.users?.length===2 && ids[prev.current]) data=prev;
}catch{ephemeral=true}
function persist(){
  try{localStorage.setItem(KEY,JSON.stringify(data))}
  catch{ephemeral=true}
}
const member=()=>data.users[data.current];
const inviteURL=()=>location.href.split('#')[0]+'#/join/'+ids[data.current];
function log(person,record){
  let d=new Date();
  const two=n=>String(n).padStart(2,'0');
  person.rows.unshift({time:`${two(d.getMonth()+1)}月${two(d.getDate())}日 ${two(d.getHours())}:${two(d.getMinutes())}`,...record});
}
function notify(text){
  clearTimeout(toastId);
  $('toast').textContent=text;
  $('toast').classList.add('on');
  toastId=setTimeout(()=>$('toast').classList.remove('on'),2200);
}
const btn=(action,content,cls='')=>`<button type="button" class="${cls}" data-do="${action}">${content}</button>`;
const next=icon('next',16);
const link=(page,title,cls='')=>`<a href="#/${page}" class="${cls}">${title}</a>`;
const tabs=[['home','home','会员首页'],['trips','map','旅行线路'],['shop','shop','积分商城'],['me','user','我的']];
function nav(){
  return tabs.map(([id,i,title])=>`<a href="#/${id}" ${currentPage===id?'aria-current="page"':''}>${icon(i,24)}${title}</a>`).join('');
}
function header(){
  return `<div class="bar"><a class="brand" href="#/home"><img src="./assets/mark.svg" alt="">山屿旅行</a>${btn('about','体验版','trial')}
    <nav aria-label="主导航">${nav()}</nav>
    <div class="tools">${btn('scan',icon('phone',18)+'手机体验','desktop-scan')}
    ${btn('pass',icon('qr',18)+'会员码','pass')}</div></div>`;
}
function card(){
  const me=member();
  const tag=me.points>=3000||data.current===0?'金卡会员':'悦游会员';
  return `<section class="member-card" aria-label="我的会员卡">
    <div class="identity"><img src="./assets/portrait.svg" class="face" alt="">
      <div><div class="who"><h1>${people[data.current]}</h1>${btn('level',`${icon('crown',13)}${tag}`,'gold')}</div>
      <div class="serial">NO. ${ids[data.current].slice(0,4)} ${ids[data.current].slice(4)}</div></div>
    </div>
    <div class="stats">
      ${btn('history:points',`<b>${fmt(me.points)}</b><span>可用积分${next}</span>`,me.points>=100000?"long":"")}
      ${btn('wallet',`<b>${fmt(me.cash+me.gift)}<small>.00</small></b><span>余额（元）${next}</span>`,me.cash+me.gift>=100000?"long":"")}
      ${btn('coupons',`<b>${me.discounts.length}</b><span>优惠券${next}</span>`)}
    </div>
  </section>`;
}
function shortcuts(){
  const list=[['wallet','储值有礼','recharge'],['earn','消费赚分','spend'],['box','积分兑换','shop'],['log','收支明细','history:all']];
  return `<section class="actions" aria-label="常用服务">${list.map(([pic,title,name])=>{
    const word=`<span>${art(pic)}</span>${title}`;
    return name==='shop'?link(name,word):btn(name,word);
  }).join('')}</section>`;
}
function banner(){
  return btn('invite',`<span class="promo-text"><strong>邀好友，双享好礼</strong>
    <span>好友入会，双方各得 <b>200</b> 积分</span>
    <span class="cta">立即邀请 ${icon('arrow',17)}</span></span>
    <img src="./assets/gift.svg" alt="">`,'promo');
}
function tourGrid(){
  return `<div class="tours">${tours.map((t,i)=>btn('tour:'+i,
    `<span class="scenic"><img src="./assets/${t.id}.webp" alt="${t.city}风光"${i>1?' loading="lazy"':''}>
      <span class="tag">${icon('pin',13)}${t.city}</span></span>
      <span class="description"><strong>${t.name}</strong><span class="sub">${t.days}天${t.days-1}晚<i></i>${t.tag}</span>
      <span class="price"><b><small>¥</small>${fmt(t.price)}</b>／人</span></span>`,'tour')).join('')}</div>`;
}
function sectionTitle(title,side=''){
  return `<div class="section-title"><h2>${title}</h2>${side}</div>`;
}
function home(){
  return `<div class="overview">${card()}<div class="right">${shortcuts()}${banner()}</div></div>
    ${sectionTitle('精选线路',link('trips','全部线路'+next))}${tourGrid()}`;
}
function trips(){
  return `<div class="page-intro"><h1>旅行线路</h1><span>用余额抵扣团费，消费 1 元积 1 分</span></div>${tourGrid()}`;
}
function ticketList(owned=false){
  const list=owned?member().discounts:[0,1,2,3];
  if(!list.length) return empty('暂无优惠券，可到积分商城兑换');
  return `<div class="tickets">${list.map((id,index)=>{
    const t=tickets[id];
    return `<div class="ticket tone-${id%2}"><div class="ticket-val"><b><small>¥</small>${t.value}</b>满 ${t.limit} 元可用</div>
    <div class="ticket-info"><h3>${t.name}</h3><span>${owned?'全线路通用':fmt(t.price)+' 积分'}</span></div>
    ${owned?btn('use:'+index,'去使用','mini'):btn('item:'+id,'兑换','mini')}</div>`;
  }).join('')}</div>`;
}
function shop(){
  return `<div class="page-intro"><h1>积分商城</h1>${btn('coupons','我的优惠券'+next,'plain')}</div>
    <div class="shop-total"><div>可用积分<b>${fmt(member().points)}</b></div>${btn('history:points','积分明细'+next,'plain')}</div>
    ${sectionTitle('旅行抵扣券')}${ticketList()}`;
}
function me(){
  const info=[
    ['tickets','我的优惠券','coupons'],['friends','邀请好友','invite'],['history','收支明细','history:all'],
    ['phone','扫码体验','scan'],['help','演示说明','about'],['reset','重置演示数据','reset']
  ];
  if(data.claimed.some(Boolean))info.splice(3,0,['user','切换演示会员','switch']);
  return `<div class="profile">${card()}<section class="menu">${info.map(([pic,title,name])=>btn(name,icon(pic,21)+title+next)).join('')}</section></div>`;
}
function empty(message){
  return `<div class="empty">${icon('map',34)}${message}</div>`;
}
const sheet=$('sheet');
const note=t=>`<p class="note">${t}</p>`;
const primary=(id,text)=>btn(id,text,'primary');
const secondary=(id,text)=>btn(id,text,'secondary');
const pair=(a,b)=>`<div class="pair"><span>${a}</span><strong>${b}</strong></div>`;
// Embed copies of the small QR files so opening a pass never waits for another request.
const qrImages={
  'invite-0':'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAWgAAAFoAQAAAABSnlx4AAACsElEQVR4nO1a0Y7jMAhk0P3/L3OCASenPOztnVfCKbRp4wRVaELHMDZMvmH6HWcZ76cNJk8bTJ42mDxtMHnaL/8Azw1xOKPD4iU+qLuD4C68JSbNO9qCePFG3Z2M3YW3ENrMbPFTxCCwX8APQ+xlTfjbPxAwx+CPenEY+Wn/gYmJGI+kbeeVTb/9pekn8YnVGGaZ3Lcb1i9uPRpvcABL3s76JK+hYdx6qDfu/JxsDf8g4MPfP/F0EDMkshQRZ/DMbqdzzqJTD+7+N1jU3yC+WR5y0sy7nf6Xeqg3Fl0vNjGW4HGQvOPkpyPRj+p3jO08mMgGWEBN4NeM2SduPX6+xCq3rbqdS1MZ/WRnfiPpOhFG6ihOLM4o15Pokyd6eH6DWWwBdBWEyd9J6K3i1pO9wR6+oEf09BRPogXisF/cB3rj1kQ6ulisQgrnM6jvPnHr2XhLyt6SXJ1LDUsTz2GfuPVsb/P2kmfmJ/kAhGyyuvp2cZ/qDTh9r2ZeojohpWRlPvPl1vy2pBPzPA9Ftgi8apR//u2/NP0w/kawt/FiIpyqFefRVnHrod5Yq/FZccs1Qy4BZdYbtuEt5ubzIltMy2/KKHltOfbJEz3a27iec1ufl7UZIiXZ4ZONeCMZOsvtwDpWjrO3ry6oW54cq8dKrS3gLgmmHBscP/m9UR+02mmCVZ3cFxpYKbbKEz3Z2+KUuomFNBWrarUCcQkozeI+ef+JlShrNUcS82QaFuB94tY37I+V3DhIEbzKk9uWiT5x6yv2x6LY+iYRXpV4p7j1Hftj4cBWhrNI4RQ68+XeejBsbVxD0sq1CNEtT/Ql3kj9hFhXLz967HY91qjKWiw7lKDCnvPagNI3T87cHytB2SkXxpXaJ8ECvE/c+ob9sQfFreP9sMHkaYPJ0waTp52KyW+uCTrLwDWZvgAAAABJRU5ErkJggg==',
  'invite-1':'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAWgAAAFoAQAAAABSnlx4AAACsUlEQVR4nO1aAY7cMAgE1P9/eSoYcFa1qutdvSs7gdtkL2sUoQkZD9gK+YbZd5ylvWdrTGZrTGZrTGZrTGb75Sfl/1A/wOv48hNqtBFchbfEpBloqygCdL/KoRrtjF2FtyS6kdgOuP/mmIM5npg3Q6xlTZBARFR1sMyie39p9qT8piniL5KZh4O/Zdx2Nt7IM2KWDP4g9C+jW8VtR+OtvHCIhSpl5Dqnzg9EYo/w1j/qeeU0yZHUhZ+JxB6kvzEkuFBxB5UQex8kw+wUt91DD2rMllH0ZOrXC4C94rajvZVqO8S3cgAhC2MsHkLXOwvxRtKIM8lV3guoDasS2i9PzvPWIo3iaOWRvZMYZH3f/L1QnyhbJq/dqhLi18BOeWKn60HNb+g4J22neOn8XvZ01IWJwKdIUc6UQd7+yWfS/aqlbwMGf4OpTTpxbTL6hVu9l3a0t1J1j+ISwSA8JeM0f6/DG9mI9SxHVJRuLOsT+15vWMrfyDzGaJn4MxiisGbV3d7L87x1FDMsLXGJkRLeL02rfeK2w/vfSikCXg3FXetpyS37xG1He4M9bwKNmD7ZSGGJH8rwM5E8w1uTv10Axg9F3qSTzu+1fILikJeVnqrkE/if3Nva+6/z5bXHBNkovMAe2yEawYXrxTr6shJcTinO7ShFKJ2x6/rf4hOlxMebJ0kw7IgXzTTes/0IE/WZsnaxYVSUo9L8n3v/o9nz1uc113myW5Xtwlz6eXck9hxvpdWeTXELIqFITPWyX9zH74+VsXScBedVc749Envo/lhhmZOdq6sAenck9kBvpDQMHoFTjOsUxMLDZyP5ym6xPxbM8NE4Ybnzskt2n7jtDvtj5epc1SW/dLu47Rb7YyXPubBT2zarDb5R3HaT/bGnxG3tPVljMltjMltjMtupmPwGMnoo73uxJsUAAAAASUVORK5CYII=',
  'pass-0':'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAWgAAAFoAQAAAABSnlx4AAACpUlEQVR4nO1a0W7kMAgEdP//y1PBgLNbP/RaOZXdgCrXSVCEJrNjwFbIN8y+4yztPVtjMltjMltjMltjMts/H5RzqEAh/icCv+0D6mkjuApviUXTQdYEuCCPoZ42Y1fhLYluEPxC2i9JdN5phVirmnB81Ud1oi9995dmT+I3TZ3dqddO6NDyPeO2s/FGjkgdCajflsrbI7EH4a28cIiFgjK4zmzlFyKxR3jrp3pemRbyiQONPeO2o/NvvHAYZHUsmH4/MvLMUPaJ247XE7xwWvPi5QeAveK2s73hVNYLaxG4kvsNkp1L53ZxH1xf6vsg/AZDzW+PxB7hrVmsV12p7JmM//WQ833itrP5rTkoBVxDTeJOYF3Q7xO3Heqt+JSgIFfM6hfWnc5P1uGtPru6gChaMxMMqeEyug9P7GxveI9K1EGtLqxj7LmJI41d4z64XwXyWaLjfdGe6Unn3yu/DoLBhFejoowpPbJp1fn3Orw1cMaLmEh+A5DyVWTu87u089dLHVmh1OJZhWXr9+r+t4Zkj15JJSSIJVRLxffhiR3qLXDLaYgIan5tFucDYJ+47WRvTam+mIzsm7h8R1O2+X1DfYmr0uR+2sv2ww/ebe09WTUEmYWkbGdXsMAexyEawUWs0si8XaN1tE/q5Emeter8eyHeiOSkZFq5PpZoc9Phx+/+X7MnecPLyjpnhVFRvleaG8Z9Zv6NKnDYOqGEX4dSKOx3R2LPOx8rpdmU8Ny35Ffofuzi/UthOqKjvKyCEzvyxP7E+Vi5jsZm34Sy3udjb/o6iATQm4WhIa4vkSUm7PvwxP7C+VhEURnMrs1inoro/uDq/qCUYewwxBVzct2OJ3Z8/1uq9a0Ff9b6ff5keb/qPJ5Ye0/WmMzWmMzWmMx2KiYfRSw50fSueCQAAAAASUVORK5CYII=',
  'pass-1':'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAWgAAAFoAQAAAABSnlx4AAACvUlEQVR4nO1ai27DMAjkrP3/LzNxh91M1h6t3M1eYWmTLChCN3aGw3C7w9o9zlbesxUmsxUmsxUmsxUms73FF3TtceVwuOVhzqM/LQTX4G1cNGGCGQI84NZfoj8tvJf9FwNCFkpn5nbcu1+eFt7PYE3nh0CTUVa++yt7TW9EJg8qQaf2P4jkP/O3KYu1WhpcxEIeh/enW8XdjsYbeUeM80cP4owN426HeuNjPw9RNklF3P3BYZ+428neIFPzsCASJbTzIvjl9yJ5DW8PSD2KEhdXi7PHojkq8c3iPra/9OTwAJlYZ1bn/egx94m7HeqN0TyqmzeukR3fyPy49u3ibod6I6EcIgmYzOMccCv7Sz9ZxyembvKa6UawCbhUlfvf3cr7E0wSakCKSZxGmZLl4cX7p9bK+7P6hIpJZw5wmVQdLmGWqV4IruJvdAphBz+EKvb0LBWTZSpjl9XfCME7s9hyxVQ1PuqWwnsda3rQNYtuJIOnfsKeczB4MfJsj2LizG5oupAMHt+jByq8l+knHuktIdaZ7FpDBTyp5eF3/9jaK3mjayeg4J1CeC8Tif0vRfIa8wbLcbHrOlXvW9eTBL5P3O1kb0+sczhs0gizWsG+cZ/r7YGzOkofTf0N7i5ZbRf3od6uyQL3nCDLERWCmetZH+4W98H6t4/9PsY0z8laliZJ4PvE3Q71hkhDJR8n8qbCW/pJzu1L/16sx9pFRXF+Msf7My2e++RJO9Qb1/G7Zjno8klXsCReFd6L89tyD5sJZCEtUn/s3a28v94fK3HWlc6jwdQvqx5c2V8iBRPLM8VZyd+jyayMXdrP23XuYHE5thHWfP45rOnSYrVlk8rs2MhZ9ffS/Pa89QRZsx7pKrc2s1bARXhDN7nTx8Xco5Gv/SdP2x/7jVWFN1thMlthMlthMlthMtt9mLwDpDIz8G+eRqsAAAAASUVORK5CYII=',
  'scan':'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAUgAAAFIAQAAAAAab1qeAAACUklEQVR4nO1a227rMAyThPP/v8xBpJTs0e2wE6uzOiROS2Ayo5tlO2xRYhVoB7kisYRKOcgViSVUykGuSCyh/jryX15cY4VSN9SzXSM8rmdM4tPIpJu5BnBw6PcvNmZGsQGfJuaczCHvSShp9LbbKTOKHfhsKctEDSfOKDZCIjkkp3n1//zfP8g+oVsySDbl52TXttAzRvHp9YSMnPy0v982OmVG8TyfuJ+Z1jt8KpAOm1FsUH+CZojLIO/Sid9voGfMQiI/zmoJUEJy17Od+tPeYt6vql62SnPt0n6T9z4DCfp3JiNV9ZdVapGEsz6yl/h0Jp68MrHnConM1pLTf/dtfhTSOz6yTLoLp/quB/a0njGsH+Lp7HRtEdyLzTTaEz9jmU+vJh2zTtZN/CsX5w0FmWIhsUP/E511alXEW8VOiPQpM4rnkbiCZFehWX6qzgef99BzSj6yTklKS10vKZJCIXXMjGILfzdVmt1YomVWv8l20DPG5SNTQroXRN2rxw56xiSkq4Osfh3DZvn8VT7ZFnpO8XcDV5visPKQUnyKn/gZrzPv7H9U3anGMqn1XnBOsZDYBeltniSRhVLZLLbSc0I+kqio763i2oNHef6UGcU+50NAQmud1Jtzdvqf9no/xHSaoTp3iqCdn/BrbzM+FelaVXKfo9pNaoPqaRs95yFBcitwctvDTj853jxv47VNXA5fGyD46Tv6q+dDUDnoPlunkw32vJ4xBOnfDoF0D4S09gUnv9u79edHWEgc5ILECohykCsSS6iUg1yRKSx9AeBZ6LAazh+KAAAAAElFTkSuQmCC'
};
const qr=(src,alt)=>`<div class="qr"><img style="aspect-ratio:1" src="${qrImages[src]}" alt="${alt}"></div>`;
function openSheet(title,body,back=''){
  if(!sheet.open){
    history.pushState({panel:true},'',location.href);
  }
  sheet.innerHTML=`<div class="handle"></div><div class="sheet-top">${back?btn(back,icon('back')+'<span class="sr">返回</span>','back'):''}<h2 id="sheet-title">${title}</h2>${btn('close',icon('close',21)+'<span class="sr">关闭</span>','close')}</div><section class="sheet-body">${body}</section>`;
  if(!sheet.open) sheet.showModal();
  document.body.classList.add('locked');
  sheet.scrollTop=0;
}
function hide(){
  if(sheet.open) sheet.close();
  document.body.classList.remove('locked');
}
function closeSheet(){
  hide();
  if(history.state?.panel)history.back();
}
function success(title,sub,more=''){
  persist();
  render();
  openSheet('操作结果',`<div class="result"><span>${icon('check',32)}</span><h2>${title}</h2><p>${sub}</p></div>${primary('close','完成')}${more}`);
}
function ledger(tab){
  const entries=member().rows.filter(r=>tab==='all'||r[tab]);
  const list=entries.map(r=>{
    const val=(n,unit)=>n?`<b class="${n>0?'positive':''}">${n>0?'+':'−'}${fmt(Math.abs(n))} ${unit}</b>`:'';
    return `<div class="entry"><div><h3>${r.name}</h3><small>${r.note}</small><small>${r.time}</small></div><div>${tab!=='balance'?val(r.points,'积分'):''}${tab!=='points'?val(r.balance,'元'):''}</div></div>`;
  }).join('');
  openSheet('收支明细',`<div class="segments">${[['all','全部'],['points','积分'],['balance','余额']].map(([id,txt])=>btn('history:'+id,txt,tab===id?'active':'')).join('')}</div>${list||empty('暂无记录')}`);
}
function wallet(){
  const m=member();
  openSheet('我的余额',`<div class="summary"><span>可用余额（元）</span><strong>${fmt(m.cash+m.gift)}.00</strong></div>
    ${pair('储值本金',amount(m.cash))}${pair('赠送旅行金',amount(m.gift))}
    ${note('体验规则：旅行金与本金一起抵扣出游费用，旅行金不可提现。')}${primary('recharge','储值有礼')}${secondary('history:balance','余额明细')}`);
}
function recharge(i){
  const [money,bonus]=packages[i];
  openSheet('储值有礼',`<div class="offer"><b>充 ${fmt(money)} 送 ${fmt(bonus)}</b><span>本次共到账 ${fmt(money+bonus)} 元</span><img src="./assets/gift.svg" alt=""></div>
    <div class="options">${packages.map(([p,g],j)=>btn('recharge:'+j,`<b>${amount(p)}</b><small>送 ${fmt(g)} 元</small>`,j===i?'chosen':'')).join('')}</div>
    ${pair('储值本金',amount(money))}${pair('赠送旅行金','+'+amount(bonus))}
    ${pair('储值后可用余额',amount(member().cash+member().gift+money+bonus))}
    ${note('仅供体验，不会实际扣款。赠送旅行金仅限模拟出游抵扣。')}
    ${primary('payin:'+i,'模拟储值 '+amount(money))}`);
}
function payin(i){
  const [money,bonus]=packages[i],m=member();
  m.cash+=money;m.gift+=bonus;
  log(m,{name:'储值赠礼',note:`本金 ${fmt(money)} 元，赠送 ${fmt(bonus)} 元旅行金`,balance:money+bonus});
  success('已到账 '+amount(money+bonus),`模拟储值成功，当前可用余额 ${amount(m.cash+m.gift)}。`,secondary('spend','试试消费赚分'));
}
function tour(index){
  const t=tours[index];
  openSheet('线路详情',`<div class="detail"><img src="./assets/${t.id}.webp" alt="${t.city}风光">
    <h2>${t.name}</h2><p>${t.days}天${t.days-1}晚　·　${t.tag}</p>
    <p>${t.intro}</p><div class="stops">${t.points.map(s=>`<span>${s}</span>`).join('')}</div></div>
    ${pair('会员价',amount(t.price)+'／人')}${note('演示线路，含模拟结算和积分奖励，不会产生真实预订。')}
    ${primary('book:'+index,'模拟预订')}`);
}
function spend(tourIndex=-1, coupon=-1){
  const t=tours[tourIndex];
  ui={tourIndex,coupon};
  const m=member();
  openSheet(t?'确认行程':'消费赚分',
    `${t?`<div class="trip-line"><img src="./assets/${t.id}.webp" alt=""><div><b>${t.name}</b><span>${t.days}天${t.days-1}晚　·　1 人</span></div></div>`:''}
    <label class="field">消费金额（整元）<span>¥<input id="cost" aria-label="消费金额" autocomplete="off" type="text" inputmode="numeric" maxlength="6" value="${t?t.price:(coupon>=0?Math.max(tickets[m.discounts[coupon]].limit,500):500)}" ${t?'readonly':''}></span></label>
    <label class="pair">优惠券<select aria-label="优惠券" id="discount"></select></label>
    <label class="pair">使用会员余额（${amount(m.cash+m.gift)}）<input id="use-wallet" type="checkbox" checked></label>
    <div id="breakdown"></div>${note('每实付 1 元积 1 分，含余额抵扣部分。仅模拟结算，不会实际扣款。')}
    <button class="primary" id="settle" data-do="checkout">模拟结算</button>`,t?'tour:'+tourIndex:'');
  $('cost').oninput=()=>{$('cost').value=$('cost').value.split(/[.。．,，]/)[0].replace(/[^0-9]/g,'');recalc()};
  $('discount').onchange=()=>{ui.coupon=Number($('discount').value);recalc()};
  $('use-wallet').onchange=recalc;
  recalc();
}
function recalc(){
  const m=member(),price=Number($('cost').value),i=ui.coupon;
  const t=tickets[m.discounts[i]],used=t&&price>=t.limit;
  const total=price-(used?t.value:0);
  const wallet=$('use-wallet').checked?Math.min(m.cash+m.gift,total):0;
  const b=Math.min(m.gift,Math.ceil(wallet/2)+Math.max(0,Math.floor(wallet/2)-m.cash));
  $('discount').innerHTML='<option value="-1">不使用优惠券</option>'+m.discounts.map((id,j)=>{
    const t=tickets[id],can=price>=t.limit;
    return `<option value="${j}" ${can?'':'disabled'} ${used&&j===i?'selected':''}>满 ${t.limit} 减 ${t.value}${can?'':'（未达门槛）'}</option>`;
  }).join('');
  $('breakdown').innerHTML=pair('余额抵扣','−'+amount(wallet))+pair('模拟补差支付',amount(total-wallet))+pair('本次赚取',`<em>+${fmt(total)} 积分</em>`);
  $('settle').disabled=!Number.isInteger(price)||price<1||price>999999;
  $('settle').textContent=total>0?'模拟结算 '+amount(total):'请输入消费金额';
  return {total,wallet,bonus:b,used};
}
function checkout(){
  if(!$('settle')||$('settle').disabled)return;
  const {total,wallet,bonus,used}=recalc(),m=member();
  if(used)m.discounts.splice(ui.coupon,1);
  m.gift-=bonus;m.cash-=wallet-bonus;m.points+=total;
  const name=tours[ui.tourIndex]?.name||'门店消费';
  log(m,{name:'消费返积分',note:`${name}，结算 ${amount(total)}${used?'，已用券':''}`,points:total,balance:-wallet});
  success(`获得 ${fmt(total)} 积分`,`已模拟结算 ${amount(total)}，其中余额抵扣 ${amount(wallet)}。当前共有 ${fmt(m.points)} 积分。`,secondary('history:all','查看收支明细'));
}
function redeem(index){
  const t=tickets[index],m=member(),ok=m.points>=t.price;
  openSheet('确认兑换',`<div class="summary"><span>${t.name}</span><strong>${amount(t.value)}</strong><span>全线路满 ${t.limit} 元可用</span></div>
    ${pair('可用积分',fmt(m.points))}${pair('所需积分',fmt(t.price))}
    ${note(ok?'每笔模拟消费可用一张券，兑换后可在“我的优惠券”中查看。':`还差 ${fmt(t.price-m.points)} 积分，可先体验消费赚分。`)}
    ${ok?primary('redeem:'+index,'确认兑换'):primary('spend','去赚积分')}`);
}
function exchange(index){
  const t=tickets[index],m=member();
  if(m.points<t.price)return redeem(index);
  m.points-=t.price;m.discounts.unshift(index);
  log(m,{name:'积分兑换',note:t.value+' 元'+t.name,points:-t.price});
  success('兑换成功',`${t.value} 元${t.name}已放入我的优惠券。`,secondary('coupons','查看优惠券'));
}
function invite(){
  const m=member();
  openSheet('邀请好友',`<div class="center"><h2>一起出发，各得 <em>200</em> 积分</h2>
  <p>好友扫码入会，双方各领一份见面礼</p>
  ${qr('invite-'+data.current,'扫码体验好友入会')}
  <div class="refcount">已邀请 <b>${m.friends}</b> 位好友　累计奖励 <b>${fmt(m.friends*200)}</b> 积分</div></div>
  ${primary('copy',icon('copy',18)+'复制邀请链接')}
  ${secondary('friend','模拟一位新好友入会')}
  ${btn('viewInvite','在本机预览好友入会页'+next,'center-link')}
  ${note('仅演示邀请流程。跨设备不互通，在本机模拟好友入会可查看积分变化。')}`);
}
function addFriend(u){
  u.friends++;u.points+=200;
  log(u,{name:'好友入会奖励',note:'成功邀请第 '+u.friends+' 位好友',points:200});
}
function pass(){
  openSheet('我的会员码',`<div class="center"><h2>${people[data.current]}</h2><p>山屿旅行会员</p>
    ${qr('pass-'+data.current,'会员展示码')}<div class="code">NO. ${ids[data.current]}</div></div>
    ${note('此码仅供演示会员身份，不用于付款。邀请新会员请使用专属邀请二维码。')}${primary('invite','邀请好友')}`);
}
function scan(){
  openSheet('扫码体验',`<div class="center"><h2>山屿旅行会员中心</h2><p>用手机相机或微信扫一扫打开</p>${qr('scan','会员中心演示二维码')}</div>${note('扫码进入体验版首页。积分、余额和优惠券均为示例，仅保存在本机浏览器中。')}${primary('close','知道了')}`);
}
function onboarding(id,isCard){
  const index=ids.indexOf(id);
  if(index<0)return home();
  const claimed=data.claimed[index];
  return `<section class="welcome"><img class="welcome-head" src="./assets/alpine.svg" alt="">
    <div class="welcome-text">${isCard?`<img class="face" src="./assets/portrait.svg" alt=""><h1>${people[index]}</h1><p>山屿旅行会员　·　${ids[index]}</p>${note('会员码体验页，仅展示虚构会员信息。')}${link('home','进入会员中心','primary')}`:
    `<img class="welcome-gift" src="./assets/gift.svg" alt=""><h1>${claimed?'你已领取入会礼':people[index]+' 邀你加入山屿旅行'}</h1>
      <p>${claimed?'这份入会礼已在本机领取。':'一键体验入会，和好友各领一份礼物。'}</p>
      <div class="welcome-points"><b>200</b> 积分</div>
      ${primary('join:'+index,claimed?'查看新会员账户':'体验入会，领 200 积分')}
      ${note('无需手机号，不采集真实身份。奖励仅在此浏览器内模拟，无法回传到好友手机。')}
      ${link('home','返回会员首页','center-link')}`}</div></section>`;
}
function goHome(){
  history.replaceState(null,'','#/home');
  render();window.scrollTo(0,0);
}
function join(index){
  const target=1-index,newUser=data.users[target];
  const claimed=data.claimed[index];
  if(!claimed){
    data.claimed[index]=true;
    addFriend(data.users[index]);
    newUser.points+=200;
    log(newUser,{name:'新会员见面礼',points:200,note:'来自'+people[index]+'的邀请'});
  }
  data.current=target;persist();goHome();
  if(!claimed)success('入会成功，奖励 200 积分',`你正在体验${people[target]}的会员账户。“我的”中可切换到邀请人，查看本机模拟的奖励。`,secondary('switch','切换到邀请人'));
}
function render(){
  const [,page,id]=location.hash.split('/');
  const options={home,trips,shop,me};
  const landing=(page==='join'||page==='card')&&ids.includes(id);
  currentPage=landing?page:(Object.prototype.hasOwnProperty.call(options,page)?page:'home');
  document.title=({home:'会员中心',trips:'旅行线路',shop:'积分商城',me:'我的',card:'会员名片',join:'邀请入会'})[currentPage]+' · 山屿旅行';
  $('header').innerHTML=header();
  $('mobile').hidden=landing;
  $('mobile').innerHTML=landing?'':nav();
  $('main').innerHTML=(landing?onboarding(id,page==='card'):options[currentPage]())+
    `<footer>山屿旅行 · 体验版<br>${ephemeral?'当前浏览器无法保存数据，刷新后将重置':'仅本机模拟，所有操作均不涉及真实交易'}</footer>`;
}
async function copyInvite(){
  try{await navigator.clipboard.writeText(inviteURL());openSheet('邀请链接已复制',`<div class="result"><span>${icon('check',32)}</span><p>将链接发送给好友，即可体验扫码入会流程。</p></div>${primary('invite','返回邀请页')}`)}
  catch{
    openSheet('长按复制邀请链接',`<input id="share-url" aria-label="邀请链接" readonly>${primary('invite','返回邀请页')}`);
    $('share-url').value=inviteURL();$('share-url').select();
  }
}
const actions={
  close:closeSheet,invite,pass,wallet,payin,checkout,scan,
  recharge:i=>recharge(i??2),spend:()=>spend(),book:i=>spend(i),use:i=>spend(-1,i),tour,
  history:ledger,item:redeem,redeem:exchange,join,
  coupons:()=>openSheet('我的优惠券',`${ticketList(true)}${note('每单限用一张，消费时可选择符合金额的优惠券。')}${secondary('toShop','去积分商城')}`),
  toShop:()=>{hide();history.replaceState(null,'','#/shop');render();window.scrollTo(0,0)},
  level:()=>openSheet('会员权益',`${pair('消费奖励','每满 1 元积 1 分')}${pair('邀请奖励','双方各得 200 积分')}${pair('储值赠礼','最高赠 1,000 元旅行金')}${note('会员等级为展示样例，所有权益均为演示规则。')}${primary('close','知道了')}`),
  copy:copyInvite,
  friend:()=>{addFriend(member());success('邀请奖励 +200 积分',`已模拟新好友入会，你的可用积分为 ${fmt(member().points)}。`,secondary('history:points','查看积分明细'))},
  viewInvite:()=>{hide();history.replaceState(null,'',inviteURL());render();window.scrollTo(0,0)},
  switch:()=>{data.current=1-data.current;persist();hide();goHome();notify('已切换为'+people[data.current])},
  about:()=>openSheet('关于体验版',`<div class="info"><h3>试一笔会员消费</h3><p>在“储值有礼”选择充 1,000 送 1,000，再到“消费赚分”结算，查看收支明细。</p><h3>体验邀请和兑换</h3><p>首页邀请好友可预览入会页，也可以直接模拟一名好友入会。积分能在商城换成旅行券。</p><h3>仅在当前浏览器演示</h3><p>品牌、会员和金额均为示例。无实际交易、真实预订或跨设备同步。在“我的”中可以重置演示数据。</p></div>${primary('scan','扫码体验')}${secondary('close','返回')}`),
  reset:()=>openSheet('重置演示数据',`<p>将恢复两位演示会员的初始积分、余额和优惠券，清除本次演示产生的记录。</p>${primary('resetOK','确认重置')}${secondary('close','取消')}`),
  resetOK:()=>{data=initial();persist();hide();goHome();notify('已恢复初始演示数据')}
};
document.addEventListener('click',e=>{
  const button=e.target.closest('[data-do]');
  if(!button||button.disabled)return;
  const [type,arg]=button.dataset.do.split(':');
  if(typeof actions[type]==='function')actions[type](arg!==undefined&&/^\d+$/.test(arg)?Number(arg):arg);
});
sheet.addEventListener('cancel',e=>{e.preventDefault();closeSheet()});
sheet.addEventListener('click',e=>{
  if(e.target!==sheet)return;
  const r=sheet.getBoundingClientRect();
  if(e.clientY<r.top||e.clientX<r.left||e.clientX>r.right||e.clientY>r.bottom)closeSheet();
});
window.addEventListener('popstate',()=>{if(!history.state?.panel)hide()});
window.addEventListener('hashchange',()=>{hide();render();window.scrollTo(0,0)});
if(history.state?.panel)history.replaceState(null,'',location.href);
if(location.hash==='#/join/'+ids[1]&&!data.users[1].rows.length&&!data.claimed[1]){
  data.users.reverse();data.current=1;
}
render();
