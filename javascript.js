const nums = document.querySelector(".nums");

//create row1
let row1 = document.createElement("div");
row1.classList.add("row");
const operator1 = document.createElement("button");
const operator2 = document.createElement("button");
operator1.classList.add("operator");
operator2.classList.add("operator");
operator1.textContent = "(";
operator2.textContent = ")";
const ans = document.createElement("button");
ans.classList.add("ac");
ans.textContent = "ANS";
const ac = document.createElement("button");
ac.textContent = "AC";
ac.classList.add("ac");
row1.appendChild(operator1);
row1.appendChild(operator2);
row1.appendChild(ans);
row1.appendChild(ac);
nums.appendChild(row1);


// create row2-4
for (let i = 0; i<3 ;i++){
    const row = document.createElement("div");
    row.classList.add("row");
    for (let j = 1; j<4 ;j++){
        let sub = 9-3*(i+1)+j;
        const number = document.createElement("button");    
        number.classList.add("number");
        number.textContent = (sub.toString());
        row.appendChild(number);
    }
    const operator = document.createElement("button");
    operator.classList.add("operator");
    if (i==0){operator.textContent = "÷"};
    if (i==1){operator.textContent = "×"};
    if (i==2){operator.textContent = "-"};
    row.appendChild(operator);
    nums.appendChild(row);
}

// row 5
const row = document.createElement("div");
const number = document.createElement("button");    
number.classList.add("number");
number.textContent = ("0");
row.append(number);

const dot = document.createElement("button");
dot.classList.add("dot");
dot.textContent = (".")
row.append(dot);

const equal = document.createElement("button");
equal.classList.add("equal");
equal.textContent = ("=")
row.append(equal);

const operator = document.createElement("button");
operator.classList.add("operator");
operator.textContent = ("+")
row.append(operator);
nums.appendChild(row);




// declare
const buttons1 = document.querySelectorAll(".number");
const buttons2 = document.querySelectorAll(".operator")

// previous and current at the begining
const previous = document.querySelector(".previous");
previous.textContent = "Ans = 0";
const current = document.querySelector(".current");
current.textContent = "0";

// function showcase 
function showcase(sub){
    // if (first){
    //     current.textContent = sub;   // eliminate first 0
    //     first = false;
    // }
    // else{current.textContent = current.textContent + sub;}  
    current.textContent = current.textContent + sub;
}

buttons1.forEach(button => {
    button.addEventListener('click', () => showcase(button.textContent));
});
buttons2.forEach(button => {
    button.addEventListener('click', () => showcase(' ' + button.textContent + ' '));
});


let elements = [];
let change = "0";
let first = true; // need AC reset
let hasOper = false; // need AC reset

// eliminate leading zeros
function eliminateZero() {
    if (change.length >= 2 && change[0] == "0"){           // eliminate 0
        current.textContent = current.textContent.slice(0,current.textContent.length-2) + current.textContent[current.textContent.length-1];
        change = change.slice(0,change.length-2) + change[change.length-1];
    }
}

// eliminate consecutive operations



// main run
equal.addEventListener('click', () => calculate(elements));
buttons1.forEach(button => {
    button.addEventListener('click', () => {
        change = change + button.textContent;
        eliminateZero();
    });
});
buttons2.forEach(button => {
    button.addEventListener('click', () => {
        elements.push(change);
        change = "";
        elements.push(button.textContent);
    });
});


//calculate
function calculate(elements){
    elements.push(change);
    let cond1 = elements.length;
    let result = 0;
    for (let i=0; i<cond1;i++){
        if (elements[i] =="×" || elements[i] =="÷"){
            elements[i] = '' + basicOperate(elements[i-1],elements[i+1],elements[i]) + '';
            elements.splice(i-1,1);
            elements.splice(i,1);
            i = i-1;
            cond1 = cond1 - 2;
        }
    }
    let cond2 = elements.length;
    for (let i=0; i<cond2;i++){
       if (elements[i] =="+" || elements[i] =="-"){
            elements[i] = '' + basicOperate(elements[i-1],elements[i+1],elements[i]) + '';
            elements.splice(i-1,1);
            elements.splice(i,1);
            i = i-1;
            cond2 = cond2 - 2;
       }
    }
    current.textContent =  elements[0];
    change = elements[0];
    elements.splice(0,1);
    console.log(elements);
}



// funcatino basicOperate
function basicOperate(num1,num2,operator){
    a = parseFloat(num1);
    b = parseFloat(num2);

    if (operator == "+"){return a+b;}
    else if (operator == "-"){return a-b;}
    else if (operator =="×"){return a*b;}
    else if (operator == "÷"){return a/b;}
}


// ac
ac.addEventListener('click', () => {
    current.textContent = 0;
    elements = [];
    change = "0";
    first = true;
})

// ans

//rules