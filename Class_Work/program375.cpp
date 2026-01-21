#include<iostream>
using namespace std;

/*
 constructor(A, B)           //Parameterised
    {
        this.No1 = A;
        this.No2 = B;
        console.log("Inside Constructor");
    }
*/


class Demo
{
    public : 
        int No1, No2;

        Demo(int A, int B)
        {
            cout<<"Inside Constructor";

            this->No1=A;
            this->No2=B;
        }

};

int main()
{
    return 0;
}