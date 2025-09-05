
function celsiustofahrenheit(){
    let celsius = document.getElementById("celsius").value 
    let f = (celsius*9/5)+32;
    document.getElementById("fahrenheit").value = f
}
function fahrenheittocelsius(){
    let fahrenheit = document.getElementById("fahrenheit").value 
    let c = (fahrenheit-32)*5/9;
    document.getElementById("celsius").value = c
}