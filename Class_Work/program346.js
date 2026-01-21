
function Factorial(no)
{
   let iFact = 1;
   
   while(no!=0)
   {
      iFact =  iFact*no;
      no--;
   }

   return iFact;
}

function main()
{
   let iValue1 = 20, iRet = 0;
   
   iRet=Factorial(iValue1);

   console.log(`Factorial of ${iValue1} is ${iRet}`);    // Important
}

main();  