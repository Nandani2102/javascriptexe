
function primenumber(){
    let num = parseInt(document.getElementById("d1").value);
    let flag = true
    for(let i=2; i<num; i++){
        if(num % i == 0){
            flag = false
        }
    }
    if(flag == true){
        document.getElementById("res").innerHTML = "prime number"
        console.log("prime number");
        
    }else{
        document.getElementById("res").innerHTML = " Not prime number"
        console.log(" Not prime number");
        
    }
}