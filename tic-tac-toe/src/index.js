export function addElement(target,ch,board)
{
    const div=document.getElementsByClassName(target.className)[0];

    console.log(target);
    if(div.innerHTML==='')
    {
        div.innerHTML=ch;
    }
    findBestMove(board);
}
function findBestMove()
{
    
}

function minimax()
{

}