let userscore=0;
let compscore=0;

let msg=document.querySelector("#msg");
let choises=document.querySelectorAll(".choice");

let userscorepara=document.querySelector("#user-score");
let compscorepara=document.querySelector("#comp-score");




//this is generate cocmputer choice
const gencompchoice=()=>{
    const Opt=["rock", "paper", "scissor"];
    const random=Math.floor(Math.random() * 3);
    return Opt[random];

}

const drawgame=()=>{
 msg.innerText="Game was draw, Play again";
 msg.style.backgroundColour="#081b31";
}

const showwinner=(userwin,userchoice,comptchoice)=>{
    if(userwin){
        userscore++;
        userscorepara.innerText=userscore;
        msg.innerText=`You Win..!!, your ${userchoice} beats ${comptchoice}`
        msg.style.backgroundColor="green"
    }else{
        compscore++;
        compscorepara.innerText=compscore;
        msg.innerText=`You lost..!!,computer choice ${comptchoice} beats your ${userchoice}`
        msg.style.backgroundColor="red";

    }
};

const playgame=(userchoice)=>{
 //print comp choice
 const comptchoice = gencompchoice();
 if(userchoice==comptchoice){
    drawgame();
 }else{
    let userwin=true;
    if(userchoice=="rock"){
        userwin=comptchoice=="paper"?false:true;
    }else if(userchoice=="paper"){
        userwin=comptchoice=="scissor"?false:true;
    }else{
        userwin=comptchoice=="rock"?false:true;
    }
    showwinner(userwin,userchoice,comptchoice);
 }
};
//this is a user choice.
choises.forEach((choice)=>{
    choice.addEventListener("click",()=>{
        let userchoice=choice.getAttribute("id")
       playgame(userchoice);
    })
})

