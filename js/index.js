                                    // Assignment 1

//Quetion 1: 

var x = Number(window.prompt('Enter number'));
document.getElementById('test1').innerHTML = x;

//Quetion 2: 

var userNumber = Number(window.prompt('Enter number'));
if (userNumber % 3 == 0 && userNumber % 4 == 0) {
    console.log('yes');
}
else {
    console.log('no');
}

//Quetion 3:

var x = Number(window.prompt('Enter First Number'));
var y = Number(window.prompt('Enter Second Number'));
if (x > y) {
    console.log(x);
}
else {
    console.log(y);
}


//Quetion 4:

var x = Number(window.prompt('Enter number'));
if (x > 0) {
    console.log('positive');
}
else {
    console.log('negative');
}

//Quetion 5:

var num1 = Number(window.prompt('Enter First Number'));
var num2 = Number(window.prompt('Enter Second Number'));
var num3 = Number(window.prompt('Enter third Number'));
if(num1> num2 && num1 > num3  ) {
    console.log( 'Max Element =' , num1);
}
else if (num2 > num1 && num2> num3 ){
 console.log( 'Max Element = ' , num2);
}
else {
 console.log('Max Element = ' , num3 );
}

if(num1 < num2 && num1 < num3) {
    console.log('Min Element = ' , num1);

}
else if (num2 < num1 && num2 < num3 ){
 console.log( 'Min Element = ' , num2);

}
else {
 console.log('Min Element = ' , num3 );

}

//Quetion 6:    

var num = Number(window.prompt('Enter The Number'));
if (num % 2==0) {
    console.log('Oven')
} else {
    console.log('Odd')
}

//Quetion 7:

var x = window.prompt('Enter The character');
if( x=='a' || x=='e' || x=='i' || x=='o' || x=='u'){
      console.log('vowel')
}
else{
      console.log('consonant')
}
 //Quetion 8:

 var num = Number(window.prompt('Enter The Number'));
 for(var i=1 ;i<= num ;i++){
    console.log( i);
 }

 //Quetion 9:

 var num = Number(window.prompt('Enter The Number'));
 for(var i=num ;i<=num* 12 ;i=i+num){
       console.log( i);
 }

//Quetion 10:

var num = Number(window.prompt('Enter The Number'));
for (var i = 2; i <= num ; i = i + 2) {
    console.log(i);
}

//Quetion 11:

var num1 = Number(window.prompt('Enter The First Number'));
var num2 = Number(window.prompt('Enter The Second Number'));
console.log(num1 ** num2);

//Quetion 12:

var num1 = Number(window.prompt('Enter The 1st Number'));
var num2 = Number(window.prompt('Enter The 2nd Number'));
var num3 = Number(window.prompt('Enter The 3rd Number'));
var num4 = Number(window.prompt('Enter The 4th Number'));
var num5 = Number(window.prompt('Enter The 5th Number'));
var x = num1+num2+num3+num4+num5
console.log(x);
console.log(x/5);
console.log((x/5));

//Quetion 13:

var num = Number(window.prompt('Enter The Month Number'));
if(num==1 || num==3 || num==5 || num==7 || num==8 || num==10 || num==12) {
    console.log('Days In Month : 31' )
}
else if (num==4 || num==6 || num==9 || num==11 ){
console.log('Days In Month : 30' )
}
else {
    console.log('Days In Month : 28' )
}

//Quetion 14:

var sub1 = Number(window.prompt('Enter The 1st Number'));
var sub2 = Number(window.prompt('Enter The 2nd Number'));
var sub3 = Number(window.prompt('Enter The 3rd Number'));
var sub4 = Number(window.prompt('Enter The 4th Number'));
var sub5 = Number(window.prompt('Enter The 5th Number'));
var x = (sub1 + sub2 + sub3 + sub4 + sub5) / 5;
console.log(x)
if (x >= 90) {
    console.log('Grad A')
}
else if (x >= 80 ) {
    console.log('Grad B')
}
else if (x >= 70 ) {
    console.log('Grad C')
}
else if (x >= 60 ) {
    console.log('Grad D')
}
else if (x >= 50 ) {
    console.log('Grad E')
}
else  {
    console.log('Grad F')
}

//Quetion 15:

var num = Number(window.prompt('Enter The Month Number'));
switch (num == 1 || num == 3 || num == 5 || num == 7 || num == 8 || num == 10 || num == 12) {
    case true:
        console.log('Days In Month : 31');
        break;
    case false:
        switch (num == 4 || num == 6 || num == 9 || num == 11) {
            case true:
                console.log('Days In Month : 30');
                break;
            case false:
                console.log('Days In Month : 28');
                break;
        }
        break;
}

//Quetion 16:

var x = window.prompt('Enter The character');
switch( x=='a' || x=='e' || x=='i' || x=='o' || x=='u'){
    case true :
        console.log('vowel');
        break;
        case false :
            console.log('consonant');
            break; 
}

//Quetion 17:

var num1 = Number(window.prompt('Enter The First Number'));
var num2 = Number(window.prompt('Enter The Second Number'));
switch(num1>num2){
    case true :
         console.log('Max Mumber :', num1);
         break;
         case false :
             console.log('Max Mumber :', num2);
             break;
}

//Quetion 18:

var num = Number(window.prompt('Enter  Number'));
switch (num % 2 == 0) {
    case true:
        console.log('even');
        break;
    case false:
        console.log('odd');
        break;
}

//Quetion 19:

var num = Number(window.prompt('Enter  Number'));
switch (num > 0){
    case true :
        console.log('positive');
        break;
        case false :
            console.log('negative');
            break;

}

//Quetion 20:

var num1 = Number(window.prompt('Enter  Number'));
var num2 = Number(window.prompt('Enter  Number'));
var opr = window.prompt('Enter operator + , - , * , / ')
switch (opr == '+') {
    case true:
        console.log(num1 + num2);
        break;
    case false:
        switch (opr == '-') {
            case true:
                console.log(num1 - num2);
                break;
            case false:
                switch (opr == '*') {
                    case true:
                        console.log(num1 * num2);
                        break;
                    case false:
                        console.log(num1 / num2);
                        break;
                }
                break;
        }
        break;
}




