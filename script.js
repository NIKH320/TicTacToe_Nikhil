let reset = document.createElement("button");
reset.innerText="Reset";

let ganmediv= document.querySelector("#game");

ganmediv.after(reset);

reset.style.fontSize= "3vmin";
reset.style.borderRadius="1rem";

let btns = document.querySelectorAll(".btn");
let newgameBtn = document.querySelector("#newbtn");
let announcer = document.querySelector(".announcer");
let msg = document.querySelector("#msg");

let playero=false;
let count=0;

//newgameBtn.style.borderRadius="1"

let winPattern = [
    [0,1,2],  [3,4,5], [6,7,8],
     [0,3,6],  [1,4,7],  [2,5,8],
      [0,4,8],  [2,4,6]
];



let resetGame=()=>{
    playero=false;
    count=0;
    enabled();
    announcer.classList.add("hide");
}

btns.forEach((val)=>{
    val.addEventListener("click",()=>{
        if(playero==false)
    {
        val.innerText="O";
        playero=true;
    }
    else{
         val.innerText="X";
        playero=false;
    }

    val.disabled=true;
    let winner= checkWinner();
    count++;


    if(count==9 && !winner)
    {
        draw();
    }
    
        
    });
});

let draw=()=>{
    msg.innerText="Draw";

    msg.style.fontSize="20px"
     announcer.classList.remove("hide");
     disabled();
};

let disabled =()=>{
    for (let btn of btns) {
        btn.disabled=true;
    }
};

let enabled=()=>{
    for (let btn of btns) {
        btn.disabled=false;
        btn.innerText="";
    }
    

};


let showWinner = (str)=>{
    msg.innerText=`Congratulations Winner is : ${str}`;
    announcer.classList.remove("hide");
    
    disabled();
};


let checkWinner=()=>
{
    for (let val of winPattern) {
        let posval1= btns[val[0]].innerText;
        let posval2= btns[val[1]].innerText;
        let posval3= btns[val[2]].innerText;

        if(posval1!="" && posval2!="" && posval3!="")
        {
            if(posval1==posval2 && posval2==posval3)
            {
                showWinner(posval1);
                return true;
            }
        }

    }
};



newgameBtn.addEventListener("click",resetGame);
reset.addEventListener("click",resetGame);












