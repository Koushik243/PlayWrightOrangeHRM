import {Page,test,expect,Locator} from "@playwright/test";
import *as data from "../test-data/LogindataHRM.json"

export class BasePage{
    protected readonly page:Page;

    constructor(page:Page){
        this.page = page;
    }

    async gotoURL(URL:string){
        await this.page.goto(URL);
    }

    async pageReload(){
        await this.page.reload();
    }

    async clickActions(locator:Locator){
        await expect(locator).toBeVisible();
        await expect(locator).toBeEnabled();
        await locator.scrollIntoViewIfNeeded();
        const isEnabled = await locator.isEnabled();
        if(isEnabled){
            await locator.click();
        }
        else{
            console.log("click button is not enabled");
        }
    }

    async fillActions(locator: Locator, text: string) {
        await locator.waitFor({ state: "visible", timeout: data.timeout });
        await locator.clear();
        await locator.scrollIntoViewIfNeeded();

        await expect(locator).toBeVisible();
        const enabled = await locator.isEnabled();
        if (enabled) {
            await locator.fill(text);
        }
        else {
            console.log("The particular field is not enabled");
        }
    }



    async dropDownActions(locator: Locator, value: any) {
        await locator.scrollIntoViewIfNeeded();
        await expect(locator).toBeVisible();
        await expect(locator).toBeEnabled();
        await locator.selectOption({ value });
    }

    async dropDownByLable(locator: Locator, label: string) {
        await locator.scrollIntoViewIfNeeded();
        await expect(locator).toBeVisible();
        await expect(locator).toBeEnabled();
        await locator.selectOption({ label: label });
    }

    async checkAction(locator: Locator) {
        await locator.waitFor({ state: "visible", timeout: data.timeout });
        await locator.scrollIntoViewIfNeeded();
        await expect(locator).toBeVisible();
        await expect(locator).toBeEnabled();
        if (!(await locator.isChecked())) {
            await locator.check();
        }
        /*else {
            await locator.uncheck();
        }*/
    }
    /*async UnCheckAction(locator: Locator) {
        await locator.scrollIntoViewIfNeeded();
        await expect(locator).toBeVisible();
        await expect(locator).toBeEnabled();
        if (await locator.isChecked()) {
            await locator.uncheck();
        }
    }*/

    /*async RadiobtnAction(locator:Locator) {

        await locator.scrollIntoViewIfNeeded();
        await expect(locator).toBeVisible();
        await expect(locator).toBeEnabled();
        await locator.check();
    }*/

    async radioBtnAction(text: string) {
        const isChecked = await this.page.getByText(`${text}`, { exact: true }).isEnabled();
        if ((isChecked)) {
            await this.page.getByText(`${text}`, { exact: true }).click();
        }
        else {
            console.log("The particular radio button is not enabled");
        }
    }

    async verifyText(locator: Locator, text: string) {
        await expect(locator).toHaveText(text);
    }

    async verifyTitle(title: string) {
        await expect(this.page).toHaveTitle(title);
    }

    async verifyURL(url: string) {
        await expect(this.page).toHaveURL(url);
    }

    async waitTimeout(time: number) {
        await this.page.waitForTimeout(time);
    }

    async waitForSelector(selector: string) {
        await this.page.waitForSelector(selector);
    }

    async alertActionsAccept() {
        this.page.once('dialog', async dialog => await dialog.accept());
    }

    async alertDismiss() {
        this.page.once('dialog', async dialog => await dialog.dismiss());
        
    }

    async takeScreenshot(filename: string) {
        await this.page.screenshot({ path: `${filename}.pgn` });
    }
}