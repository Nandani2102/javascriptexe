const eb = [ ]

function sort(){
    let num = document.getElementById("v1").value ;
    eb.push(num);
    document.getElementById("res").innerHTML="main array" + JSON.stringify( eb);

     let even = eb.filter ((x) => x % 2== 0)
     document.getElementById("result1").innerHTML  ="even" + JSON.stringify( even);

     let odd = eb.filter ((x) => x % 2 !== 0 )
     document.getElementById("result2").innerHTML  ="odd" + JSON.stringify( odd);


}