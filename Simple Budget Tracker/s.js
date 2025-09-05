function bt(){
    let name = document.getElementById("v1").value;
    let amount = document.getElementById("v2").value;

    let type ;
    if (amount < 0){
        type = "expense";
    }else{
        type ="income";
    }

    let Tr = JSON.parse(sessionStorage.getItem("items"))

    if(Tr == null){
        Tr = [];
    }

    Tr.push({

        name : name,
        amount : amount,
        type : type

    });


    sessionStorage.setItem("items",JSON.stringify(Tr))

    let sum = 0;
    let income = 0;
    let expense = 0;

    Tr.forEach(x => {
        let num = parseInt(x.amount)
        
        sum  += num
        if(x.type == "income"){
            income += num;
        }else{
            expense += num;
        }

        })

          document.getElementById("t").innerHTML = sum;
          document.getElementById("i").innerHTML = income;
          document.getElementById("e").innerHTML = expense;
    }

    
