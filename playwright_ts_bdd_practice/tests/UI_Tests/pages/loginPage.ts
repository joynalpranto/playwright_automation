import{Locator, Page}from"@playwright/test";
import { BasePage } from "./basePage";


export class LoginPage extends BasePage {
    readonly signInButton:Locator;
    readonly mobileNumberField:Locator;
    readonly continueButton:Locator;
    readonly otpField:Locator;
    readonly submitOtpButton:Locator;
    readonly profileIcon:Locator;
    readonly signOutText:Locator;

    constructor(page:Page){
        super(page);
        this.signInButton=page.getByRole('button',{name:'Sign In'});
        this.mobileNumberField=page.getByRole('textbox', { name: 'Enter your mobile number' });
        this.continueButton=page.getByRole('button', { name: 'Continue' });
        this.otpField=page.getByRole('textbox', { name: 'One-Time Password' });
        this.submitOtpButton=page.getByRole('button',{name:'submit otp'});
        this.profileIcon=page.getByRole('button', { name: 'My Account' });
        this.signOutText=page.getByText('Sign out from TOFFEE');
    }

    async goto(){
        await this.page.goto('https://stage.toffeelive.com/en/');
    } 
    
    async login(mobileNumber:string, otp:string){
        await this.signInButton.click();
        // await this.mobileNumberField.fill(mobileNumber);
        await this.mobileNumberField.fill(process.env.MSISDN || mobileNumber);
        await this.continueButton.click();
        await this.otpField.fill(otp);
        await this.submitOtpButton.click();
    }

}