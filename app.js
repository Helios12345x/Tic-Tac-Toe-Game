let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn");
let newgameBtn = document.querySelector(".New-btn"); 
let turn0 = true;
let mssg = document.querySelector("#mssg");
let mssgContainer = document.querySelector(".mssg-container");
let moveCount = 0;
let updatescoreboard = document.querySelector("#score");
let user1 = prompt("Enter Your Name X");
let user2 = prompt("Enter Your Name O");
let player1 = 0;
let player2 = 0;

const winPattern = [
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8]
];

boxes.forEach((box) => {
    box.addEventListener("click",() => {
        if(turn0) {
            box.innerText = "X";
           turn0 = false;
        } else {
            box.innerText = "O";
            turn0 = true;
        }
        box.disabled = true;
        moveCount++;
        checkWinner();
        Drawmatch();
    });
});

const checkWinner = () => {
    let Winner123 = false;
    for (let pattern of winPattern) {
        let pos1val = boxes[pattern[0]].innerText;
        let pos2val = boxes[pattern[1]].innerText;
        let pos3val = boxes[pattern[2]].innerText;

        if(pos1val !== "" && pos2val !== "" && pos3val !== "") {
            if (pos1val === pos2val && pos2val === pos3val) {
                Winner123= true;
                showWinner()
                showWinner(pos1val);
                disabledBtn();
            }
        }
    }
    if(!Winner123 && moveCount == 9){
            mssg.innerText = `Draw`;
            mssgContainer.classList.remove("hide");
    }
};

const disabledBtn = () => {
    for (let box of boxes) {
        box.disabled = true;
    }
};

const showWinner = (winner) => {
    if (winner === "X") {
        player1++;
        p1.innerText = player1
        mssg.innerText = `Congratulations! The Winner is ${user1}`;
    } else if (winner === "O") {
        player2++;
        p2.innerText = player2;
        mssg.innerText = `Congratulations! The Winner is ${user2}`;
    }
     scoreboard();
    mssgContainer.classList.remove("hide");
};

const  scoreboard = () =>{
    updatescoreboard.innerText = `${user1} : ${player1} | ${user2} : ${player2}`;
}

const resetGame = () => {
    moveCount = 0;
    turn0 = true;
    for (let box of boxes) {
        box.disabled = false;
        box.innerText = "";
    }
    mssgContainer.classList.add("hide");
};

newgameBtn.addEventListener("click", resetGame);
resetBtn.addEventListener("click", resetGame);
scoreboard();
