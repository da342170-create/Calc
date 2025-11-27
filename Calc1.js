function calculate() {
    const number1=parseFloat(document.getElementById('number1').value);
    const number2=parseFloat(document.getElementById('number2').value);
    const operator=document.getElementById('operator').value;
    let result=0;
    if(operator==='+'){
        result=number1+number2;
    }
    else if(operator==='/'){
        result=number1/number2;
    }
    else if(operator==='%'){
        result=number1%number2;
    }
    else if(operator==='*'){
        result=number1*number2;
    } 
    else if(operator==='-'){
        result=number1-number2;
    }  
    document.getElementById('result').textContent = `Result: ${result}`;
}
