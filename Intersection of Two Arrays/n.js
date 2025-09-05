
const a = ["1","2","3","4","5","6"]
const b = ["1","6","7","8","9","5"]

function intersection(){

    let intersection = a.filter((x) => b.includes(x))
    document.getElementById("res").innerHTML="mainarray" +  JSON.stringify(intersection);
}