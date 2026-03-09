function checkAnswer(option){

let result=document.getElementById("result");

if(option==="B"){

result.innerHTML="Correct! Battery swapping eliminates waiting time.";

result.style.color="green";

}

else{

result.innerHTML="Incorrect. Try again.";

result.style.color="red";

}

}