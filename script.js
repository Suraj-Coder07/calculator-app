const input = document.getElementById('input');
const buttons = document.querySelectorAll('button');

let isResultShown = false;

buttons.forEach((btn) => {

   btn.addEventListener('click', () => {

    let value = btn.innerText;
    let lastChar = input.value.slice(-1);

    if(value === "C"){
        input.value = "";
        isResultShown = false;
        return;
    }

    if(value === "x"){
        input.value = input.value.slice(0, -1);
        return;
    }

    if(value === "="){
        if(input.value === "") return;

        try{
            input.value = eval(input.value);
            isResultShown = true;
        }catch{
            input.value = "Error"
        }   
        return;     
    }
    if(isResultShown){
        input.value = "";
        isResultShown = false;
    }

    const operators = ["+", "-", "*", "/", "%"];

    if(operators.includes(value) && operators.includes(lastChar)){
        return;
    }

    if(input.value === "" && operators.includes(value)){
        return;
    }

    if(value === "."){
        let parts = input.value.split(/[\+\-\*\/%]/);
        let lastNumber = parts[parts.length - 1];
        if(lastNumber.includes(".")) return;
    }

        input.value += value;
    
   });
})
