
const fi = []

function sorting(){

    let num = document.getElementById("v1").value ;
    fi.push(num);
    document.getElementById("res").innerHTML="main array" + fi;

    let accending = fi.sort(function(a,b){return a-b})
    document.getElementById("result1").innerHTML="ascending" + accending;

     let deccending= fi.sort(function(a,b){return b-a})
     document.getElementById("result2").innerHTML="deccending" + deccending;

}

