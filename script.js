const cells=document.querySelectorAll(".cell");
const statusText=document.getElementById("status");
const restartBtn=document.getElementById("restart");

let board=["","","","","","","","",""];
let currentPlayer="X";
let gameRunning=true;

const winPatterns=[

[0,1,2],
[3,4,5],
[6,7,8],
[0,3,6],
[1,4,7],
[2,5,8],
[0,4,8],
[2,4,6]

];

cells.forEach(cell=>{

cell.addEventListener("click",cellClicked);

});

restartBtn.addEventListener("click",restartGame);

function cellClicked(){

const index=this.dataset.index;

if(board[index]!==""||!gameRunning)
return;

board[index]=currentPlayer;

this.innerHTML=currentPlayer;

checkWinner();

}

function checkWinner(){

let roundWon=false;

for(let pattern of winPatterns){

const a=pattern[0];
const b=pattern[1];
const c=pattern[2];

if(board[a]==""||board[b]==""||board[c]=="")
continue;

if(board[a]==board[b]&&board[b]==board[c]){

roundWon=true;

cells[a].classList.add("win");
cells[b].classList.add("win");
cells[c].classList.add("win");

break;

}

}

if(roundWon){

statusText.innerHTML=`🎉 Player ${currentPlayer} Wins!`;

gameRunning=false;

return;

}

if(!board.includes("")){

statusText.innerHTML="🤝 Match Draw";

gameRunning=false;

return;

}

currentPlayer=currentPlayer==="X"?"O":"X";

statusText.innerHTML=`Player ${currentPlayer}'s Turn`;

}

function restartGame(){

board=["","","","","","","","",""];

currentPlayer="X";

gameRunning=true;

statusText.innerHTML="Player X's Turn";

cells.forEach(cell=>{

cell.innerHTML="";

cell.classList.remove("win");

});

}