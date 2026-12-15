const $=id=>document.getElementById(id)
const pixels={
cake:[".......k.......","......kyk......","......kok......",".......k.......","......kwk......","...kkkkwkkkk...","..kpppppppppk..",".kpwwwwwwwwwpk.",".kwwwppwwwppwk.",".kpppkkpppkkpk.",".kwkwyykkwyywk.",".kyyyyyyyyyyyk.","kpppppppppppppk","kkkkkkkkkkkkkkk"],
heart:[".............k...","............kyk..","..kkkk.kkkk..k..."," .kppppkppppk....","kpwwppppppppk...","kpwpppppppprk...","kppppppppprrk...","kpppppppprrrk..."," .kpppppprrrk....","..kpppprrrk...k.","...kpprrrk...kyk","....kprrk.....k.",".....krk........","......k........."],
coin:["....kkkkkk....","..kkyyyyookk..",".kyywwyyyyo ok.","kyywwyyyyyyook","kyyyyyk yyyyook","kyyykkkkyyyook","kyyykyyyyyyook","kyyykkkkyyyook","kyyyyyykyyyook","kyyykkkkyyyook","kyyyyykyyyyook",".kyyyyyyyyook.","..kkyyyyookk..","....kkkkkk...."],
crown:[".......k.......","......kyk......",".k...kyyyk...k.","kyk..kyyyk..kyk","kyy kkyyyyykkyyk","kyyyyyyyyyyyyyk",".kyyyypppyyyyk.",".kyyyyprpyyyyk.",".koooooooooook.",".kkkkkkkkkkkkk.",".kyyyyyyyyyyyk.",".kkkkkkkkkkkkk."],
mail:["....kk.kk....","...kppkppk...","...kpppprk...","....kpprk....","kkkkkkrkkkkkk","kwwwwwkwwwwwk","kpwwwwwwwwwpk","kppkwwwwwkppk","kpppkkkkkpppk","kppkwwwwwkppk","kpwwwwwwwwwpk","kkkkkkkkkkkkk"]}
function art(key){
 const rows=pixels[key].map(s=>s.replaceAll(" ","")),colors={k:"#241f28",p:"#ff94be",r:"#ed487f",w:"#fff",y:"#ffdf60",o:"#ffa238"}
 return '<svg aria-hidden="true" shape-rendering="crispEdges" viewBox="0 0 '+Math.max(...rows.map(r=>r.length))+' '+rows.length+'">'+rows.map((r,y)=>[...r].map((c,x)=>colors[c]?'<rect x="'+x+'" y="'+y+'" width="1" height="1" fill="'+colors[c]+'"/>':'').join("")).join("")+'</svg>'
}
document.querySelectorAll("[data-art]").forEach(el=>el.innerHTML=art(el.dataset.art))
let slide=0
function show(n){
 slide=(n+3)%3
 $("photo").src=[2,5,7][slide]+".jpg"
 $("dots").innerHTML=[0,1,2].map(i=>'<i class="'+(slide===i?'active':'')+'"></i>').join("")
}
show(0)
$("prev").onclick=()=>show(slide-1)
$("next").onclick=()=>show(slide+1)
const hosted=["pure-blanche.com","www.pure-blanche.com"].includes(location.hostname)
let balance=0,account="",limit=5,gifts=[],closed=false
const dialog=document.querySelector("dialog"),won=n=>n.toLocaleString("ko-KR")+"원"
function modal(title,text,value,label){
 $("heading").textContent=title
 $("details").textContent=text
 $("copy").textContent=value?label:"확인"
 $("copy").onclick=async()=>{
 if(value)try{await navigator.clipboard.writeText(value);$("toast").textContent="복사했어요!";setTimeout(()=>$("toast").textContent="",2300)}catch{$("details").textContent+="\n직접 선택해서 복사해주세요.";return}
 dialog.close()}
 dialog.showModal()
}
$("about").onclick=()=>modal("이 웹사이트는 뭔가요?",`안녕하세요, 류민서입니다!

올해 생일 선물은 딱 하나만 받기로 했습니다. 바로 이 키보드, Keychron Orca Echo를 지를 생각입니다. 두 쪽으로 갈라져 있긴 한데 하나로 쳐주세요.

문제는 제 취향이 제 지갑보다 비싸다는 겁니다. 여러분의 도움이 필요합니다.

이 링크가 어쩌다 여기까지 흘러왔는지는 모르겠지만, 기왕 오신 김에 한 푼 적선해 주시면 감사하겠습니다. 타자 칠 때마다 생각할게요.`)
const shareUrl=hosted?"https://pure-blanche.com/birthday/?share=cake":location.href
$("sharing").onclick=()=>modal("생일 펀딩 공유하기",hosted?shareUrl:"로컬 미리보기예요. 배포 후 링크를 공유할 수 있어요.",hosted?shareUrl:"","링크 복사")
$("join").onclick=()=>modal("생일 선물 보태기",(account?"우리은행 "+account:"아직 입금 계좌를 준비하고 있어요.")+"\n\n송금할 금액을 정한 뒤 계좌번호를 복사해 은행 앱에서 보내주세요.",account.replaceAll("-",""),"계좌번호 복사")
function displayAccount(number){
 account=/^[0-9]{4}-[0-9]{3}-[0-9]{6}$/.test(number)?number:""
 $("bank").hidden=!account||closed
 $("number").textContent=closed?"":account
}
$("copyBank").onclick=async()=>{
 if(!account||closed)return
 try{
  await navigator.clipboard.writeText(account.replaceAll("-",""))
  $("toast").textContent="계좌번호를 복사했어요!"
  setTimeout(()=>$("toast").textContent="",2200)
 }catch{modal("계좌번호 직접 복사","번호를 길게 눌러 복사하세요.\n"+account.replaceAll("-",""))}
}
const time=new Intl.DateTimeFormat("ko-KR",{timeZone:"Asia/Seoul",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"})
const empty=(icon,msg)=>'<div class="empty"><span>'+art(icon)+'</span>'+msg+'</div>'
const rate=1500,goal=Number($("goal").textContent)*rate
$("target").textContent="목표 "+won(goal)
const hero=document.querySelector(".hero"),track=$("fill").parentNode
const reduced=matchMedia("(prefers-reduced-motion: reduce)")
let previous=0,frame
function drawStream(from,to){
 cancelAnimationFrame(frame)
 const {left,width}=track.getBoundingClientRect(),screenWidth=document.documentElement.clientWidth
 if(!width||!screenWidth)return
 const first=screenWidth-left
 // Bound the visual length for extreme balances while keeping the exact total.
 const end=Math.min(width*to,first+32*screenWidth)
 const start=Math.min(width*from,end)
 const layer=document.createElement("div")
 layer.className="stream"
 layer.style.left=-left+"px"
 layer.style.width=screenWidth+"px"
 const lines=[]
 for(let offset=0;offset<end;){
  const line=document.createElement("i"),capacity=offset?screenWidth:first
  line.style.left=(offset?0:left)+"px"
  line.style.backgroundPosition="0 0, "+(-offset)+"px 0"
  layer.append(line)
  lines.push({line,offset,capacity})
  offset+=capacity
 }
 track.replaceChildren($("fill"),layer)
 track.style.height=(lines.length*32-6)+"px"
 const duration=reduced.matches||end===start?0:Math.min(2200,500+900*(end-start)/width)
 const began=performance.now()
 function paint(now){
  const t=duration?Math.min(1,Math.max(0,(now-began)/duration)):1
  const distance=start+(end-start)*(1-(1-t)**2)
  for(const {line,offset,capacity} of lines){
   const length=Math.min(capacity,Math.max(0,distance-offset))
   line.hidden=length<=0
   line.style.width=length+"px"
   line.classList.toggle("tip",length<capacity)
  }
  if(t<1)frame=requestAnimationFrame(paint)
 }
 paint(began)
}
function updateGoal(fraction){
 if(fraction===previous)return
 const achieved=fraction>=1
 hero.classList.toggle("achieved",achieved)
 $("thanks").hidden=!achieved
 if(achieved)drawStream(previous>=1?previous:.8,fraction)
 else if(previous>=1){
  cancelAnimationFrame(frame)
  track.replaceChildren($("fill"))
  track.style.height=""
 }
 previous=fraction
}
function resizeStream(){if(previous>=1)drawStream(previous,previous)}
window.addEventListener("resize",resizeStream)
reduced.addEventListener("change",resizeStream)
function render(){
 const sum=balance,pct=sum/goal*100
 $("raised").textContent="$"+(Math.floor(sum*100/rate)/100).toLocaleString("en-US",{maximumFractionDigits:2})
 $("ratio").textContent=(Math.floor(sum*1000/goal)/10)+"%"
 updateGoal(sum/goal)
 track.setAttribute("aria-valuetext",$("ratio").textContent+" 달성")
 $("fill").style.width=Math.min(pct,100)+"%"
 $("fill").parentNode.setAttribute("aria-valuenow",Math.min(pct,100))
 $("total").textContent=won(sum)+" 모였어요"
 $("count").textContent=gifts.length
 const scores=new Map()
 for(const g of gifts)if(g.nick && g.person){
  const entry=scores.get(g.person)||[g.nick,0]
  entry[1]+=g.won
  scores.set(g.person,entry)
 }
 const leaders=[...scores.entries()].sort(([,a],[,b])=>b[1]-a[1]||a[0].localeCompare(b[0],"ko")).slice(0,5)
 const places=new Map(leaders.map(([person],i)=>[person,i+1]))
 const awards=["gold","silver","bronze"]
 function item(name,cash,icon,place,ts){
 const node=document.createElement("div")
 node.className="item"
 const symbol=document.createElement("span"),amount=document.createElement("b")
 symbol.innerHTML=icon
 amount.textContent=won(cash)
 const label=document.createElement("bdi")
 label.textContent=name
 node.append(symbol,label)
 if(awards[place-1]){
  node.classList.add("special",awards[place-1])
  const sprite=document.createElement("i")
  sprite.className="reward"
  sprite.setAttribute("role","img")
  sprite.setAttribute("aria-label","선물 랭킹 "+place+"위")
  node.append(sprite)
 }
 if(ts){const t=document.createElement("time");t.textContent=time.format(ts);node.append(t)}
 node.append(amount)
 return node
 }
 $("list").replaceChildren(...gifts.slice(0,limit).map(g=>item(g.nick||"익명",g.won,art("heart"),places.get(g.person),g.ts)))
 if(!gifts.length)$("list").innerHTML=empty("mail","아직 도착한 선물이 없어요.<br>첫 번째 선물을 기다리고 있어요!")
 $("more").hidden=gifts.length<=limit
 $("ranking").replaceChildren(...leaders.map(([, [name,n]],i)=>item(name,n,String(i+1),i+1)))
 if(!scores.size)$("ranking").innerHTML=empty("crown","첫 번째 주인공은 누구일까요?<br>입금자별 누적 금액으로 순위를 매겨요.")
}
$("more").onclick=()=>{limit+=10;render()}
function deadline(now){
 const d=Math.ceil((Date.parse("2026-12-28T00:00:00+09:00")-now)/86400000)
 closed=d<=0
 const message=closed?"함께해 주신 덕분에 생일 선물이 완성됐어요. 정말 고마워요!":"정말 고마워요! 그런데 아직 끝난 게 아니에요.\n이왕 이렇게 된 거, 진행 바를 어디까지 밀어볼까요?"
 if($("message").textContent!==message)$("message").textContent=message
 $("dday").textContent=closed?"마감":"D-"+d
 $("join").disabled=closed
 if(closed){displayAccount("");$("join").textContent="펀딩이 마감됐어요";if(dialog.open)dialog.close()}
}
let loaded=false,timer
const endpoint=hosted?"https://orca-birthday-fund.pureblancheditor.workers.dev/api/fund":"/api/fund"
async function refresh(){
 clearTimeout(timer)
 if(document.hidden)return
 try{
 const response=await fetch(endpoint,{cache:"no-store",signal:AbortSignal.timeout(8000),credentials:"omit"})
 if(!response.ok)throw Error()
 const data=await response.json()
 deadline(data.now)
 if(!Number.isSafeInteger(data.balance)||!Array.isArray(data.gifts))throw Error()
 if(!loaded||balance!==data.balance||JSON.stringify(data.gifts)!==JSON.stringify(gifts)){balance=data.balance;gifts=data.gifts;render()}
 loaded=true
 $("status").className=closed?"":"live"
 $("status").textContent=closed?"마감":"실시간 갱신"
 if(data.lastAt===null&&!closed)$("total").textContent="첫 입금 알림 대기 중"
 }catch{
 $("status").className=""
 $("status").textContent=location.protocol==="file:"?"미리보기":"연결 끊김"
 deadline(Date.now())
 }finally{
 clearTimeout(timer)
 if(!closed&&!document.hidden&&location.protocol!=="file:")timer=setTimeout(refresh,5000)
 }
}
deadline(Date.now());render()
if(hosted&&!closed){
 fetch("./account.json",{cache:"no-store"}).then(r=>r.json()).then(data=>displayAccount(data.number)).catch(()=>$("number").textContent="")
 $("total").textContent="잔액 확인 중"
 $("raised").textContent="—"
 $("ratio").textContent="—"
}
document.addEventListener("visibilitychange",refresh)
refresh()
