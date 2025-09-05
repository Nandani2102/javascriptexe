
function USDtoINR(){
    let USD = document.getElementById("USD").value
    let INR = USD/83.83
    document.getElementById("INR").value=INR
}
function INRtoUSD(){
    let INR = document.getElementById("INR").value
    let USD = INR * 83.83
    document.getElementById("USD").value = USD
}