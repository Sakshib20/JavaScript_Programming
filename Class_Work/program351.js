
function CountDigit(no)
{
   let iCount=0, iDigit = 0;

   while(no!=0)
   {
      iDigit=no%10;
      iCount++;
      no = Math.floor(no/10);          
   }

   return iCount;
}

function main()
{
   let iValue = 721, iRet = 0;

   iRet = CountDigit(iValue);

   console.log(`${iValue} contains ${iRet} digits`);
}

main();  