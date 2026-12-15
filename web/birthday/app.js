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
let account="",limit=5,gifts=[],closed=false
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
$("sharing").onclick=()=>modal("생일 펀딩 공유하기",location.protocol==="file:"||["localhost","127.0.0.1"].includes(location.hostname)?"로컬 미리보기예요. 배포 후 링크를 공유할 수 있어요.":location.href,location.protocol==="file:"?"":location.href,"링크 복사")
$("join").onclick=()=>modal("생일 선물 보태기",(account?"우리은행 "+account:"아직 입금 계좌를 준비하고 있어요.")+"\n\n받는 분 통장 표시에 ‘생일토끼’처럼 생일 뒤에 공개할 별명을 붙여주세요.\n한글·영문·숫자 1~6자, 공백 없이 입력해 주세요.\n\n같은 별명은 합산하고 별명이 없으면 익명으로 표시해요. 금액과 반영 시각은 공개돼요.",account,"계좌번호 복사")
const time=new Intl.DateTimeFormat("ko-KR",{timeZone:"Asia/Seoul",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"})
const empty=(icon,msg)=>'<div class="empty"><span>'+art(icon)+'</span>'+msg+'</div>'
function render(){
 const sum=gifts.reduce((n,g)=>n+g.won,0),pct=sum/340500*100
 $("raised").textContent="$"+(Math.floor(sum/15)/100).toLocaleString("en-US",{maximumFractionDigits:2})
 $("ratio").textContent=(Math.floor(pct*10)/10)+"%"
 $("fill").style.width=Math.min(pct,100)+"%"
 $("fill").parentNode.setAttribute("aria-valuenow",Math.min(pct,100))
 $("total").textContent=won(sum)+" 모였어요"
 $("count").textContent=gifts.length
 const scores=new Map()
 for(const g of gifts)if(g.nick)scores.set(g.nick,(scores.get(g.nick)||0)+g.won)
 function item(name,cash,icon,ts){
 const node=document.createElement("div")
 node.className="item"
 const symbol=document.createElement("span"),amount=document.createElement("b")
 symbol.innerHTML=icon
 amount.textContent=won(cash)
 node.append(symbol,name)
 if(ts){const t=document.createElement("time");t.textContent=time.format(ts);node.append(t)}
 node.append(amount)
 return node
 }
 $("list").replaceChildren(...gifts.slice(0,limit).map(g=>item(g.nick||"익명",g.won,art("heart"),g.ts)))
 if(!gifts.length)$("list").innerHTML=empty("mail","아직 도착한 선물이 없어요.<br>첫 번째 선물을 기다리고 있어요!")
 $("more").hidden=gifts.length<=limit
 $("ranking").replaceChildren(...[...scores].sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0],"ko")).slice(0,5).map(([name,n],i)=>item(name,n,["🥇","🥈","🥉","4","5"][i])))
 if(!scores.size)$("ranking").innerHTML=empty("crown","첫 번째 주인공은 누구일까요?<br>별명별 누적 금액으로 순위를 매겨요.")
}
$("more").onclick=()=>{limit+=10;render()}
function deadline(now){
 const d=Math.ceil((Date.parse("2026-12-28T00:00:00+09:00")-now)/86400000)
 closed=d<=0
 $("dday").textContent=closed?"마감":"D-"+d
 $("join").disabled=closed
 if(closed)$("join").textContent="펀딩이 마감됐어요"
}
let loaded=false
async function refresh(){
 try{
 const response=await fetch("/api/fund",{cache:"no-store",signal:AbortSignal.timeout(8000)})
 if(!response.ok)throw Error()
 const data=await response.json()
 deadline(data.now)
 account=data.account
 if(!loaded||JSON.stringify(data.gifts)!==JSON.stringify(gifts)){gifts=data.gifts;render()}
 loaded=true
 $("status").className=account&&!closed?"live":""
 $("status").textContent=closed?"마감":account?"5초마다 갱신":"연동 준비 중"
 }catch{
 $("status").className=""
 $("status").textContent=location.protocol==="file:"?"미리보기":"연결 끊김"
 deadline(Date.now())
 }finally{if(location.protocol!=="file:")setTimeout(refresh,5000)}
}
deadline(Date.now());render()
if(location.hostname==="pure-blanche.com" || location.hostname==="www.pure-blanche.com"){
 const update=()=>{
  deadline(Date.now())
  $("status").textContent=closed?"마감":"연동 준비 중"
  if(!closed){
   $("join").innerHTML='<svg><use href="#gift"/></svg>선물 참여 준비 중'
   $("join").onclick=()=>modal("선물 참여 준비 중","아직 입금을 받지 않아요. 계좌 연결이 끝나면 이곳에서 참여 방법을 확인할 수 있어요.")
  }
 }
 update()
 setInterval(update,30000)
}else refresh()
