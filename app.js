const display =document.getElementById("dis");

function displayNum(input){
  display.value+=input;
}

function Clear(){
  display.value = "" ;
}

function Calculate(){
  try{
display.value=eval(display.value);
  }
  catch(error){
display.value="Error";
  }

}