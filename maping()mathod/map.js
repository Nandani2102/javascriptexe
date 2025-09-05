    const maping = []

    
    function sort(){
    let num = document.getElementById("v1").value ;
    maping.push(num);
    document.getElementById("res").innerHTML="main array" + JSON.stringify( maping);
   
    let doubled = maping.map((nextValue) => nextValue * 2);
     document.getElementById("result1").innerHTML  ="maping" + JSON.stringify(doubled);


    }