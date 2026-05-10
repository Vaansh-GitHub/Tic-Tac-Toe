
export function addElement(board)
{
    return findBestMove(board);
}
export function checkWin(board)
{
    for(let i=0;i<3;i++)
    {
        if(board[i*3]===board[i*3+1] && board[i*3+1]===board[i*3+2] && board[i*3]!=='#')
            return board[i*3];
        if(board[i]===board[i+3] && board[i+3]===board[i+6] && board[i]!=='#')
            return board[i];
    }

    if(board[0]===board[4] && board[4]===board[8] && board[0]!=='#'
        || board[2]===board[4] && board[4]===board[6] && board[2]!=='#')
        return board[4];
    
    return null;
}
function findBestMove(board)
{
    if(checkWin(board)==='X' || checkWin(board)==='O')
        return -1;

    let score=1000;
    let pos;
    for(let i=0;i<3;i++)
    {
        for(let j=0;j<3;j++)
            if(board[i*3+j]==='#')
            {
                board[i*3+j]='O';
                let temp_score=minimax(board,true,0);
                if(temp_score<score)
                {
                    score=temp_score;
                    pos=i*3+j;
                }
                board[i*3+j]='#';
            }
    }
    return pos;
}

function minimax(board, isMax, depth)
{
    if(checkWin(board)==='X')
    {
        return depth + 10;
    }
    if(checkWin(board)==='O')
    {
        return 10-depth;
    }
    if(board.every((element)=>element!=='#'))
    {
        return depth;
    }

    if(isMax)
    {
        let bestScore = -Infinity;
        for(let i=0;i<3;i++)
        {
            for(let j=0;j<3;j++)
            {
                if(board[i*3+j]==='#')
                {
                    board[i*3+j]='X';
                    bestScore = Math.max(bestScore,minimax(board, false, depth+1));
                    board[i*3+j]='#';
                }

            }
        }
        return bestScore;
    }

    let bestScore = Infinity;
    for(let i=0;i<3;i++)
    {
        for(let j=0;j<3;j++)
        {
            if(board[i*3+j]==='#')
            {
                board[i*3+j]='O';
                bestScore = Math.min(bestScore,minimax(board, true, depth+1));
                board[i*3+j]='#';
            }

        }
    }
    return bestScore;
}