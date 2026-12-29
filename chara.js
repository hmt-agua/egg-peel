/* 蛋设：性格、名字、职业、口头禅、表情和卡片。只存 {k:性格, s:种子, r:稀有}，其余都由种子推出来 */
const CH=(()=>{
const TR={
soc:{n:'社牛蛋',how:'正常剥就会遇到',d:'自来熟，剥壳时还在跟你聊天。',q:['你也来剥蛋啊？','加个好友吧，我不咸。','这桌我都认识。','来都来了，拍一张。'],f:'soc'},
zen:{n:'佛系蛋',how:'慢慢剥完一颗',d:'剥多久都行，它不急，你也别急。',q:['都行，可以，没关系。','慢慢来，我又不会飞。','急什么，粥还没好。','随缘入锅。'],f:'zen'},
fast:{n:'急性子蛋',how:'一口气快快剥完',d:'壳还没掉完，它已经想好下一站了。',q:['好了没好了没？','直接说重点。','三分钟？太久了。','我先走一步。'],f:'fast'},
glass:{n:'玻璃心蛋',how:'剥破一点，但还是三星',d:'身上有一点伤，会记很久。',q:['你刚刚是不是用力了？','我没事，真的没事。','轻一点，我听得见。','没哭，是水煮的。'],f:'glass'},
perf:{n:'完美主义蛋',how:'完整度 100%',d:'一个小坑都不许有，灯光也要对。',q:['左边还有一点壳。','重拍，刚才角度不对。','差一点就是差很多。','请从正面看我。'],f:'perf'},
late:{n:'拖延症蛋',how:'剥到一半停很久',d:'剥到一半想休息，它特别理解。',q:['明天一定出锅。','再泡五分钟。','在做了，在做了。','先收藏，等下再说。'],f:'late'},
clingy:{n:'黏人精蛋',how:'剥完一颗爱粘壳的蛋',d:'壳不想走，它也不想走。',q:['再陪我一片。','你要去哪，带上我。','我们是不是一直没聊天？','不许剥别的蛋。'],f:'clingy'},
smooth:{n:'丝滑蛋',how:'一口气撕下 10 片',d:'一撕到底，自己都觉得很解压。',q:['就这？再来。','全程没有卡顿。','听到那一声了吗？','顺，非常顺。'],f:'smooth'},
shy:{rare:1,n:'社恐蛋',how:'运气好时遇到',d:'壳剥掉了，自己又穿了回去。',q:['能不能打字说？','你先走，我等下一班电梯。','我不在。','看我一眼就好，别两眼。'],f:'shy'},
flop:{rare:1,n:'摆烂蛋',how:'运气好时遇到',d:'试过站起来，觉得没必要。',q:['躺平也是一种煮法。','就这样吧，挺好的。','今天不营业。','别扶，扶了还倒。'],f:'flop'},
grind:{rare:1,n:'卷王蛋',how:'运气好时遇到',d:'凌晨四点的锅，它见过。',q:['我再煮十分钟。','你们先睡，我改完这版。','周末？什么是周末。','已经在写下一颗的计划了。'],f:'grind'}};
const NAME=['蛋定','蛋妮','蛋丁','蛋尼尔','蛋黄派','蛋挞','荷包侠','白煮生','卤大师','滚滚','糖心','蛋小仙','半熟','蛋生','老蛋','圆圆','阿壳','蛋白质','溜溜','太阳','欧姆','蛋清清','小满','茶茶'],
JOB=['早餐顾问','资深试睡员','平底锅体验官','便利店店长','气氛组组长','冰箱二层住户','拉面配角','蛋糕店学徒','自由职业','周一代言人','电梯按钮专员','火锅预备役','咖啡店常客','快递签收员'];
const DAY={wig:'地中海主管',badge:['实习生','部门经理','蛋事长'],notes:'改稿专员',chair:'工位常驻',cap:'泡澡爱好者',towel:'澡堂会员',cucumber:'护肤博主',tub:'泡澡专家',duck:'鸭鸭经纪人',ufo:'外星联络员',wing:'兼职天使',fry:'双黄代言人',sauce:'甜品试吃员',nori:'寿司店新人',sailor:['转学生','学生会长','当红偶像'],suit:['面试第一天','金牌销售','今天结婚'],polo:['周末爸爸','高尔夫新手','复古店主'],school:['课代表','少先队员','大队长'],villain:['小弟','二当家','蛋哥'],shades:['蛋总保镖','甜心辣妹','煤老板'],cup:'早餐店门面',toast:'吐司合伙人'};
const rng=s=>()=>(s=(s*1103515245+12345)%2147483648,Math.floor(s/65536)/32768);
const of=e=>{const c=e.c;if(c&&TR[c.k]&&c.s>0)return c;let h=7;for(const x of JSON.stringify([e.t,e.hp,e.o,e.d||0]))h=(h*31+x.charCodeAt(0))%2147483647;const l=['soc','zen','fast','late','clingy','smooth'];return{k:e.hp<93?'glass':e.hp==100&&h%3==0?'perf':l[h%6],s:h+1}};
const info=e=>{const c=of(e),t=TR[c.r&&TR[c.r]?c.r:c.k],r=rng(c.s),p=l=>l[Math.floor(r()*l.length)],n=p(NAME),j0=p(JOB),q=p(t.q);let j=j0;for(const s of['base','top','head','neck','body']){const i=e.o?.[s],d=i&&DAY[i[0]];if(d)j=Array.isArray(d)?d[Math.min(2,i[1]-1)]:d}return{t,id:c.r||c.k,n,j,q}};
/* 表情：慵懒没力气的细线小脸，眼皮半垂、嘴巴松松的，不画高光和腮红。画布 420×260，中心在 (210,130) */
const face=(g,t,ink='#4a352a',fr=0)=>{const k=t.f,L=(w,...p)=>{g.lineWidth=w;g.beginPath();g.moveTo(p[0],p[1]);if(p.length==4)g.lineTo(p[2],p[3]);else for(let i=2;i<p.length;i+=4)g.quadraticCurveTo(p[i],p[i+1],p[i+2],p[i+3]);g.stroke()},E=f=>[-1,1].forEach(s=>f(210+s*56,120,s)),
 /* 半垂的眼：一条眼皮，底下露半颗眼珠 */
 lid=(x,y,s,d=5,r=9,o=0)=>{g.beginPath();g.ellipse(x+o,y+1,r,r+2,0,0,Math.PI);g.fill();L(5,x-17,y+(s<0?d:-1),x,y-4,x+17,y+(s<0?-1:d))},
 /* 松开的嘴：歪歪的小椭圆，里面一点舌头 */
 mouth=(w=13,h=9,r=0,y=150)=>{g.save();g.translate(210,y);g.rotate(r);g.beginPath();g.ellipse(0,0,w,h,0,0,7);g.fillStyle='#9c4a3c';g.lineWidth=9;g.stroke();g.fill();g.save();g.clip();g.beginPath();g.ellipse(2,h*.9,w*.75,h*.7,0,0,7);g.fillStyle='#f0998a';g.fill();g.restore();g.restore();g.fillStyle=ink},
 drool=(x,y)=>{g.fillStyle='#cfe6f3';g.strokeStyle='#8fb9d2';g.lineWidth=3;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+8,y+15,x,y+18);g.quadraticCurveTo(x-8,y+15,x,y);g.fill();g.stroke();g.strokeStyle=g.fillStyle=ink};
 g.lineCap=g.lineJoin='round';g.strokeStyle=g.fillStyle=ink;
 /* 每种性格 [眼睛, 嘴巴]。fr：0 平常 1 眨眼（本来闭着的就偷看一眼） 2 打哈欠 3 说话 */
 const shut=()=>E((x,y)=>L(5,x-17,y+1,x,y+7,x+17,y+1)),peek=()=>{L(5,137,123,154,130,171,123);lid(266,120,1,3,8)},
 F={soc:[()=>E((x,y,s)=>lid(x,y,s,3)),()=>mouth(16,11)],
 zen:[()=>E((x,y)=>L(5,x-16,y,x,y+9,x+16,y)),()=>L(4.5,200,148,210,154,220,148)],
 fast:[()=>E((x,y,s)=>lid(x,y,-s,8,8)),()=>L(4.5,196,154,203,145,210,152,217,159,224,149)],
 glass:[()=>E((x,y,s)=>lid(x,y,s,9,10)),()=>L(4.5,197,155,203,147,210,151,217,155,223,149),()=>drool(276,fr==1?142:134)],
 perf:[()=>E((x,y,s)=>lid(x,y,s,-1,7,6)),()=>L(4.5,200,151,221,149)],
 late:[()=>E((x,y)=>L(5.5,x-17,y+2,x+17,y+3)),()=>mouth(12,8,.12),()=>drool(222,fr==1?161:157)],
 clingy:[()=>E((x,y,s)=>lid(x,y,s,6,11)),()=>L(4.5,194,147,202,158,210,148,218,158,226,147)],
 smooth:[()=>{lid(154,120,-1,3,9,4);L(5,249,121,266,130,283,121)},()=>L(4.5,200,150,214,157,226,146)],
 shy:[()=>E((x,y)=>{const o=fr==3?-8:8;g.fillStyle='#fffdf8';g.beginPath();g.ellipse(x,y+10,19,17,0,0,7);g.fill();g.lineWidth=4.5;g.stroke();g.fillStyle=ink;g.beginPath();g.ellipse(x+o,y+13,6,7,0,0,7);g.fill();L(5,x-20,y+2,x,y-6,x+20,y+2)}),()=>{}],
 flop:[()=>E((x,y)=>L(5.5,x-16,y+6,x,y-2,x+16,y+6)),()=>mouth(15,8,-.1),()=>drool(196,fr==1?159:155)],
 grind:[()=>E((x,y,s)=>{lid(x,y,-s,5,7);L(3,x-12,y+17,x,y+22,x+12,y+17)}),()=>L(4.5,196,152,224,152)]}[k],asleep=k=='zen'||k=='late'||k=='flop';
 if(fr==1)asleep?peek():shut();else if(fr==2)E((x,y)=>L(5,x-16,y+7,x,y-3,x+16,y+7));else F[0]();
 if(k!='shy'){if(fr==2)mouth(13,16,0,157);else if(fr==3)k=='soc'?mouth(11,6):mouth(10,8);else F[1]()}if(fr!=2)F[2]?.()};
/* 图鉴里的小头像 */
const icons={},icon=id=>{if(icons[id])return icons[id];const v=document.createElement('canvas');v.width=v.height=180;const g=v.getContext('2d'),t=TR[id];g.fillStyle='#fffaf0';g.strokeStyle='#d9c3ab';g.lineWidth=4;g.beginPath();g.moveTo(90,14);g.bezierCurveTo(132,14,154,76,154,108);g.bezierCurveTo(154,150,126,168,90,168);g.bezierCurveTo(54,168,26,150,26,108);g.bezierCurveTo(26,76,48,14,90,14);g.fill();g.stroke();if(id=='grind'){g.fillStyle='#e2503f';g.fillRect(42,54,96,17)}if(id=='shy'){g.fillStyle='#dba98a';g.beginPath();g.moveTo(90,14);g.bezierCurveTo(118,14,136,42,146,72);for(let i=1;i<=8;i++)g.lineTo(146-i*14,72-(i%2)*12);g.bezierCurveTo(44,42,62,14,90,14);g.fill();g.beginPath();g.moveTo(26,112);for(let i=1;i<=8;i++)g.lineTo(26+i*16,112+(i%2)*12);g.bezierCurveTo(154,150,126,168,90,168);g.bezierCurveTo(54,168,26,150,26,112);g.fill()}
 const f=document.createElement('canvas');f.width=420;f.height=260;face(f.getContext('2d'),t);g.drawImage(f,-36,14,252,156);return icons[id]=v.toDataURL()};
/* 蛋设卡 900×1200。只有两级字：名字大，其余一样大；口头禅是蛋自己说的，用手写字放在对话泡泡里 */
const SF='"Noto Serif SC","Songti SC",serif',SS='"PingFang SC","Noto Sans SC","Microsoft YaHei",sans-serif',HF='Hand,"PingFang SC","Microsoft YaHei",sans-serif';
/* 裁掉空边，让蛋站在影子上。by 脚下的位置，返回蛋顶 */
const eggOn=(g,im,by,mh,mw)=>{const q=document.createElement('canvas');q.width=q.height=480;const u=q.getContext('2d',{willReadFrequently:true});u.drawImage(im,0,0,480,480);const px=u.getImageData(0,0,480,480).data;let x0=480,x1=0,y0=480,y1=0;for(let y=0;y<480;y+=2)for(let x=0;x<480;x+=2)if(px[(y*480+x)*4+3]>40){x0=Math.min(x0,x);x1=Math.max(x1,x+2);y0=Math.min(y0,y);y1=Math.max(y1,y+2)}
 const k=Math.min(2,mh/(y1-y0),mw/(x1-x0)),W=(x1-x0)*k,Hh=(y1-y0)*k,top=by-Hh;g.save();g.globalAlpha=.16;g.fillStyle='#6b4430';g.beginPath();g.ellipse(450,by-6,W*.44,20,0,0,7);g.fill();g.restore();const S=im.width/480;g.drawImage(im,x0*S,y0*S,(x1-x0)*S,(y1-y0)*S,450-W/2,top,W,Hh);return top},
/* 泡泡贴着蛋顶 */
bubble=(g,s,min,top)=>{g.font='54px '+HF;const w=Math.min(780,g.measureText(s).width+96),h=124,b=Math.max(h+58,top-34,min?min+h-60:0),a=b-h,l=450-w/2,r=450+w/2,c=52;g.beginPath();g.moveTo(l+c,a);g.lineTo(r-c,a);g.quadraticCurveTo(r,a,r,a+c);g.lineTo(r,b-c);g.quadraticCurveTo(r,b,r-c,b);g.lineTo(478,b);g.quadraticCurveTo(470,b+18,446,b+32);g.quadraticCurveTo(450,b+14,440,b);g.lineTo(l+c,b);g.quadraticCurveTo(l,b,l,b-c);g.lineTo(l,a+c);g.quadraticCurveTo(l,a,l+c,a);g.closePath();g.fillStyle='#fff';g.fill();g.lineWidth=5;g.lineJoin='round';g.strokeStyle='#4b382c';g.stroke();g.textAlign='center';g.textBaseline='alphabetic';g.fillStyle='#4b382c';g.fillText(s,450,a+81)};
async function card(e,src){const i=info(e),v=document.createElement('canvas');v.width=900;v.height=1200;const g=v.getContext('2d');try{await Promise.all([document.fonts?.load('500 90px "Noto Serif SC"',i.n),document.fonts?.load('52px Hand',i.q)])}catch(x){}
 const im=new Image;im.src=src;await im.decode();const tx=(s,y,f,c)=>{g.font=f;g.fillStyle=c;g.textAlign='center';g.textBaseline='alphabetic';g.fillText(s,450,y)};g.fillStyle='#fffaf3';g.beginPath();g.roundRect(0,0,900,1200,56);g.fill();
 const top=eggOn(g,im,850,570,720);bubble(g,i.q,0,top);
 tx(i.n,982,`500 92px ${SF}`,'#4b382c');tx(`${i.t.rare?'稀有的':''}${i.t.n}，${i.j}`,1054,`400 38px ${SS}`,'#4b382c');tx(i.t.d,1118,`400 38px ${SS}`,'#8a7260');return v}
/* 蛋生履历：换装越多越资深 */
const STG=[[0,'刚出壳'],[1,'见习蛋'],[3,'职场蛋'],[6,'资深蛋'],[10,'退休泡澡蛋']],stage=e=>{const x=+e.x||0;let i=0;STG.forEach(([a],k)=>{if(x>=a)i=k});return{i,n:STG[i][1],next:STG[i+1]?STG[i+1][0]-x:0}};
/* 蛋际关系：相邻两颗符合条件就会聊起来。has(蛋) 判断，[编号, 名字, 条件甲, 条件乙, 甲说, 乙说] */
const it=(e,s,id,a=1,b=9)=>e.o?.[s]?.[0]==id&&e.o[s][1]>=a&&e.o[s][1]<=b,is=(...k)=>e=>k.includes(info(e).id),REL=[
['boss','上下级',e=>it(e,'neck','badge',3),e=>it(e,'neck','badge',1,2),'小同事，方案呢？','在、在写了……'],
['bath','澡友',e=>it(e,'base','tub')||it(e,'head','cap'),e=>it(e,'neck','towel')||it(e,'top','cucumber')||it(e,'head','cap'),'水温刚刚好。','那我搓背，你先泡。'],
['gang','全员恶蛋',e=>it(e,'body','villain'),e=>it(e,'body','villain'),'谁剥的你？','报我名字。'],
['class','同班同学',e=>it(e,'body','school'),e=>it(e,'body','school')||it(e,'body','sailor'),'作业借我抄一下。','我也没写。'],
['deal','谈生意',e=>it(e,'body','suit'),e=>it(e,'body','suit')||it(e,'body','polo'),'这个项目，很有前景。','先吃饭吧。'],
['duck','鸭鸭同好会',e=>it(e,'head','duck'),e=>it(e,'head','duck'),'你的鸭几级了？','它只听我的。'],
['work','卷与躺',is('grind'),is('flop'),'你怎么还躺着？','你怎么还站着？'],
['shy','社交灾难',is('soc','clingy'),is('shy'),'嗨！加个好友！','（已读，不回）'],
['pace','急惊风与慢郎中',is('fast','grind'),is('zen','late'),'快点快点快点！','马上……下周。'],
['hurt','无心之言',is('perf','soc'),is('glass'),'你这里有个小坑。','……我听见了。'],
['lazy','拖延联盟',is('late','flop'),is('late','zen'),'明天再说？','明天再说。'],
['same','照镜子',e=>1,e=>1,'你学我说话？','是你学我说话。']];
const rel=(a,b)=>{for(const r of REL)if(r[0]=='same'?info(a).id==info(b).id:0||r[0]!='same'){if(r[2](a)&&r[3](b))return{r,a,b};if(r[2](b)&&r[3](a))return{r,a:b,b:a}}return null};
/* 测测你是什么蛋：按剥法得出蛋格。o 是图上那颗蛋的打扮，d 说的是玩家自己 */
const ME={
soc:{q:'你也是蛋？巧了。',o:{neck:['shades',2]},d:['你走到哪都能聊两句，','电梯里也不会冷场。']},
zen:{q:'都行，可以，没关系。',o:{base:['tub',1],head:['cap',1]},d:['你剥得很慢，一点也不急。','天塌下来，先喝口水。']},
fast:{q:'说重点。',o:{body:['suit',1]},d:['壳还没看清，你已经剥完了。','三分钟的视频要开两倍速。']},
glass:{q:'我没事，真的没事。',o:{neck:['scarf',2]},d:['嘴上说没关系，','晚上会想三遍。']},
perf:{q:'等一下，歪了。',o:{neck:['badge',2]},d:['一个小坑都没留下。','发朋友圈前要修半小时。']},
late:{q:'在做了，在做了。',o:{head:['cap',2],neck:['towel',1]},d:['剥到一半，你去想别的了。','截止日期是你的好朋友。']},
clingy:{q:'再陪我一会儿。',o:{head:['bow',2]},d:['你舍不得一次剥完。','消息要秒回，拜拜要说三遍。']},
smooth:{q:'就这？再来。',o:{neck:['shades',1]},d:['你一口气撕到底，','做什么都像开了外挂。']}};
async function me(m,src,link){const t=ME[m.k]||ME.soc,v=document.createElement('canvas');v.width=900;v.height=1200;const g=v.getContext('2d'),A='#4b382c',B='#8a7260';try{await Promise.all([document.fonts?.load('500 90px "Noto Serif SC"',TR[m.k].n),document.fonts?.load('52px Hand',t.q)])}catch(x){}
 const im=new Image;im.src=src;await im.decode();g.fillStyle='#fffaf3';g.fillRect(0,0,900,1200);const tx=(s,x,y,f,c)=>{g.font=f;g.fillStyle=c;g.textAlign='center';g.textBaseline='alphabetic';g.fillText(s,x,y)},M=`400 36px ${SS}`;
 tx('我剥了一颗蛋，测出来我是',450,96,M,B);eggOn(g,im,650,400,430);bubble(g,t.q,190,235);
 tx(TR[m.k].n,450,786,`500 104px ${SF}`,A);t.d.forEach((l,i)=>tx(l,450,858+i*54,M,A));
 tx(`用时 ${m.t} 秒`,190,1000,M,B);tx(`一口气 ${m.r} 片`,450,1000,M,B);tx(`完整 ${m.hp}%`,710,1000,M,B);
 tx('你是什么蛋？来剥一颗',450,1106,'54px '+HF,A);tx(link,450,1158,`400 28px ${SS}`,B);return v}
const pick=(p,kind,hp)=>kind.tut?(hp<93?'glass':p.mg>5?'late':p.t<8?'fast':p.run>=kind.n-2?'smooth':p.t>28?'zen':p.up>7?'clingy':hp==100&&p.up<4?'perf':'soc'):hp<93?'glass':p.mg>10?'late':p.run>=10?'smooth':p.t/kind.n<1.2?'fast':p.t/kind.n>2.8?'zen':hp==100?'perf':kind.st>=.25?'clingy':'soc';
return{ME,me,rel,REL,stage,TR,of,info,face,icon,card,pick,RARE:Object.keys(TR).filter(k=>TR[k].rare)}})();
