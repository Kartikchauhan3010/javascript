const decrementbtn = document.getElementById('decrement');
const incrementbtn = document.getElementById('increment');
const resetbtn = document.getElementById('reset');
const counter = document.getElementById('counter');

let count = 0;

incrementbtn.onclick = function(){
    count++;
    counter.textContent = count;
}

decrementbtn.onclick = function(){
    count--;
    counter.textContent = count;
}

resetbtn.onclick = function(){
    count = 0;
    counter.textContent = count;
}