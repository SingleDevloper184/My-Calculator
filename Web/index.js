
let btn = document.getElementById("btn");

let Firstnum = document.getElementById("FirstNumber").value;

let Secondnum = document.getElementById("SecondNumber").value;



let select = document.getElementById("select")

function  sum(num1,num2){
    return Number(num1) + Number(num2);
}

function  min(num1,num2){
    return Number(num1) - Number(num2);
}
function  mul(num1,num2){
    return Number(num1) * Number(num2);
}
function  div(num1,num2){
    return Number(num1) / Number(num2);
}

let Options = select.options[select.selectedIndex].text; //get value of options

    btn.addEventListener("click", function(){
        switch (Options) {
            case "+":
                document.getElementById("Result").innerHTML=sum(Firstnum,Secondnum);

                break;
            case "-":
                document.getElementById("Result").innerHTML=min(Firstnum,Secondnum);
                break;

            case "*":
                document.getElementById("Result").innerHTML=mul(Firstnum,Secondnum);
                break;
            case  "/":
                document.getElementById("Result").innerHTML=div(Firstnum,Secondnum);
                break;

        }
        console.log(Firstnum);
        console.log(select);
        console.log(Secondnum);
    });





