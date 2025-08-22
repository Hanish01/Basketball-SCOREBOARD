
let indiascore=document.getElementById("india-score");

let indscore=0;

function plus1()
{
    indscore++;
    indiascore.textContent=indscore;
}
function plus2()
{
    indscore+=2;
    indiascore.textContent=indscore;
}
function plus3()
{
    indscore+=3;
    indiascore.textContent=indscore;
}
function plus4()
{
    indscore+=4;
    indiascore.textContent=indscore;
}
function plus6()
{
    indscore+=6;
    indiascore.textContent=indscore;
}

let otherscore=document.getElementById("other-score");
let otherScore=0;

function plusone()
{
    otherScore++;
    otherscore.textContent=otherScore;
}
function plustwo()
{
    otherScore+=2;
    otherscore.textContent=otherScore;
}
function plusthree()
{
    otherScore+=3;
    otherscore.textContent=otherScore;
}
function plusfour()
{
    otherScore+=4;
    otherscore.textContent=otherScore;
}
function plussix()
{
    otherScore+=6;
    otherscore.textContent=otherScore;
}

function endGame()
{
    if(indscore>otherScore)
    {
        alert("INDIA WON!!!!!!!")
        indscore=0;
        otherScore=0;
        indiascore.textContent=indscore;
        otherscore.textContent=otherScore;
    }
    else if(indscore==otherScore)
    {
        alert("MATCH TIED!!!!!!!")
        indscore=0;
        otherScore=0;
        indiascore.textContent=indscore;
        otherscore.textContent=otherScore;
    }
    else
    {
        alert("OTHER TEAM WON!!!!!!!")
        indscore=0;
        otherScore=0;
        indiascore.textContent=indscore;
        otherscore.textContent=otherScore;
    }
}