let gameSeq = [];
let userSeq = [];

let btns = ['yellow','red','green','blue'];

let started = false;
let level = 0;

let h6 = document.querySelector('h6');

document.addEventListener('keypress',function() {
    if (started==false) {
        started  = true;

        levelup();
    }
})

function btnflash(btn){
    btn.classList.add("flash");
    setTimeout(() => {
        btn.classList.remove("flash");
    }, 50);
}

function levelup() {
    userSeq = [];
    level++;
    h6.innerText = `Level ${level}`;

    // after random btn chosen
    let rdmix = Math.floor(Math.random()*3);
    let rdmclr = btns[rdmix];
    let rdmbtn = document.querySelector(`.${rdmclr}`);
    gameSeq.push(rdmclr)
    btnflash(rdmbtn);
}

function checkans(idx){
 
    if(userSeq[idx] == gameSeq[idx]){
        if (userSeq.length == gameSeq.length) {
            setTimeout(levelup(),3000);
        }
    }
    else{
        h6.innerText = `Game Over! Your score is ${level-1} - Press any key to start`;
        userSeq = [];
        gameSeq = [];
        level = 0;
        started = false;
    } 
}

function btnpress() {
    let btn = this;
    btnflash(btn);
    let clr = btn.getAttribute('id');
    userSeq.push(clr);
    checkans(userSeq.length-1);
}

let allbtns = document.querySelectorAll('.btn');
for(bn of allbtns){
    bn.addEventListener('click',btnpress);
}