
const numer = [];

function sorted(){
let num = document.getElementById("v1").value;
numer.push(num)
document.getElementById("res").innerHTML="mainarray" +  JSON.stringify(numer);

 let accending = numer.sort(function(a,b){return a-b})
 document.getElementById("result1").innerHTML="ascending" + JSON.stringify(accending);

 let deccending= numer.sort(function(a,b){return b-a})
 document.getElementById("result2").innerHTML="deccending" + JSON.stringify(deccending);
}