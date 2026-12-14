int = 0;

function print(msg) {console.log(`${msg}`);}

const title = document.getElementById("title");
const text = document.getElementById("text");
const num = document.getElementById("number");
const add = document.getElementById("btn");
const reset = document.getElementById("reset");

text.textContent = "This Is a Title!";
num.textContent = int;
add.textContent = "Click Me!";
reset.textContent = "Reset";

add.addEventListener("click", (event) => {
    print("Button Pressed!");
    int += 1;
    num.textContent = int;
});
reset.addEventListener("click", (event) => {
    print("Counter Reset!");
    int = 1;
    num.textContent = int;
});