
function Minimum(Brr)
{
    let temp = Brr[0];
    let iCnt = 0;

    for(iCnt=0;iCnt<Brr.length;iCnt++)
    {
        if(Brr[iCnt]<temp)
            {
                temp=Brr[iCnt];
            }
    }

    return temp;
}

function main()
{
    const Arr= [10,20,30,40,50];

    let iRet = 0;

    iRet=Minimum(Arr);

    console.log("Maimum is : ",iRet);

    
}

main();