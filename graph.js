// [
//     [0,0],[0,1],[0,2],[0,3],[0,4],[0,5],[0,6],[0,7],
//     [1,0],[1,1],[1,2],[1,3],[1,4],[1,5],[1,6],[1,7],
//     [2,0],[2,1],[2,2],[2,3],[2,4],[2,5],[2,6],[2,7],
//     [3,0],[3,1],[3,2],[3,3],[3,4],[3,5],[3,6],[3,7],
//     [4,0],[4,1],[4,2],[4,3],[4,4],[4,5],[4,6],[4,7],
//     [5,0],[5,1],[5,2],[5,3],[5,4],[5,5],[5,6],[5,7],
//     [6,0],[6,1],[6,2],[6,3],[6,4],[6,5],[6,6],[6,7],
//     [7,0],[7,1],[7,2],[7,3],[7,4],[7,5],[7,6],[7,7],
// ]

/*Your task is to build a function knightMoves that shows the shortest possible way 
to get from one square to another by outputting all squares the knight will stop on along the way.*/
function knightMoves(a, b) {
    if(a[0] < 0 || a[0] > 7 || a[1] < 0 || a[1] > 7 || b[0] < 0 || b[0] > 7 || b[1] < 0 || b[1] > 7) {
        throw new Error("Positions must be within the bounds of an 8x8 chessboard")
    }
    let queue = [a]
    let visited = new Map()
    visited.set(a.toString(), null)
    
    while(queue.length > 0) {
        let currentPos = queue.shift()
        if(currentPos[0] === b[0] && currentPos[1] === b[1]) {
            console.log("Reached destination")
            break
        }
        let possibleMoves = getPossibleMoves(currentPos).filter(move => !visited.has(move.toString()))
        for(let move of possibleMoves) {
            visited.set(move.toString(), currentPos)
            queue.push(move)
        }
        
    }
    let path = []
    let current = b
    while(current !== null) {
        path.push(current)
        current = visited.get(current.toString())
    }
    return path.reverse()
}

function getPossibleMoves(pos) {
    let x = pos[0]
    let y = pos[1]
    return [
        [x+2, y+1],
        [x+2, y-1],
        [x-2, y+1],
        [x-2, y-1],
        [x+1, y+2],
        [x+1, y-2],
        [x-1, y+2],
        [x-1, y-2],
    ].filter(move => move[0] >= 0 && move[0] <= 7 && move[1] >= 0 && move[1] <= 7)
}

let testPath = knightMoves([0,0],[7,7])
console.log("Path taken: ", testPath)
