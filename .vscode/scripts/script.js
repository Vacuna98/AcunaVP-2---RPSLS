//------ GAME STATE ------- //
let aMode = "cpu";
let apendingChoice = "";

let aP1Score = 0;
let aP2Score = 0;
let aTies = 0;

//--------- DOM -----------//
const aBtnModeCpu = document.getElementById("btnModeCpu");
const aBtnModePvp = document/getElementById("btnModePvp");

const aModeHint = document.getElementById("modeHint");
const aP1PickEl = document.getElementById("p1Pick");
const aP2PickEl = document.getElementById("p2Pick");
const aRoundResultEl =document.getElementById("roundResult");

const aP2Section = document.getElementById("p2Section");
const aP2Hint = document.getElementById("p2Hint");

const aP1ScoreEl = document.getElementById("p1Score");
const aP2ScoreEl = document.getElementById("p2Score");
const aTiesEl = document.getElementById("ties");

const aBtnPlayAgain = document.getElementById("btnPlayAgain");
const aBtnReset = document.getElementById("btnReset");

const aBtnP1Rock = document.getElementById("btnP1Rock");
const aBtnP1Paper = document.getElementById("btnP1Paper");
const aBtnP1Scissors = document.getElementById("btnP1Scissors");

const abtnP2Rock = document.getElementById("btnP2Rock");
const aBtnP2Paper = document.getElementById("btnP2Paper");
const aBtnP2Scissors = document.getElementById("btnP2Scissors");

function aClearRoundUI(){
    aP1PickEl.textContent = "-";
    aP2PickEl.textContent = "-";
    aRoundResultEl.textContent = "Make a pick to start!";
}



