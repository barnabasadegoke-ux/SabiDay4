let count = 0;

// Get HTML elements
const display = document.getElementById("count");
const counter = document.querySelector(".counter")

const addBtn = document.getElementById("add");
const subtractBtn = document.getElementById("subtract");
const resetBtn = document.getElementById("reset");
// Add button
addBtn.addEventListener("click", () => {
    count++;
    display.textContent = count;
    color()
});
// Subtract button
subtractBtn.addEventListener("click", () => {
    count--;
    display.textContent = count;
    color()

});
// Reset button
resetBtn.addEventListener("click", () => {
    count = 0;
    display.textContent = count;
    color()
});
function color() {
 if(display.textContent > 0){
    counter.style.borderColor = "green";
    
}else if(display.textContent < 0){
    counter.style.borderColor = "red";
}else{
    counter.style.borderColor = "blue";

}
}

































































































// const btn = document.getElementsByTagName("button");
// console.log(btn[0])
// const body = document.getElementsByTagName("body")
// const btn = document.querySelector("#btn");
// const btn = document.querySelector(".btn")
// const btn = document.getElementsByClassName("btn")
// btn[0].addEventListener("click", ()=>{
//     alert('sharrappp')
// })
// console.log(btn[0].className)
// btn.setAttribute('id', 'quizTitle');
// console.log(btn.getAttribute('id'));

// let newPara = document.createElement('p');
// let text = document.createTextNode('You have five questions to answer')
// newPara.appendChild(text);
// let itemTwo= document.getElementById('itemTwo');
// let items = document.getElementById('items');
// items.insertBefore(newPara, itemTwo);

// console.log(btn)
// const btn = document.getElementById("btn");
// btn.addEventListener("mouseover", ()=>{
    // btn.style.display = "none"
     
// })
// function alertBox(){
// let timing = console.log('It\'s quiz time');
// let timer = setTimeout(timing, 1000);
// return timer
// }
// alertBox()
// console.log(window.screen.width)
// const myForm = document.getElementById("firstForm")
// const formBtn = document.querySelector(".formBtn")
// formBtn.addEventListener("click", (e) => {
//     e.preventDefault();

//     console.log("Form submitted!");
// });