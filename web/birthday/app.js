const $=id=>document.getElementById(id)
const pixels={
moon:[".....kkkk....","...kkyyk.....","..kyyyk......",".kyyyyk......",".kyyywk...y..","kyyywwk..yyy.","kyyywwyk..y..","kyyyywwykk..k",".kyyyyyyykkok",".kyyyyyyyyo k.","..kyyyyyook..","...kkooook...",".....kkkk...."],
heart:[".............k...","............kyk..","..kkkk.kkkk..k..."," .kppppkppppk....","kpwwppppppppk...","kpwpppppppprk...","kppppppppprrk...","kpppppppprrrk..."," .kpppppprrrk....","..kpppprrrk...k.","...kpprrrk...kyk","....kprrk.....k.",".....krk........","......k........."],
coin:["....kkkkkk....","..kkyyyyookk..",".kyywwyyyyo ok.","kyywwyyyyyyook","kyyyyyk yyyyook","kyyykkkkyyyook","kyyykyyyyyyook","kyyykkkkyyyook","kyyyyyykyyyook","kyyykkkkyyyook","kyyyyykyyyyook",".kyyyyyyyyook.","..kkyyyyookk..","....kkkkkk...."],
crown:[".......k.......","......kyk......",".k...kyyyk...k.","kyk..kyyyk..kyk","kyy kkyyyyykkyyk","kyyyyyyyyyyyyyk",".kyyyypppyyyyk.",".kyyyyprpyyyyk.",".koooooooooook.",".kkkkkkkkkkkkk.",".kyyyyyyyyyyyk.",".kkkkkkkkkkkkk."],
mail:["....kk.kk....","...kppkppk...","...kpppprk...","....kpprk....","kkkkkkrkkkkkk","kwwwwwkwwwwwk","kpwwwwwwwwwpk","kppkwwwwwkppk","kpppkkkkkpppk","kppkwwwwwkppk","kpwwwwwwwwwpk","kkkkkkkkkkkkk"]}
function art(key){
 const rows=pixels[key].map(s=>s.replaceAll(" ","")),colors={k:"#241f28",p:"#ff94be",r:"#ed487f",w:"#fff",y:"#ffdf60",o:"#ffa238"}
 return '<svg aria-hidden="true" shape-rendering="crispEdges" viewBox="0 0 '+Math.max(...rows.map(r=>r.length))+' '+rows.length+'">'+rows.map((r,y)=>[...r].map((c,x)=>colors[c]?'<rect x="'+x+'" y="'+y+'" width="1" height="1" fill="'+colors[c]+'"/>':'').join("")).join("")+'</svg>'
}
document.querySelectorAll("[data-art]").forEach(el=>el.innerHTML=art(el.dataset.art))
const hosted=["pure-blanche.com","www.pure-blanche.com"].includes(location.hostname)
let balance=0,carried=0,account="",limit=5,gifts=[],closed=false,goal=169000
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
$("about").onclick=()=>modal("이어폰 교체 펀딩","회사에서 쓸 수면용 이어폰을 마련하려고 해요. 지난 펀딩의 초과금은 마지막 후원자의 이름으로 한 번만 이월했어요. 169,000원이 모이면 펀딩을 마감해요.\n\n모든 입금은 총액에 더해지고, 1,000원 이상부터 내역에 표시돼요. 이름은 일부만 공개하며 익명은 순위에서 제외해요. 지난 펀딩 기록은 아래에서 펼쳐볼 수 있어요.")
const shareUrl=hosted?"https://pure-blanche.com/birthday/?share=office":location.href
$("sharing").onclick=()=>modal("교체 펀딩 공유하기",hosted?shareUrl:"로컬 미리보기예요. 배포 후 링크를 공유할 수 있어요.",hosted?shareUrl:"","링크 복사")
$("join").onclick=()=>modal("펀딩 참여하기",(account?"우리은행 "+account:"아직 입금 계좌를 준비하고 있어요.")+"\n\n송금할 금액을 정한 뒤 계좌번호를 복사해 은행 앱에서 보내주세요.",account.replaceAll("-",""),"계좌번호 복사")
function displayAccount(number){
 account=/^[0-9]{4}-[0-9]{3}-[0-9]{6}$/.test(number)?number:""
 $("join").disabled=!account||closed
 $("bank").hidden=!account||closed
 $("number").textContent=closed?"":account
 if(!account&&$("heading").textContent==="펀딩 참여하기"){
  if(dialog.open)dialog.close()
  $("details").textContent=""
  $("copy").onclick=null
 }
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
const track=$("fill").parentNode
function render(){
 $("credit").hidden=!carried
 $("credit").textContent="지난 펀딩에서 이월한 "+won(carried)+"이 포함돼요."
 $("raised").textContent=won(balance)
 $("target").textContent="목표 "+won(goal)
 $("ratio").textContent=(Math.floor(balance*1000/goal)/10)+"%"
 const pct=Math.min(balance/goal*100,100)
 $("fill").style.width=pct+"%"
 track.setAttribute("aria-valuetext",$("ratio").textContent+" 달성")
 track.setAttribute("aria-valuenow",pct)
 $("total").textContent=closed?"펀딩 마감":won(goal-balance)+" 남았어요"
 $("phase").textContent=closed?"마감":"진행 중"
 $("phase").nextElementSibling.hidden=closed
 $("thanks").hidden=!closed
 $("join").hidden=closed
 $("more").hidden=gifts.length<=limit
 renderBoards(gifts,$("list"),$("ranking"),$("count"),limit)
}
function renderBoards(rows,list,ranking,count,limit=rows.length){
 count.textContent=rows.length
 const scores=new Map()
 for(const g of rows)if(g.nick && g.person){
  const entry=scores.get(g.person)||[g.nick,0]
  entry[1]+=g.won
  scores.set(g.person,entry)
 }
 const leaders=[...scores.entries()].sort(([,a],[,b])=>b[1]-a[1]||a[0].localeCompare(b[0],"ko"))
 const places=new Map(leaders.map(([person],i)=>[person,i+1]))
 const awards=["gold","silver","bronze"]
 function item(name,cash,icon,place,ts,carry){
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
  sprite.setAttribute("aria-label","펀딩 순위 "+place+"위")
  node.append(sprite)
 }
 if(carry){const tag=document.createElement("small");tag.className="carry";tag.textContent="이월";node.append(tag)}
 else if(ts){const t=document.createElement("time");t.textContent=time.format(ts);node.append(t)}
 node.append(amount)
 return node
 }
 list.replaceChildren(...rows.slice(0,limit).map(g=>item(g.nick||"익명",g.won,art("heart"),places.get(g.person),g.ts,g.carry)))
 if(!rows.length)list.innerHTML=empty("mail","첫 입금을 기다리고 있어요.<br>1,000원 이상부터 내역에 표시돼요.")
 ranking.replaceChildren(...leaders.map(([, [name,n]],i)=>item(name,n,String(i+1),i+1)))
 if(!scores.size)ranking.innerHTML=empty("crown","아직 순위가 없어요.<br>입금자별 누적 금액으로 순위를 매겨요.")
}
$("more").onclick=()=>{limit+=10;render()}
let loaded=false,timer,loading=false
const api=hosted?"https://orca-birthday-fund.pureblancheditor.workers.dev/api":"/api"
async function getFund(campaign="office"){
 const response=await fetch(api+"/fund"+(campaign==="office"?"":"/"+campaign),{cache:"no-store",signal:AbortSignal.timeout(8000),credentials:"omit"})
 if(!response.ok)throw Error()
 const data=await response.json()
 if(data.campaign!==campaign||!Number.isSafeInteger(data.balance)||!Number.isSafeInteger(data.goal)||data.goal<=0||typeof data.closed!=="boolean"||!Array.isArray(data.gifts))throw Error()
 return data
}
function attachHistory(section,campaign){
 section.append($("history").content.cloneNode(true))
 const find=name=>section.querySelector("."+name)
 section.querySelectorAll("[data-art]").forEach(el=>el.innerHTML=art(el.dataset.art))
 let loadingHistory=false
 async function load(){
  if(loadingHistory||!find("pastBoards").hidden)return
  loadingHistory=true
  find("pastStatus").textContent="지난 기록을 불러오고 있어요."
  try{
   const data=await getFund(campaign)
   find("pastTotal").textContent=won(data.balance)
   renderBoards(data.gifts,find("pastList"),find("pastRanking"),find("pastCount"))
   find("pastBoards").hidden=false
   find("pastStatus").textContent=data.transferred?
    "총 "+won(data.balance)+" 중 목표를 넘긴 "+won(data.transferred)+"을 회사용 펀딩으로 이월했어요.":""
  }catch{
   find("pastStatus").textContent="지난 기록을 불러오지 못했어요. 다시 펼쳐 주세요."
  }finally{loadingHistory=false}
 }
 section.ontoggle=()=>{if(section.open)load()}
 load()
}
async function refresh(){
 if(loading||closed)return
 clearTimeout(timer)
 if(document.hidden)return
 loading=true
 try{
  const data=await getFund()
  if(!loaded||carried!==data.carried||closed!==data.closed||goal!==data.goal||balance!==data.balance||JSON.stringify(data.gifts)!==JSON.stringify(gifts)){
   carried=data.carried
   balance=data.balance
   gifts=data.gifts
   closed=data.closed
   goal=data.goal
   render()
  }
  loaded=true
  $("status").className=closed?"":"live"
  $("status").textContent=closed?"마감":"실시간 갱신"
  if(closed){
   displayAccount("")
  }else if(hosted&&!account){
   const res=await fetch(api+"/transfer",{cache:"no-store",signal:AbortSignal.timeout(5000)})
   if(res.ok)displayAccount((await res.json()).number)
   if(!account)throw Error()
  }
 }catch{
  displayAccount("")
  $("status").className=""
  $("status").textContent=location.protocol==="file:"?"미리보기":"연결 끊김"
 }finally{
  loading=false
  if(!closed&&!document.hidden&&location.protocol!=="file:")timer=setTimeout(refresh,5000)
 }
}
render()
if(hosted){
 $("raised").textContent="—"
 $("ratio").textContent="—"
 $("total").textContent="모금액 확인 중"
}
attachHistory($("replacement"),"replacement")
attachHistory($("archive"),"orca")
document.addEventListener("visibilitychange",refresh)
refresh()
