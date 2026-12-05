import {Insect, type position} from "./insects.js"; 

const heading: HTMLHeadingElement | null = document.querySelector("h1");
let hue = 0;

let lastTime = performance.now();


let mousePos: position = { x: 0, y: 0 };
let mouseClk: boolean = false;
const insect1 = new Insect("insect1");

function render(): void{
   
    insect1.render();
    if (heading) {
        hue = (hue + 2) % 360;
        heading.style.color = `hsl(${hue}, 100%, 50%)`;
    }
}

function gameLoop(currentTime: number): void {
    const deltaTime = (currentTime - lastTime) / 1000;
    lastTime = currentTime;
    const dt = Math.min(deltaTime, 0.1);
    if( mouseClk ) {
        insect1.updateNewPos(mousePos);
    }
    insect1.move(dt);

    render();
   
    requestAnimationFrame(gameLoop);
}

function main(): void {

    document.addEventListener('mousemove', (event: MouseEvent) => {
        mousePos = {x: event.clientX, y: event.clientY}
    });
    document.addEventListener('mousedown', () => mouseClk = true);
    document.addEventListener('mouseup',() => mouseClk = false);
    requestAnimationFrame(gameLoop);
}

main();