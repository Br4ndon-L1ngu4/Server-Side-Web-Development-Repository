int = 0;

const title = document.getElementById("title");
const table = document.getElementById("table");
const head = document.getElementById("head");
const body = document.getElementById("body");
const head_text = document.getElementById("head-text");

const zero = document.getElementById("zero");
const one = document.getElementById("one");
const two = document.getElementById("two");
const three = document.getElementById("three");
const four = document.getElementById("four");
const five = document.getElementById("five");
const six = document.getElementById("six");
const seven = document.getElementById("seven");
const eight = document.getElementById("eight");
const nine = document.getElementById("nine");

title.textContent = "Calculator";
head_text.textContent = int;

zero.addEventListener("click", (event) => {
    head_text.append(0)
    int *= 10;
});
one.addEventListener("click", (event) => {
    if(int == 0) {
        int = 1;
        head_text.textContent = int;
    } else {
        head_text.append(1);
        int *= 10 + 1;
    }
});
two.addEventListener("click", (event) => {
    if(int == 0) {
        int = 2;
        head_text.textContent = int;
    } else {
        head_text.append(2);
        int *= 10 + 2;
    }
});
three.addEventListener("click", (event) => {
    if(int == 0) {
        int = 3;
        head_text.textContent = int;
    } else {
        head_text.append(3);
        int *= 10 + 3;
    }
});
four.addEventListener("click", (event) => {
    if(int == 0) {
        int = 4;
        head_text.textContent = int;
    } else {
        head_text.append(4);
        int *= 10 + 4;
    }
});
five.addEventListener("click", (event) => {
    if(int == 0) {
        int = 5;
        head_text.textContent = int;
    } else {
        head_text.append(5);
        int *= 10 + 5;
    }
});
six.addEventListener("click", (event) => {
    if(int == 0) {
        int = 6;
        head_text.textContent = int;
    } else {
        head_text.append(6);
        int *= 10 + 6;
    }
});
seven.addEventListener("click", (event) => {
    if(int == 0) {
        int = 7;
        head_text.textContent = int;
    } else {
        head_text.append(7);
        int *= 10 + 7;
    }
});
eight.addEventListener("click", (event) => {
    if(int == 0) {
        int = 8;
        head_text.textContent = int;
    } else {
        head_text.append(8);
        int *= 10 + 8;
    }
});
nine.addEventListener("click", (event) => {
    if(int == 0) {
        int = 9;
        head_text.textContent = int;
    } else {
        head_text.append(9);
        int *= 10 + 9;
    }
});