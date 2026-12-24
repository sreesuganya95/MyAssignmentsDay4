//1.Odd or Even

function isOddOrEven(number) {


if(number%2===0){
console.log();

("Even Number");

}else {
console.log("Odd Number");

}
    
}
isOddOrEven(3)
isOddOrEven(4)



//2.Number Type 

function typeOfNumber(number) {

    if (number>0) {

        console.log(number," is Positive Number");
        
        
    } else if (number===0) {

        console.log(number, " is zero", typeof number);

    } else 

        console.log(number, " is Negative Number");
    }
typeOfNumber(-1)
typeOfNumber(0)
typeOfNumber(5) 


//3.Conditional Statements 


function launchBrowser(browserName) {

    if (browserName === "chrome") {
        console.log("Chrome browser is launched");
    }
    else {
        console.log("Other browser is launched");
    }

}

function runTests(testType) {

    switch (testType) {

        case "smoke":
            console.log("Smoke testing is running");
            break;

        case "sanity":
            console.log("Sanity testing is running");
            break;

        case "regression":
            console.log("Regression testing is running");
            break;

        default:
            console.log("Smoke testing is running");
            break;
    }
}

launchBrowser("chrome");
launchBrowser("firefox");

runTests("smoke");
runTests("sanity");
runTests("regression");
runTests("abc");






