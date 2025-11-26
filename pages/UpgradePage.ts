import { Page,expect,Locator } from "playwright/test";
import { BasePage } from "./BasePage";
import loginData from "../test-data/LogindataHRM.json"

export class UpgradePage extends BasePage{
    private readonly fullNameFieldLocator:Locator;
    private readonly phoneNumberFieldLocator:Locator;
    private readonly emailFieldLocator:Locator;
    private readonly companyNameFieldLocator:Locator;
    private readonly countryFieldLocator:Locator;
    private readonly submitBtnLocator:Locator;

    constructor(page:Page){
        super(page);
        this.fullNameFieldLocator = page.getByPlaceholder('Your Full Name*');
        this.phoneNumberFieldLocator = page.getByPlaceholder('Phone Number*');
        this.emailFieldLocator = page.getByPlaceholder('Email*');
        this.companyNameFieldLocator = page.getByPlaceholder('Company Name*');
        this.countryFieldLocator = page.locator('#Form_getForm_Country');
        this.submitBtnLocator = page.locator('#Form_getForm_action_submitForm');
    }

    async upgradePageAction(){
        await this.fillActions(this.fullNameFieldLocator,loginData.Name);
        await this.fillActions(this.phoneNumberFieldLocator,loginData.PhoneNumber);
        await this.fillActions(this.emailFieldLocator,loginData.email);
        await this.fillActions(this.companyNameFieldLocator,loginData.Company);
        await this.dropDownActions(this.countryFieldLocator,loginData.Country);
        await this.clickActions(this.submitBtnLocator);
    }
}