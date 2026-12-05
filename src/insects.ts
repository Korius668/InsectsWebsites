export interface position{
    x: number;
    y: number;
}

function sumPos(p1: position, p2: position): position {
    return {x: p1.x + p2.x, y: p1.y + p2.y};
}

function multiPos(p: position, n: number): position {
    return {x: p.x * n, y: p.y * n};
}


export class Insect{
    private name: string;
    private pos: position;
    private targetPos: position;
    private orientation: number;
    private speed: number = 100;
    elements: Map<string, HTMLElement>;

    public constructor(name: string, pos?: position) {
        this.name = name;
        if(!pos) {
            this.pos = { x: 0, y: 0 };
        }
        else {
            this.pos = pos;
        }
        this.targetPos = this.pos;
        this.orientation = 0;
        this.elements = new Map<string, HTMLElement>();

        let names = [".body", ".head" ];
        for(let el of names) {
            const element: HTMLElement | null = document.getElementById(this.name+el);
            if(element) this.elements.set(el, element);
        }
    }

    public updatePos(pos: position): void {
        this.pos = pos;
    }

    public getPos(): position{
        return this.pos;
    }

    public updateNewPos(pos: position): void{
        this.targetPos = pos;
    }

    public move(dt: number): void{
        if (this.targetPos == this.pos) return;
        const dx = this.targetPos.x - this.pos.x;
        const dy = this.targetPos.y - this.pos.y;
        const distance = Math.hypot(dx, dy);
        this.orientation = Math.atan2(dy, dx) * (180 / Math.PI) + 90;
        const step = this.speed * dt;

        if (distance <= step || distance < 0.5) {
            this.pos = this.targetPos;
            return;
        }

        this.pos.x += (dx / distance) * step;
        this.pos.y += (dy / distance) * step;
    }

    public render(): void {
        let body = this.elements.get(".body")
        if( body ) {
            body.style.position = "fixed";
            body.style.top = `${this.pos.y}px`;
            body.style.left = `${this.pos.x}px`;
        }
        else {
            console.log("cannot render body");
            
        }
        let head = this.elements.get(".head")
        if (head) {
            head.style.transform = `rotate(${this.orientation}deg)`;
        }
        else {
            console.log("cannot render head");
        }
    }
}