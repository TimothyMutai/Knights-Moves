function knightMoves(start, end) {
  const directions = [
    [2, 1], [2, -1],
    [-2, 1], [-2, -1],
    [1, 2], [1, -2],
    [-1, 2], [-1, -2]
  ];

  const queue = [];
  const visited = new Set();

  queue.push([start, [start]]);
  visited.add(start.toString());

  while (queue.length > 0) {
    const [current, path] = queue.shift();
    const [x, y] = current;

    if (x === end[0] && y === end[1]) {
      console.log(`You made it in ${path.length - 1} moves! Here's your path:`);
      path.forEach(square => console.log(square));
      return path;
    }

    for (let [dx, dy] of directions) {
      const newX = x + dx;
      const newY = y + dy;

      if (
        newX >= 0 && newX < 8 &&
        newY >= 0 && newY < 8
      ) {
        const next = [newX, newY];

        if (!visited.has(next.toString())) {
          visited.add(next.toString());
          queue.push([next, [...path, next]]);
        }
      }
    }
  }
}

export default knightMoves;