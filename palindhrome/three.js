
function palindhromnumber(){
    let name = document.getElementById("val").value ;
    let reverse = name.split("").reverse().join("")

    if(name == reverse){
        document.getElementById("res").innerHTML="It is a palindhrom";
    }
    else{
         document.getElementById("res").innerHTML="It is not a palindhrom";
    }
}