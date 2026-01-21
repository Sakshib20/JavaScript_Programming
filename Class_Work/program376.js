class Arithemetic
{
    constructor(A, B)           
    {
        this.No1 = A;
        this.No2 = B;
        
    }
    
    Addition() 
    {
        return this.No1+this.No2;
    }

    Substraction()
    {
        return this.No1-this.No2;
    }

    Multiplication()
    {
        return this.No1*this.No2;
    }

    Division()
    {
        return this.No1/this.No2;
    }
}

function main()
{
    let obj = new Arithemetic(11,10);
    let iRet = 0;

    iRet = obj.Addition();
    console.log("Addition is : ", iRet);

    iRet = obj.Substraction();
    console.log("Substraction is : ", iRet);
    
}

main();

