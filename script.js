const noButton = document.getElementById('tombolno');
const yesButton = document.getElementById('tombolyes');

let isRunning = false;


function resetNoButtonPosition() {
    const rect = noButton.getBoundingClientRect();
    noButton.style.left = rect.left + "px";
    noButton.style.top = rect.top + "px";
}
resetNoButtonPosition();


function moveButton() {
    const screenWidth = window.innerWidth;
    const screenHeight = window.innerHeight;

    const buttonWidth = noButton.offsetWidth;
    const buttonHeight = noButton.offsetHeight;

    const margin = 40; 

    const maxX = screenWidth - buttonWidth - margin;
    const maxY = screenHeight - buttonHeight - margin;
    const minX = margin;
    const minY = margin;

    const newX = Math.random() * (maxX - minX) + minX;
    const newY = Math.random() * (maxY - minY) + minY;

    noButton.style.left = `${newX}px`;
    noButton.style.top = `${newY}px`;
}


function triggerMove(clientX, clientY) {
    if (isRunning) return;

    const safeDistance = 80;
    const rect = noButton.getBoundingClientRect();

    const left = rect.left - safeDistance;
    const right = rect.right + safeDistance;
    const top = rect.top - safeDistance;
    const bottom = rect.bottom + safeDistance;

    if (clientX > left && clientX < right &&
        clientY > top && clientY < bottom) {
        
        moveButton();

        isRunning = true;
        setTimeout(() => isRunning = false, 250);
    }
}


window.addEventListener("mousemove", (e) => {
    triggerMove(e.clientX, e.clientY);
});


window.addEventListener("touchmove", (e) => {
    const touch = e.touches[0];
    triggerMove(touch.clientX, touch.clientY);
});


yesButton.addEventListener("click", () => {
    document.querySelector('.container').innerHTML = `
        <h1>Yeyyy!!!</h1>
        <img src="https://media1.tenor.com/m/G2tnkBFGsZkAAAAC/peach-and-goma-goma-and-peach.gif">
    `;
});