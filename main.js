const keys = document.querySelectorAll('.key');
const display_input = document.querySelector('.display .input');
const display_output = document.querySelector('.display .output');

let input = "";

for (let key of keys){
    const value = key.dataset.key;

    key.addEventListener('click', () => {
        if(value == "clear"){
            input="";
            display_input.innerHTML = "";
            display_output.innerHTML = "";
        } else if (value == "backspace"){
            input = input.slice(0, -1);
            display_input.innerHTML = input;
        } else if (value == "="){
            try {
                const cleaned = cleanInput(input);
                const result = eval(cleaned);

                display_output.innerHTML = cleanOutput(result.toString());
            } catch (e) {
                display_output.innerHTML = "Error";
            }
        } else if (value == "brackets"){
            if(input.indexOf("(") == -1 || input.indexOf("(") != -1 && input.indexOf(")") != -1 && input.lastIndexOf("(") < input.lastIndexOf(")") ){
                input += "(";
            } else if (input.indexOf("(") != -1 && input.indexOf(")") == -1 || input.indexOf("(") != -1 && input.indexOf(")") != -1 && input.lastIndexOf("(") > input.lastIndexOf(")") ){
                input += ")";
            }

            display_input.innerHTML = input;
        } else {
            input += value;
            display_input.innerHTML = input;
        } 
    })
}

function cleanInput(input){
    // Normalize symbols first
    let str = input.replace(/÷/g, "/").replace(/×/g, "*").replace(/%/g, "/100");
    let out = "";
    const isNumChar = (c) => /[0-9.]/.test(c);

    for (let i = 0; i < str.length; i++){
        const curr = str[i];
        const prev = out.length ? out[out.length - 1] : "";

        if (curr === '('){
            if (prev !== "" && (isNumChar(prev) || prev === ')')){
                out += '*';
            }
        }

        if (isNumChar(curr)){
            if (prev === ')'){
                out += '*';
            }
        }

        out += curr;
    }

    return out;
}

function cleanOutput(output){
    if (output.length > 3){
        let output_array = output.toString().split("");
        let output_array_length = output_array.length;
        let counter = 0;
        for (let i = output_array_length - 1; i >= 0; i--){
            counter++;
            if (output_array[i] == "."){
                break;
            }
            if (counter == 4 && output_array[i] != "-"){
                output_array.splice(i, 0, ",");
                counter = 1;
            }
        }

        return output_array.join("");
    }
    return output;
}

function validateInput(value){
    let last_input = input.slice(-1);

    const operators = ["+", "-", "*", "/"];

    if (operators.includes(value)){
        if (input == "" || operators.includes(last_input)){
            return false;
        }
    }
    return true;
}