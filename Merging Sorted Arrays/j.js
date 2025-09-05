
const a = [5,7,4,3,10,20]
const b = [15,25,14,33,22]

function marge(){
    
    let marge = a.concat(b)
    document.getElementById("res1").innerHTML="marge" + JSON.stringify(marge);

    let accending = marge.sort(function(a,b){return a-b})
    document.getElementById("res").innerHTML="accending" + JSON.stringify(accending);
}

