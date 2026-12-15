var people=[
 {id:1,n:"Maya Rivera",c:["#ff7a8a","#ff4d7d"],on:1,u:2,t:"9:41",m:[["in","Did you see the sunset tonight? 🌅"],["in","I took like fifty photos"],["out","Send them over!"],["in","Okay okay, give me a sec"]]},
 {id:2,n:"Design Crew",c:["#2f7bff","#8b4dff"],on:1,u:0,t:"9:12",m:[["in","New mockups are in the folder"],["out","Looks great, love the gradient"],["in","Thanks! Shipping Friday 🚀"]]},
 {id:3,n:"Leo Park",c:["#18c9a4","#1a9bd7"],on:0,u:1,t:"Tue",m:[["in","Are we still on for Saturday?"]]},
 {id:4,n:"Mom",c:["#ffb347","#ff7a45"],on:1,u:0,t:"Mon",m:[["in","Call me when you’re free 💛"],["out","Will do tonight!"]]},
 {id:5,n:"Aisha Khan",c:["#a35bff","#ff5fa8"],on:0,u:0,t:"Sun",m:[["out","Thanks for the book recommendation"],["in","Anytime! Tell me what you think"]]},
 {id:6,n:"Jon Weber",c:["#4fd1c5","#3b82f6"],on:1,u:0,t:"Sat",m:[["in","Game night at mine?"],["out","I’m in 🎲"]]}
];
var replies=["Haha, that’s great 😄","Tell me more!","Sounds good to me","Wait, really? 😮","Love that. Let’s do it","I’ll get back to you in a minute","Okay, perfect 👌","Ha, same here"];
var cur=null,$=function(i){return document.getElementById(i)};
function av(p,s){return '<div class="av'+(p.on?' on':'')+'" style="background:linear-gradient(135deg,'+p.c[0]+','+p.c[1]+');'+(s?'width:'+s+'px;height:'+s+'px;':'')+'">'+p.n[0]+'</div>'}
function esc(s){var d=document.createElement("div");d.textContent=s;return d.innerHTML}
function renderList(){
  var f=$("q").value.toLowerCase(),h="";
  people.filter(function(p){return p.n.toLowerCase().indexOf(f)>-1}).forEach(function(p){
    var last=p.m[p.m.length-1];
    h+='<button class="row'+(p.u?' unread':'')+(cur&&cur.id==p.id?' active':'')+'" data-id="'+p.id+'">'+av(p)+
    '<div class="meta"><b>'+esc(p.n)+'</b><span>'+(last[0]=="out"?"You: ":"")+esc(last[1])+'</span></div>'+
    '<div class="right">'+p.t+(p.u?'<span class="badge">'+p.u+'</span>':'')+'</div></button>';
  });
  $("list").innerHTML=h||'<div class="empty">No chats match your search.</div>';
}
function renderStories(){
  $("stories").innerHTML=people.filter(function(p){return p.on}).map(function(p){
    return '<button class="story" data-id="'+p.id+'">'+av(p)+p.n.split(" ")[0]+'</button>'}).join("");
}
function msgHTML(m){var big=/^\p{Extended_Pictographic}$/u.test(m[1]);return '<div class="m '+m[0]+(big?' big':'')+'">'+esc(m[1])+'</div>'}
function open(id){
  cur=people.filter(function(p){return p.id==id})[0];cur.u=0;
  $("app").classList.add("open");
  $("chat").innerHTML='<div class="head"><button class="icon back" id="back" aria-label="Back to chats">←</button>'+av(cur)+
  '<div class="who"><b>'+esc(cur.n)+'</b><small>'+(cur.on?"Active now":"Active earlier")+'</small></div></div>'+
  '<div class="msgs" id="msgs"><div class="day">Today</div>'+cur.m.map(msgHTML).join("")+'</div>'+
  '<div class="bar"><input id="in" placeholder="Message" aria-label="Message" autocomplete="off"><button class="send" id="send" aria-label="Send">➤</button></div>';
  $("back").onclick=function(){$("app").classList.remove("open");cur=null;renderList()};
  $("send").onclick=send;
  $("in").onkeydown=function(e){if(e.key=="Enter")send()};
  var ms=$("msgs");ms.scrollTop=ms.scrollHeight;renderList();
}
function add(kind,text){
  cur.m.push([kind,text]);var ms=$("msgs"),t=ms.querySelector(".typing");
  var d=document.createElement("div");d.innerHTML=msgHTML([kind,text]);
  if(t)ms.insertBefore(d.firstChild,t);else ms.appendChild(d.firstChild);
  ms.scrollTop=ms.scrollHeight;renderList();
}
function send(){
  var i=$("in"),v=i.value.trim();if(!v||!cur)return;i.value="";
  var p=cur;add("out",v);
  var ms=$("msgs"),t=document.createElement("div");t.className="typing";t.innerHTML="<i></i><i></i><i></i>";
  setTimeout(function(){if(cur!==p)return;ms.appendChild(t);ms.scrollTop=ms.scrollHeight},500);
  setTimeout(function(){
    t.remove();var r=replies[Math.floor(Math.random()*replies.length)];
    if(cur===p){add("in",r)}else{p.m.push(["in",r]);p.u++;renderList()}
  },1700);
}
$("list").onclick=$("stories").onclick=function(e){var b=e.target.closest("[data-id]");if(b)open(b.dataset.id)};
$("q").oninput=renderList;
$("theme").onclick=function(){
  var r=document.documentElement,dark=getComputedStyle(r).colorScheme=="dark";
  r.setAttribute("data-theme",dark?"light":"dark");
};
$("chat").innerHTML='<div class="empty">Select a chat to start messaging.</div>';
renderStories();renderList();
