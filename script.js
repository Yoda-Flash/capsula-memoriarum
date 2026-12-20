// 1. grab the glass from the page
const glass = document.querySelector('.magnifying-glass');
const desk = document.querySelector('.desk');
const coffees = document.querySelectorAll('.object');
const stage = document.querySelector(".stage");

// 2. remember where the glass is (x and y)
let x = 0;
let y = 0;

// 3. when a key is pressed...
document.onkeydown = function (event) {
    // a. ignore keys that aren't arrows
    if (!event.key.includes('Arrow')) return;

    // b. update: change x and y
    switch (event.key) {
        case 'ArrowLeft':
            x -= 10;
            break;
        case 'ArrowRight':
            x += 10;
            break;
        case 'ArrowUp':
            y -= 10;
            break;
        case 'ArrowDown':
            y += 10;
            break;
    }

    // c. limit: don't let them leave the desk
    if (x < 0) x = 0;
    if (x > (desk.width)) x = desk.width;
    if (y < 0) y = 0;
    if (y > (desk.height)) y = desk.height;

    // d. move: put the glass at the new position
    glass.style.left = x - 10 + 'px';
    glass.style.top = y - 10 + 'px';

    stage.className = "stage";
    for (const coffee of coffees) {
        if (x === coffee.offsetLeft && y === coffee.offsetTop) {
            coffee.classList.add("big");
            stage.classList.add("open-" + coffee.id);
        } else {
            coffee.classList.remove("big");
        }
    }
};