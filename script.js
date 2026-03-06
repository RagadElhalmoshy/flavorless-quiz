function checkAnswers() {
var finalScore=0;
var allInputs=document.getElementsByTagName('input');
for (var i=0; i<allInputs.length; i++){
if (allInputs[i].checked==true && allInputs[i].value=='c') {
finalScore=finalScore+1;}}
document.getElementById('out').value=finalScore;
document.getElementById('prog').value=finalScore;
var audio=document.getElementById('bg-music');
audio.load();
audio.play();
document.getElementById('modal').showModal();
console.log("Calculated score is:"+finalScore);
}