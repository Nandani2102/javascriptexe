const array = [];

function sumaverage(){

    let num = document.getElementById("v1").value ;

    array.push(num)

    let sum = 0;

    for(let i=0; i<array.length; i++ ){
        sum += parseInt(array[i]);
    }
     document.getElementById("res1").innerHTML="sum" + JSON.stringify(sum);

     let average = sum/array.length

      document.getElementById("res2").innerHTML="average" + JSON.stringify(average);



}
