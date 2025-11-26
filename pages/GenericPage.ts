import { Page,Locator } from "playwright/test";
import { BasePage } from "./BasePage";

export class GenericPage extends BasePage{
    private readonly userName:Locator;
    private readonly password:Locator;
    private readonly loginBtn:Locator;
    private readonly forgetPassword:Locator;
    private readonly profileBtn:Locator;


    constructor(page:Page){
        super(page);
        this.userName = page.getByPlaceholder('Username');
        this.password = page.getByPlaceholder('Password');
        this.loginBtn = page.locator('.oxd-button');
        this.forgetPassword = page.getByText('Forgot your password? ');
        this.profileBtn = page.locator('.oxd-userdropdown');

    }
    async loginAction(userName:string,password:string){
        await this.fillActions(this.userName,userName);
        await this.fillActions(this.password,password);
        await this.clickActions(this.loginBtn);
    }

    async logoutAction(){
        await this.clickActions(this.profileBtn);
        await this.clickActions(this.profileBtn.getByText('Logout'))

    }
}