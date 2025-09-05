
const array = [ "apple","bannana","cheery","apple","strawbery","orange","cheery"]

function nb(){
    

    let rem = [...new Set(array)]  
    document.getElementById("res").innerHTML="mainarray" +  JSON.stringify(rem);
}