
let gameMode = "";
const btn = document.getElementById("gameStart");
let playerMark = 0;
let computerMark = 0;
btn.addEventListener("click", function () {
    playerMark = 0;
    computerMark = 0;
    const selected = document.querySelector('input[name="player"]:checked');
    if (!selected) {
        document.getElementById("modere").innerText = "Please select an option!";
        return;
    }
    gameMode = selected.value;
    if (selected.value === "one") {
        document.getElementById("plVspl").style.display = "none";

        document.getElementById("plVsCom").style.display = "flex";
        document.getElementById("plVsCom").style.flexDirection = "column";
        // document.getElementById("plVsCom").style.alignItems="center";

        document.getElementById("plVsCom").style.justifyContent = "space-evenly";

    }
    else if (selected.value === "two") {
        document.getElementById("plVspl").style.display = "flex";
        document.getElementById("plVspl").style.flexDirection = "column";

        document.getElementById("plVspl").style.justifyContent = "space-evenly";
        document.getElementById("plVspl").style.alignItems = "center";


        document.getElementById("plVsCom").style.display = "none";


    }
})

function showImage2(img) {
    document.getElementById('bigcomp').src = img;

    document.getElementById('bigcomp').style.display = 'block';

}
function showImage(img) {
    document.getElementById('big').src = img;

    document.getElementById('big').style.display = 'block';

}
function showImage1(img) {
    document.getElementById('big1').src = img;

    document.getElementById('big1').style.display = 'block';
}
playerMark = 0;
computerMark = 0;
document.getElementById("plaMark").innerText = 0;
document.getElementById("compMark").innerText = 0;
let value1;

//player 1
function rock() {
    value1 = "rock";
    runGame()
    document.getElementById("preview").style.display = "block";
    document.getElementById("previewcomp").style.display = "block";

}

function paper() {
    value1 = "paper";
    runGame()
    document.getElementById("preview").style.display = "block";
    document.getElementById("previewcomp").style.display = "block";



}
function sci() {
    value1 = "scissor";
    runGame()
    document.getElementById("preview").style.display = "block";
    document.getElementById("previewcomp").style.display = "block";


}
function liz() {
    value1 = "lizard";
    runGame()
    document.getElementById("preview").style.display = "block";
    document.getElementById("previewcomp").style.display = "block";

}
function spock() {
    value1 = "spock";
    runGame();
    document.getElementById("preview").style.display = "block";
    document.getElementById("previewcomp").style.display = "block";


}


//player2

let value2;


function rock1() { value2 = "rock"; runGame(); document.getElementById("preview1").style.display = "block"; }
function paper1() { value2 = "paper"; runGame(); document.getElementById("preview1").style.display = "block"; }
function sci1() { value2 = "scissor"; runGame(); document.getElementById("preview1").style.display = "block"; }
function liz1() { value2 = "lizard"; runGame(); document.getElementById("preview1").style.display = "block"; }
function spock1() { value2 = "spock"; runGame(); document.getElementById("preview1").style.display = "block"; }



function runGame() {
    document.getElementById("result1").innerText = "";


    if (gameMode === "one") {
        value2 = computer(); // computer plays
    }
    if (gameMode === "two" && !value2) return;


    if (!value1 || !value2) return; // wait for both players

    console.log(value1);
    console.log(value2);

    // return value1;
    if (value1 == value2) {
        document.getElementById("result").innerText = `match draw`;
        console.log("match draw");
        clearImagesAndResult()
    }
    else if (value1 == "rock" && value2 == "scissor" || value1 == "rock" && value2 == "lizard" || value1 == "scissor" && value2 == "lizard" || value1 == "scissor" && value2 == "paper" || value1 == "lizard" && value2 == "paper" || value1 == "lizard" && value2 == "spock" || value1 == "paper" && value2 == "rock" || value1 == "paper" && value2 == "spock" || value1 == "spock" && value2 == "rock" || value1 == "spock" && value2 == "scissor") {
        console.log("player win")
        playerMark++;
        document.getElementById("result").innerText = `player win`;
        document.getElementById("plaMark").innerText = playerMark;
        document.getElementById("compMark").innerText = computerMark;
        console.log("computerMark : ", computerMark, "playerMark : ", playerMark);
        clearImagesAndResult()


    }
    else {
        console.log("computer win");
        computerMark++;
        document.getElementById("result").innerText = `computer win`;
        document.getElementById("plaMark").innerText = playerMark;
        document.getElementById("compMark").innerText = computerMark;
        console.log("computerMark : ", computerMark, "playerMark : ", playerMark)
        // Clear images after 1 second (1000ms)
        clearImagesAndResult()
        console.log("computer result wi");
        document.getElementById("result").innerText = `opponent win`;


    }
    if (playerMark > 2 || computerMark > 2) {
        const winner = playerMark > 2 ? "player" : "opponent";
        document.getElementById("result").innerText = "";
        document.getElementById("result1").innerText = `🎉🥳 The winner is ${winner}🥳🎊`;
        clearImagesAndResult(false); // don't clear player's choice
        setTimeout(() => {
            playerMark = 0;
            computerMark = 0;
            document.getElementById("plaMark").innerText = playerMark;
            document.getElementById("compMark").innerText = computerMark;
            document.getElementById("preview").style.display = "none";
            document.getElementById("previewcomp").style.display = "none";

            document.getElementById("preview1").style.display = "none";
            document.getElementById("pre").style.display = "none";
            document.getElementById("result1").innerText = '';
        }, 2000);
    }


}


function computer() {

    let arr = ["rock", "paper", "scissor", "lizard", "spock"];
    document.getElementById("pre").style.display = "block";

    let image = document.getElementById("comp2");

    b = arr[Math.floor(Math.random() * arr.length)];

    if (b == "rock") {
        image.src = "./images/icon-rock.svg";
    }
    if (b == "paper") {
        image.src = "./images/icon-paper.svg";
    }
    if (b == "lizard") {
        image.src = "./images/icon-lizard.svg";
    } if (b == "scissor") {
        image.src = "./images/icon-scissors.svg";
    } if (b == "spock") {
        image.src = "./images/icon-spock.svg";
    }

    return b;
}
function clearImagesAndResult(clearPlayer = true) {


    setTimeout(() => {
        if (clearPlayer) document.getElementById("preview").style.display = "none";
        if (document.getElementById("preview1")) document.getElementById("preview1").style.display = "none";
        if (document.getElementById("previewcomp")) document.getElementById("previewcomp").style.display = "none";

        document.getElementById("pre").style.display = "none";

        document.getElementById("result").innerText = "";
        value1 = "";
        value2 = "";
    }, 2000);
}




///

