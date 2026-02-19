const sizeSelect=document.getElementById("size")
const playersInput=document.getElementById("players")

document.getElementById("generateBtn").onclick=generate
document.getElementById("clearBtn").onclick=clearAll

const structure={
16:{start:"octavos", rounds:["octavos","cuartos","semis","final"]},
8:{start:"cuartos", rounds:["cuartos","semis","final"]},
4:{start:"semis", rounds:["semis","final"]}
}

const matchesCount={
octavos:8,
cuartos:4,
semis:2,
final:1
}

function shuffle(arr){
return arr.sort(()=>Math.random()-0.5)
}

function generate(){

clearAll()

const size=parseInt(sizeSelect.value)
const config=structure[size]

let names=playersInput.value
.split("\n")
.map(x=>x.trim())
.filter(x=>x)

if(names.length!==size){
alert("Debes ingresar "+size+" nombres")
return
}

shuffle(names)

toggleRounds(size)
createBracket(config.rounds)
fillFirstRound(config.start,names)
}

function toggleRounds(size){
octavosBox.style.display=size===16?"block":"none"
cuartosBox.style.display=size>=8?"block":"none"
semisBox.style.display="block"
}

function createBracket(rounds){

rounds.forEach(round=>{
const container=document.getElementById(round)

for(let i=0;i<matchesCount[round];i++){

const match=document.createElement("div")
match.className="match"
match.dataset.decided="false"

for(let j=0;j<2;j++){
const p=document.createElement("div")
p.className="player"
p.textContent="-"
p.dataset.round=round
p.dataset.match=i
p.onclick=()=>advance(p)
match.appendChild(p)
}

container.appendChild(match)
}
})
}

function fillFirstRound(round,names){
const slots=document.querySelectorAll(`#${round} .player`)

slots.forEach((slot,i)=>{
slot.textContent=names[i]
setTimeout(()=>slot.classList.add("show"),i*40)
})
}

function getNextRound(round){
if(round==="octavos")return"cuartos"
if(round==="cuartos")return"semis"
if(round==="semis")return"final"
return null
}

function advance(player){

if(player.textContent==="-"||player.classList.contains("winner"))return

const match=player.parentElement

/* 🚨 BLOQUEA SI YA HAY GANADOR */
if(match.dataset.decided==="true") return

match.dataset.decided="true"

/* marcar ganador y perdedor */
const players=match.querySelectorAll(".player")
players.forEach(p=>{
if(p===player) p.classList.add("winner")
else p.classList.add("loser")
})

const round=player.dataset.round

if(round==="final"){
setChampion(player.textContent)
return
}

const matchIndex=parseInt(player.dataset.match)
const nextRound=getNextRound(round)
const nextMatch=Math.floor(matchIndex/2)

const target=document.querySelector(
`#${nextRound} .match:nth-child(${nextMatch+1})`
)

const slots=target.querySelectorAll(".player")

for(let slot of slots){
if(slot.textContent==="-" ){
slot.textContent=player.textContent
slot.classList.add("show")
break
}
}
}

function setChampion(name){
const champ=document.getElementById("champion")
champ.innerHTML=""

const c=document.createElement("div")
c.className="champion"
c.textContent=name

champ.appendChild(c)
setTimeout(()=>c.classList.add("show"),50)
}

function clearAll(){
["octavos","cuartos","semis","final","champion"]
.forEach(id=>document.getElementById(id).innerHTML="")
}