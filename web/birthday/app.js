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
$("sharing").onclick=()=>modal("생일 펀딩 공유하기",location.protocol==="file:"||["localhost","127.0.0.1"].includes(location.hostname)?"로컬 미리보기예요. 배포 후 링크를 공유할 수 있어요.":location.href,location.protocol==="file:"?"":location.href,"링크 복사")
$("join").onclick=()=>modal("생일 선물 보태기",(account?"우리은행 "+account:"아직 입금 계좌를 준비하고 있어요.")+"\n\n송금할 금액을 정한 뒤 계좌번호를 복사해 은행 앱에서 보내주세요."+(hosted?"\n\n현재 자동 집계 준비 중으로 송금 직후에는 내역이 표시되지 않아요.":""),account.replaceAll("-",""),"계좌번호 복사")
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
function render(){
 const sum=balance,pct=sum/340500*100
 $("raised").textContent="$"+(Math.floor(sum/15)/100).toLocaleString("en-US",{maximumFractionDigits:2})
 $("ratio").textContent=(Math.floor(pct*10)/10)+"%"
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
 function item(name,cash,icon,ts){
 const node=document.createElement("div")
 node.className="item"
 const symbol=document.createElement("span"),amount=document.createElement("b")
 symbol.innerHTML=icon
 amount.textContent=won(cash)
 const label=document.createElement("bdi")
 label.textContent=name
 node.append(symbol,label)
 if(ts){const t=document.createElement("time");t.textContent=time.format(ts);node.append(t)}
 node.append(amount)
 return node
 }
 $("list").replaceChildren(...gifts.slice(0,limit).map(g=>item(g.nick||"익명",g.won,art("heart"),g.ts)))
 if(!gifts.length)$("list").innerHTML=empty("mail","아직 도착한 선물이 없어요.<br>첫 번째 선물을 기다리고 있어요!")
 $("more").hidden=gifts.length<=limit
 $("ranking").replaceChildren(...[...scores.values()].sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0],"ko")).slice(0,5).map(([name,n],i)=>item(name,n,["🥇","🥈","🥉","4","5"][i])))
 if(!scores.size)$("ranking").innerHTML=empty("crown","첫 번째 주인공은 누구일까요?<br>입금자별 누적 금액으로 순위를 매겨요.")
}
$("more").onclick=()=>{limit+=10;render()}
function deadline(now){
 const d=Math.ceil((Date.parse("2026-12-28T00:00:00+09:00")-now)/86400000)
 closed=d<=0
 $("dday").textContent=closed?"마감":"D-"+d
 $("join").disabled=closed
 if(closed){displayAccount("");$("join").textContent="펀딩이 마감됐어요";if(dialog.open)dialog.close()}
}
let loaded=false
async function refresh(){
 try{
 const response=await fetch("/api/fund",{cache:"no-store",signal:AbortSignal.timeout(8000)})
 if(!response.ok)throw Error()
 const data=await response.json()
 deadline(data.now)
 displayAccount(data.account)
 if(!Number.isSafeInteger(data.balance))throw Error()
 if(!loaded||balance!==data.balance||JSON.stringify(data.gifts)!==JSON.stringify(gifts)){balance=data.balance;gifts=data.gifts;render()}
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
if(hosted){
 const update=()=>{
  deadline(Date.now())
  $("status").textContent=closed?"마감":"자동 집계 준비 중"
 }
 update()
 $("total").textContent="잔액 연동 준비 중"
 $("raised").textContent="—"
 $("ratio").textContent="—"
 $("count").textContent=""
 $("list").innerHTML=empty("mail","입금 내역 자동 집계를 준비 중이에요.<br>송금 후 바로 표시되지 않아요.")
 $("ranking").innerHTML=empty("crown","집계가 시작되면 입금자별 누적 금액으로<br>순위를 보여드려요.")
 if(!closed)fetch("./account.json",{cache:"no-store"}).then(r=>r.json()).then(data=>displayAccount(data.number)).catch(()=>$("status").textContent="계좌 정보 확인 중")
 setInterval(update,30000)
}else refresh()

