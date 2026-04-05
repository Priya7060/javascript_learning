let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");

const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-score");

const genCompChoice = () => {
  const options = ["rock", "paper", "scissors"];
  const randIdx = Math.floor(Math.random() * 3);
  return options[randIdx];
};

const drawGame = () => {
  msg.innerText = "Game was Draw. Play again.";
  msg.style.backgroundColor = "#081b31";
};

const showWinner = (userWin, userChoice, compChoice) => {
  if (userWin) {
    userScore++;
    userScorePara.innerText = userScore;
    msg.innerText = `You win! Your ${userChoice} beats ${compChoice}`;
    msg.style.backgroundColor = "green";
  } else {
    compScore++;
    compScorePara.innerText = compScore;
    msg.innerText = `You lost. ${compChoice} beats your ${userChoice}`;
    msg.style.backgroundColor = "red";
  }
};

const playGame = (userChoice) => {
  //Generate computer choice
  const compChoice = genCompChoice();

  if (userChoice === compChoice) {
    //Draw Game
    drawGame();
  } else {
    let userWin = true;
    if (userChoice === "rock") {
      //scissors, paper
      userWin = compChoice === "paper" ? false : true;
    } else if (userChoice === "paper") {
      //rock, scissors
      userWin = compChoice === "scissors" ? false : true;
    } else {
      //rock, paper
      userWin = compChoice === "rock" ? false : true;
    }
    showWinner(userWin, userChoice, compChoice);
  }
};

choices.forEach((choice) => {
  choice.addEventListener("click", () => {
    const userChoice = choice.getAttribute("id");
    playGame(userChoice);
  });
});
































/*console.log('hello!!');

let rectangle= {
    lenght:1,
    breadth:3,

    draw: function(){
            console.log('drawing rectangle');
    }
};

console.log(rectangle);


//factory function
function createRect(len,bre){
  return rectangle={
   length:len,
    breadth:bre,

    draw(){
            console.log('drawing rectangle');
     }
  };
}

let object1 = createRect(4,5);
let object2 = createRect(6,9);
let object3 = createRect(7,4);


//constructor function
function Rectangle() {
        this.length=3;
       this.breadth=7;
       this.draw = function(){
        console.log('drawing');
       }
};

let rectobject = new Rectangle();

rectobject.color='pink';
console.log(rectobject);

delete rectobject.color;
console.log(rectobject);

 let people =["harry","rohan", "sohan" , "aditya" ] ;
 console.log(people);

for(let name of people){
        console.log(name);
}



  let obj={
        name: "raj aditya",
        year: "2nd",
        course:"btech",
        specilization:"AI",
}

for(let key in obj){
        console.log(obj[key]);
}

myString="this is my applepie";

for(let char in myString){
        console.log(myString[char]);
}

let arr=["meerut", "gaya","dubai", "newYork","thailand"];

arr.forEach((val,idx,arr)=>{
   console.log(val.toUpperCase(),idx,arr);
});

let arr1=["2","7","12","5"];
arr1.forEach((val)=>{
//console.log(val**2);
console.log(val*val);
});

let arr2=[1,2,3,4,5,6,7,8,9,10];
 let arrEven= arr2.filter((val)=>{
return val > 6;
 });
 console.log(arrEven);

 let sum= arr2.reduce((res,val)=>{
return res + val ;
 });
 console.log(sum);

 let check= arr2.reduce((res,val)=>{
        return res>val?res:val ;
         });
         console.log(check);

         
        
         let n=prompt("enter the number");
         let Arr=[];
         for(let i=1;i<=n;i++){
           Arr[i-1]=i;
         }

         console.log(Arr);

         */

        //  let modeBtn=document.querySelector("#mode");
        //  let currenntMode="light";

        //  modeBtn.addEventListener("click",()=>{
        //    if (currenntMode==="light"){
        //         currenntMode="dark";
        //         document.querySelector("body").style.backgroundColor="black";
        // }
        // else{
        //         currenntMode="light";
        //         document.querySelector("body").style.backgroundColor="white";
        // }

        // console.log(currenntMode);
        //  });

