const board=document.getElementById("board"),startBtn=document.getElementById("startBtn"),timerText=document.getElementById("timer"),historyBody=document.getElementById("historyBody");
let nums=[1,2,3,4,5,6,7,8,9,10,11,0],playing=false,timer,seconds=0,steps=0,gameCount=1;

const render=()=>{
  board.innerHTML=nums.map(v=>v?`<div class="tile bg${v}">${v}</div>`:`<div class="tile empty"></div>`).join("");
};

const startTimer=()=>{
  clearInterval(timer);seconds=0;
  timer=setInterval(()=>{seconds++;timerText.textContent=`${String(Math.floor(seconds/60)).padStart(2,"0")}:${String(seconds%60).padStart(2,"0")}`;},1000);
};

const shuffle=()=>{
  for(let i=0;i<100;i++){
    let e=nums.indexOf(0),m=[];
    if(e>3)m.push(e-4);if(e<8)m.push(e+4);if(e%4)m.push(e-1);if(e%4!==3)m.push(e+1);
    let r=m[Math.floor(Math.random()*m.length)];
    [nums[e],nums[r]]=[nums[r],nums[e]];
  }
};

const checkWin=()=>{
  if(nums.every((v,i)=>v===[1,2,3,4,5,6,7,8,9,10,11,0][i])){
    clearInterval(timer);alert("YOU WIN!");
    historyBody.innerHTML+=`<tr><td>${gameCount++}</td><td>${steps}</td><td>${timerText.textContent}</td></tr>`;
    startBtn.textContent="Chơi lại";playing=false;
  }
};

startBtn.addEventListener("click",()=>{
  playing=!playing;
  if(playing){startBtn.textContent="Kết thúc";steps=0;shuffle();render();startTimer();}
  else{startBtn.textContent="Bắt đầu";clearInterval(timer);nums=[1,2,3,4,5,6,7,8,9,10,11,0];render();timerText.textContent="00:00";}
});

document.addEventListener("keydown",e=>{
  if(!playing)return;
  const ei=nums.indexOf(0),map={a:-1,arrowleft:-1,d:1,arrowright:1,w:-4,arrowup:-4,s:4,arrowdown:4};
  const d=map[e.key.toLowerCase()];if(!d)return;
  const t=ei+d;
  if(t<0||t>11)return;
  if(d===1&&ei%4===3)return;if(d===-1&&ei%4===0)return;
  [nums[ei],nums[t]]=[nums[t],nums[ei]];steps++;render();checkWin();
});

render();
