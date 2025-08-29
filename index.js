// question no 1
let a=5;
let b=2;
console.log('sum = ' , a+b);

// question no 2
let c = 5, d = 3;
if(c > d  &&  c < d){
console.log(true)
}else{
    console.log(false)   
}

// question no 3
let e = 12, f = 20;
if (e%10 === 0 && f%10 === 10) {
    console.log(true)  
} else if(e%10 === 0 || f%10 === 10){
    console.log(true)
}
else{
    console.log(false)  
}

// question no 4
let n = 4567;
let res = n/1000;
console.log(Math. floor(res));

let n1 = 987456;
let firstdigit = Math. floor(n1/100000);
console.log(firstdigit);

// question no 5
let num =4567;
let lastdigit = Math. floor(num % 10)
console.log(lastdigit);

// question no 6
let num1=2, num2 =9;
console.log(num1 % num2);

// question no 7
let i = 2, j = 5;
console.log(i * j);

// question no 8
let mark1 = 50, mark2 = 20, mark3 = 100;
let total = mark1 + mark2 + mark3;
let avg = total / 3; 
console.log(total , avg);

