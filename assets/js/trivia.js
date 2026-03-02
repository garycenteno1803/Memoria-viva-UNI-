const correctSound = new Audio("https://assets.mixkit.co/sfx/preview/mixkit-achievement-bell-600.mp3");
const wrongSound = new Audio("https://assets.mixkit.co/sfx/preview/mixkit-player-losing-or-failing-2042.mp3");
const winSound = new Audio("https://assets.mixkit.co/sfx/preview/mixkit-winning-chimes-2015.mp3");

const quizData = [
{
question:"¿Quién fue Carlos Fonseca Amador?",
answers:["Un poeta nicaragüense","Un líder revolucionario nicaragüense","Un presidente de Nicaragua","Un empresario famoso"],
correct:1,
explanation:"Fue un líder revolucionario y fundador del FSLN."
},
{
question:"Carlos Fonseca fundó:",
answers:["La UNAN","El Ejército Nacional","El FSLN","Un partido liberal"],
correct:2,
explanation:"Fundó el Frente Sandinista de Liberación Nacional en 1961."
},
{
question:"Se inspiró principalmente en:",
answers:["Simón Bolívar","Augusto C. Sandino","Rubén Darío","José Martí"],
correct:1,
explanation:"Rescató el pensamiento antiimperialista de Sandino."
},
{
question:"Uno de sus objetivos era:",
answers:["Promover turismo","Derrocar la dictadura somocista","Expandir comercio","Fundar universidad privada"],
correct:1,
explanation:"Buscaba terminar con la dictadura de Somoza."
},
{
question:"Defendía:",
answers:["La monarquía","La soberanía y justicia social","Colonialismo","Poder extranjero"],
correct:1,
explanation:"Promovía soberanía nacional y justicia social."
},
{
question:"Participó en:",
answers:["Movimiento deportivo","Movimiento estudiantil y revolucionario","Movimiento artístico","Empresarial"],
correct:1,
explanation:"Desde joven fue parte del movimiento estudiantil."
},
{
question:"Promovía:",
answers:["Individualismo extremo","Memoria histórica","Neutralidad","Competencia empresarial"],
correct:1,
explanation:"Creía que un pueblo sin memoria pierde su identidad."
},
{
question:"Es recordado como:",
answers:["Símbolo de lucha","Científico","Cantante","Diplomático"],
correct:0,
explanation:"Es símbolo de lucha por soberanía."
}
];

let current=0;
let score=0;
let life=100;
let timeLeft=15;
let timer;

const questionEl=document.querySelector(".question");
const answersEl=document.querySelector(".answers");
const explanationEl=document.querySelector(".explanation");
const nextBtn=document.querySelector(".next-btn");
const scoreEl=document.getElementById("score");
const lifeEl=document.getElementById("life");
const timeEl=document.getElementById("time");

function startTimer(){
    timeLeft=15;
    timeEl.textContent=timeLeft;
    timer=setInterval(()=>{
        timeLeft--;
        timeEl.textContent=timeLeft;
        if(timeLeft<=0){
            clearInterval(timer);
            loseLife();
        }
    },1000);
}

function loadQuestion(){
    const q=quizData[current];
    questionEl.textContent=q.question;
    explanationEl.textContent="";
    nextBtn.style.display="none";
    answersEl.innerHTML="";
    q.answers.forEach((a,i)=>{
        const btn=document.createElement("button");
        btn.textContent=a;
        btn.onclick=()=>selectAnswer(btn,i);
        answersEl.appendChild(btn);
    });
    startTimer();
}

function selectAnswer(btn,i){
    clearInterval(timer);
    const correct=quizData[current].correct;
    const buttons=document.querySelectorAll(".answers button");
    buttons.forEach(b=>b.disabled=true);

    if(i===correct){
        btn.classList.add("correct");
        score+=10;
        scoreEl.textContent=score;
        correctSound.play();
    }else{
        btn.classList.add("wrong");
        buttons[correct].classList.add("correct");
        wrongSound.play();
        loseLife();
    }

    explanationEl.textContent=quizData[current].explanation;
    nextBtn.style.display="block";
}

function loseLife(){
    life-=15;
    lifeEl.style.width=life+"%";
    if(life<=0){
        gameOver();
    }
}

function gameOver(){
    document.querySelector(".game-container").innerHTML=`
    <h1>💀 GAME OVER</h1>
    <p style="text-align:center;margin-top:15px;">Puntaje final: ${score}</p>
    <br>
    <button onclick="location.reload()">Reintentar</button>
    `;
}

nextBtn.onclick=()=>{
    current++;
    if(current<quizData.length){
        loadQuestion();
    }else{
        winSound.play();
        document.querySelector(".game-container").innerHTML=`
        <h1>🏆 ¡VICTORIA!</h1>
        <p style="text-align:center;margin-top:15px;">Puntaje final: ${score}</p>
        <br>
        <button onclick="location.reload()">Jugar otra vez</button>
        `;
    }
};

loadQuestion();
