const fb = []

function sorting(){

    let num = document.getElementById("v1").value ;
    fb.push(num);
    document.getElementById("res").innerHTML="main array" + fb;

    let accending = fb.sort(function(a,b){return a-b})
    document.getElementById("result1").innerHTML="ascending" + accending;

    let small = accending[0]
    document.getElementById("result3").innerHTML="small" + small;

    let large = accending[accending.length-1]
    document.getElementById("result2").innerHTML="large" + large;
}