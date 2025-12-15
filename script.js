//level 2 variables
let questionNum = 0;
let questions = ["What is the best selling game of all time?", "What is the name of this Minecraft mob?", "How many players does Roblox get monthly?", "What was my favorite Roblox game?", "What is the highest-grossing media franchise of all time?", "Which of these is the best Pokemon to use against Charzard?"];
let pics = ["https://hhsnews.net/wp-content/uploads/2025/01/65e0b59b5a75b-1024x768-1.jpg", "https://i.ytimg.com/vi/V-3618opohg/sddefault.jpg", "https://play-lh.googleusercontent.com/CwP7pmHYs9_jdHh7lF5_ceKJpcJ-ZjPYjv_4nmH77QQ8B3b6-xw68Wuin2DNhN5P7_BE=w3840-h2160-rw", "https://bananatic-15199.kxcdn.com/photos/bananapedia/96aa37360ea0ed2449c6714f2567e8a7.jpg", "https://t4.ftcdn.net/jpg/00/14/72/59/360_F_14725960_FQmzno3JJ9GwGtmMn42ML1fEroduA1yF.jpg", "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhYkFIqkNDa9l6EvT4LDdnxMRdNkILayCTYnm0ZGcH-TqOQZRwsD8UBo3r7Cx-GIG0mrvTm2zjUx9rB-bALTwtCFxnGIkdBnZp1ryxhV2voujiTAByKFVTCXokyDeIcR3B4HfcygONAYRP1/s280/Pokemon+Emerald_102.bmp"];
let correctAnswers = ["Minecraft", "Sniffer", "200 mil", "Pokemon: Brick Bronze", "Pokemon", "Blastoise"];
let answers = [
    ["Minecraft", "Tetris", "GTA V", "Bluey: The Videogame"],
    ["Snorter", "Sniffster", "Sniffer", "that's not a real mob"],
    ["50 mil", "100 mil", "200 mil", "300 mil"],
    ["Arsenel", "Jail Break", "Meep City", "Pokemon: Brick Bronze"],
    ["Mario", "Pokemon", "Fortnite", "Hello Kitty"],
    ["Charzard", "Blastoise", "Venusaur", "No Pokemon; you can take him"]
];

//level 3 variables
let charHP = 100;
let blastHP = 150;

//start games
if (document.getElementById("addNum")){
    addGame();
}else if(document.getElementById("questionPic")){
    setQuestion(questions[questionNum], answers[questionNum], pics[questionNum]);
}else{
    charAttack();
}


//scuffed level 3 functions
function blastAttack(move){
    let message = [];
    let moves = document.getElementById("blastMoves");
    moves.style.display = "none";
    if(move == "surf"){
        charHP = 0;
        message.push("Blastoise used surf.");
        message.push("IT WAS SUPER EFFECTIVE!");
    }else if(move == "bite"){
        charHP = charHP - 50;
        message.push("Blastoise used bite.");
    }else if(move == "ice beam"){
        charHP = charHP - 25;
        message.push("Blastoise used ice beam.");
        message.push("It was not very effective...");
    }else{
        message.push("It had no effect!");
    }
    displayMessage(message, "blast", function() {
    hpCheckChar();
    charAttack();
});
}
function charAttack(){
    let message = [];
    let ranMove = Math.floor(Math.random() * 4);
    if(ranMove == 3){
        blastHP = blastHP - 25;
        message.push("Charzard used flamethrower.");
        message.push("It was not very effective...");
    }else if(ranMove == 2){
        blastHP = blastHP - 75;
        message.push("Charzard used air slash.");
    }else if(ranMove == 1){
        blastHP = blastHP - 50;
        message.push("Charzard used dragon claw.");
    }else{
        blastHP = blastHP - 25;
        message.push("Charzard used fire blast.");
        message.push("It was not very effective...");
    }
    displayMessage(message, "char", function() {
    hpCheckBlast();
});
}
function displayMessage(messages, poke, callback){
    let messageP = document.getElementById("moveText");
    let counter = 0
    let interval = setInterval(function(){
        if(counter >= messages.length){
            messageP.innerHTML = "";
            let moves = document.getElementById("blastMoves");
            if(poke == "char"){
                moves.style.display = "flex";
            }
            clearInterval(interval);
            if (callback) callback();
        }else{
            messageP.innerHTML = messages[counter];
            counter++;
        }
    }, 3000);
}
function hpCheckBlast() {
    let blastHpBar = document.getElementById("blastHP")
    if(50 <= blastHP && blastHP < 100){
        blastHpBar.style.width = "150px";
        blastHpBar.style.backgroundColor = "yellow";
    }else if(0 < blastHP && blastHP < 50){
        blastHpBar.style.width = "50px";
        blastHpBar.style.backgroundColor = "red"
    }else if(blastHP <= 0){
        window.location.href = "fail.html";
    }
}
function hpCheckChar(){
    let charHpBar = document.getElementById("charHP");
    if(25 < charHP && charHP< 75){
        charHpBar.style.width = "150px";
        charHpBar.style.backgroundColor = "yellow";
    }else if(0 < charHP && charHP<= 25){
        charHpBar.style.width = "50px";
        charHpBar.style.backgroundColor = "red"
    }else if(charHP <= 0){
        window.location.href = "win.html";
    }
}

//level 2 functions
function setQuestion(question, answers, pic){
    let questionText = document.getElementById("questionText");
    questionText.innerHTML = question;
    let picSrc = document.getElementById("questionPic");
    picSrc.src = pic;
    let btns = document.getElementsByTagName("button");
    for(i=0; i<btns.length; i++){
        btns[i].innerHTML = answers[i];
    }
}
function checkAnswer(element){
    if(correctAnswers[questionNum] == element.innerHTML){
        questionNum++;
        if(questionNum <= 5){
            setQuestion(questions[questionNum], answers[questionNum], pics[questionNum]);
        }else{
            window.location.href = "level3.html";
        }
    }else{
        questionNum = 0;
        window.location.href = "fail.html";
    }
}

//level 1 functions
function addGame(){
    let ranNum = Math.floor(Math.random() * 10);
    let displayNum = document.getElementById("addNum");
    let total = 0;
    let counter = 0;
    let interval = setInterval(function(){
        displayNum.innerHTML = ranNum;
        if(counter <= 8){
            total = total + ranNum;
        }
        while(ranNum == displayNum.innerHTML){
            ranNum = Math.floor(Math.random() * 10);
        }
        counter++;
        if (counter >= 10){
            let answer = prompt("What number did you get?");
            if(answer == total){
                let btn = document.getElementById("level1Btn");
                btn.innerHTML = "Go to Level 2";
                btn.style.display = "block";
            }else{
                window.location.href = "fail.html";
            }
            clearInterval(interval);
        }
    }, 3000);
}

//chatgpt helped with a lot of bug fixing, told me how to change the window, told me to use callback(third parameter in display message), and reminded me what the syntax was to a lot of stuff.