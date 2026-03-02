function clearOutput() {
    document.getElementById("output").innerHTML = "";
}

function getNumber() {
    return 10; 
}

function forLoop() {
    clearOutput();
    let n = getNumber();
    let result = `<strong>Enter Number: ${n}</strong>\n`;
    
    for(let i = 1; i <= n; i++) {
        result += `For Loop: ${i}\n`;
    }
    
    document.getElementById("output").innerHTML = result;
}

function whileLoop() {
    clearOutput();
    let n = getNumber();
    let result = `<strong>Enter Number: ${n}</strong>\n`;
    let i = 1;
    
    while(i <= n) {
        result += `While Loop: ${i}\n`;
        i++;
    }
    
    document.getElementById("output").innerHTML = result;
}

function doWhileLoop() {
    clearOutput();
    let n = getNumber();
    let result = `<strong>Enter Number: ${n}</strong>\n`;
    let i = 1;
    
    do {
        result += `Do While Loop: ${i}\n`;
        i++;
    } while(i <= n);
    
    document.getElementById("output").innerHTML = result;
}

function forOfLoop() {
    clearOutput();
    let n = getNumber();
    let arr = [];
    for(let i = 0; i < n; i++) {
        arr.push(`Item${i+1}`);
    }
    
    let result = `<strong>Enter Number: ${n} (created ${n} items)</strong>\n`;
    for(let item of arr) {
        result += `For...of: ${item}\n`;
    }
    
    document.getElementById("output").innerHTML = result;
}

function forInLoop() {
    clearOutput();
    let n = getNumber();
    let obj = {};
    for(let i = 0; i < n; i++) {
        obj[`key${i+1}`] = Math.floor(Math.random() * 90) + 10;
    }
    
    let result = `<strong>Enter Number: ${n} (created ${n} keys)</strong>\n`;
    for(let key in obj) {
        result += `For...in: ${key} = ${obj[key]}\n`;
    }
    
    document.getElementById("output").innerHTML = result;
}

function breakExample() {
    clearOutput();
    let n = getNumber();
    let result = `<strong>Enter Number: ${n}</strong>\n`;
    
    for(let i = 1; i <= n; i++) {
        if(i === 5) {
            result += `\nBREAK executed at ${i}\n`;
            break;
        }
        result += `${i} `;
    }
    
    document.getElementById("output").innerHTML = result;
}

function continueExample() {
    clearOutput();
    let n = getNumber();
    let result = `<strong>Enter Number: ${n}</strong>\n`;
    
    for(let i = 1; i <= n; i++) {
        if(i % 3 === 0) {
            result += `\nCONTINUE skipped ${i} (multiple of 3)\n`;
            continue;
        }
        result += `${i} `;
    }
    
    document.getElementById("output").innerHTML = result;
}

function nestedLoop() {
    clearOutput();
    let n = 5; 
    let result = `<strong>Enter Number: ${n} (table size)</strong>\n\n`;
    
    for(let i = 1; i <= n; i++) {
        for(let j = 1; j <= n; j++) {
            result += `${i}x${j}=${i*j} `;
        }
        result += '\n';
    }
    
    document.getElementById("output").innerHTML = result;
}

