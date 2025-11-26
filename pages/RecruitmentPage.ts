import { Page,Locator } from "playwright/test";
import { BasePage } from "./BasePage";


export class RecruitmentPage extends BasePage{
    private readonly candidateNamesLocator:Locator;
    private readonly candidateRowsLocator:Locator;
    private readonly nextBtnLocator:Locator;

    constructor(page:Page){
        super(page);
        //this.candidateNamesLocator = page.locator('div.oxd-table-body div.oxd-table-card div.oxd-table-cell.oxd-padding-cell');
        this.candidateRowsLocator = page.locator("div.oxd-table-body div.oxd-table-card");
        this.candidateNamesLocator = this.candidateRowsLocator.locator("div.oxd-table-cell.oxd-padding-cell:nth-child(3)");
        this.nextBtnLocator = page.locator('.oxd-pagination-page-item.oxd-pagination-page-item--previous-next');
    }

    async candidateSelection(){
        let pages = 1;
        while(true){
        await this.candidateNamesLocator.first().waitFor({state:'visible' , timeout:5000})
        const allNameLocartors = await this.candidateNamesLocator.all();
        for(const eachNameLocator of allNameLocartors){
            const allNames = await eachNameLocator.innerText();
            console.log(allNames);
        }
        const nextbtn = await this.nextBtnLocator.isEnabled();
        if(!nextbtn){
            console.log("No other pages there");
            break;
        }
        await this.clickActions(this.nextBtnLocator);
        pages++;
    }
    
    }
} 

