var finish = 7;
var start = 1;
var current = 1;

function playMove() {//loeb sisse mängija liigutuse
  var playerMove = document.getElementById("nameInput").value;
  if(playerMove == 1){
    current=current+1;
  }
  else{
    current=current+2;
  }
  console.log(current);
  document.getElementById("score").textContent=current;
  computerMove();
}

function computerMove(){
  if(finish-current==1){//kui peale mängija liigutust on 6
    current=current+1;
    console.log('pc wins ' + current);
    document.getElementById("score").textContent=current;
    current=start;
  }
  else if(finish-current==2){// kui peale mängija liigutust on 5
    current=current+2;
    console.log('pc wins ' + current);
    document.getElementById("score").textContent=current;
    current=start;
  }
  else if((finish-current)%2==0){//kui on paaris arv
    current=current+1;
  }
  else{//kui on paaritu arv
    current=current+2;
  }
  console.log(current);
  document.getElementById("score").textContent=current;
}



