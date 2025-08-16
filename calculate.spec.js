import { test } from "@playwright/test";

test("test", async ({ page }) => {
    //code here
    await page.goto('https://testsheepnz.github.io/BasicCalculator.html');
    await page.selectOption('#selectBuild', '5');
    await page.fill('#number1Field', '2');
    await page.fill('#number2Field', '2');
    await page.selectOption('#selectOperationDropdown', '0');
    await page.click('#calculateButton');
    const number = await page.inputValue('#numberAnswerField'); // Get the current value of the username input field
    console.log(number);
    if (number==3){
        console.log('Calculated Correctly');
    }
    else{
        console.log('Wrong Calculation');
    }
    await page.waitForTimeout(5000);
});