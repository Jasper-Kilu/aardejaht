console.log('Mäng algas!');

const playerName = 'Alien';

console.log(playerName);

let playerX = 2;
let playerY = 0;

console.log(playerName + ' on asukohal x=' + playerX + ', y=' + playerY);

const map = [
    "###########",
    "#.##......#",
    "#.#T.#....#",
    "#.####....#",
    "#..#...#..#",
    "#....###T.#",
    "###########",
];

const board = document.getElementById("board");
board.style.gridTemplateColumns = 'repeat(' + map[0].length + ', 48px)';

for (let y = 0; y < map.length; y++) {
    console.log(map[y]);

    for (let x = 0; x < map[y].length; x++) {
        const tile = map[y][x];
        const cell = document.createElement("div");
        cell.className = "cell";
        board.appendChild(cell);
    }
}




