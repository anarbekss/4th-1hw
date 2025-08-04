// CHECKER GMAIL


let gmail_input = document.querySelector('#gmail_input');
let gmail_button = document.querySelector('#gmail_button');
let checker = document.querySelector('.checker');

let reGExp = /^[a-zA-Z]\w{3,}@gmail\.com$/;

gmail_button.onclick = () => {
    if (reGExp.test(gmail_input.value)) {
        checker.innerHTML = 'OK'
        checker.style.color = 'blue'
    } else {
        checker.innerHTML = 'Error'
        checker.style.color = 'red'
    }
}

//-----------------------------------------------------------------------

// MOVE BLOCK 

let child_block = document.querySelector('.child_block');

let pixels = 0;

 let Move = () => {
    pixels++
    pixels < 449 ? child_block.style.left = `${pixels}px` : ''
    requestAnimationFrame(Move)
 }
 Move()

