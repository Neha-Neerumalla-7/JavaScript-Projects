let value=document.getElementById("counterValue");
function onDecrement(){
    let previousVal=value.textContent;
    let updatedCounterVal=parseInt(previousVal)-1;
    value.textContent=updatedCounterVal;
    if(value.textContent>0){
    document.getElementById("counterValue").style.color="green";
}
else if(value.textContent<0){
    document.getElementById("counterValue").style.color="red";
}
else{
    document.getElementById("counterValue").style.color="black";
}
}
function onReset(){
    value.textContent=0;
    document.getElementById("counterValue").style.color="black";
}
function onIncrement(){
    let previousVal=value.textContent;
    let updatedCounterVal=parseInt(previousVal)+1;
    value.textContent=updatedCounterVal;

if(value.textContent>0){
    document.getElementById("counterValue").style.color="green";
}
else if(value.textContent<0){
    document.getElementById("counterValue").style.color="red";
}
else{
    document.getElementById("counterValue").style.color="black";
}
}