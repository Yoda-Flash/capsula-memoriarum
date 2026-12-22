const handles = document.querySelectorAll('.handle');
const drawers = document.querySelectorAll('.drawer');

handles.forEach((handle) => {
    handle.addEventListener('click', () => {
        const parentDrawer = handle.closest('.drawer');
        const isAlreadyOpen = parentDrawer.classList.contains('is-open');

        // Close all drawers first so only one slides out at a time
        drawers.forEach((drawer) => drawer.classList.remove('is-open'));

        // If the clicked drawer wasn't open, pull it out
        if (!isAlreadyOpen) {
            parentDrawer.classList.add('is-open');
        }
    });
});

const polaroidStack = document.querySelector('.polaroid-stack');

if (polaroidStack) {
    polaroidStack.addEventListener('click', (event) => {
        event.stopPropagation(); // Prevents interfering with drawer clicks
        const topCard = polaroidStack.querySelector('.polaroid:first-child');
        if (!topCard || topCard.classList.contains('flipping')) return;

        // 1. Trigger the 3D flip-and-toss animation
        topCard.classList.add('flipping');

        // 2. Once flipped out of view, move it to the bottom of the DOM stack
        setTimeout(() => {
            polaroidStack.appendChild(topCard);
            topCard.classList.remove('flipping');
        }, 420);
    });
}
