let userScore=0;
let compScore=0;
const choices=document.querySelectorAll(".choice");
const msg=document.querySelector("#msg");
const userchoicepara=document.querySelector("#user-score");
const compchoicepara=document.querySelector("#comp-score");
const gencompchoice=()=>{
const options=["rock","paper","scissors"];
const ranIdx=Math.floor(Math.random()*3);
return options[ranIdx];
};

const drawgame=()=>{
    
    
     msg.innerText="Game was draw.Play Again";
     msg.style.backgroundColor="#081b31";
}
const showwinner=(userwin,userchoice,compchoice)=>{
   if(userwin) {
    userScore++;
    userchoicepara.innerText=userScore;
    
    
    msg.innerText=`You win! Your ${userchoice} beats ${compchoice}`;
    msg.style.backgroundColor="green";
}

   else{
    compScore++;
    compchoicepara.innerText=compScore;
    
    
     msg.innerText=`you lost! ${compchoice} beats your ${userScore}`;
     msg.style.backgroundColor="red";
}
   }

const playgame=(userchoice)=>{
console.log("user choice =",userchoice);
const compchoice=gencompchoice();
console.log("comp choice =",compchoice);
if(userchoice===compchoice){
drawgame();
}
else{
    let userwin=true;
    if(userchoice==="rock"){
       userwin= compchoice==="paper"?false: true;
    }
    else if(userchoice==="paper"){
       userwin= compchoice==="scissors"?false:true;
    }
    else{
        userwin= compchoice==="rock"?false:true;

    }
    showwinner(userwin,userchoice,compchoice);
}
};


choices.forEach((choice)=>{
    console.log(choice);
    choice.addEventListener("click",()=>{
        const userchoice=choice.getAttribute("id");

playgame(userchoice);
    });
});