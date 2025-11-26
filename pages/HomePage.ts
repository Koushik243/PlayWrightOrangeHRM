import { Page, test, expect, Locator } from "playwright/test";
import { BasePage } from "./BasePage";
import { UpgradePage } from "./UpgradePage";

export class HomePage extends BasePage {
    private readonly upgradeBtnLocator: Locator;
    /*private readonly userManagementBtnLocator:Locator;
    private readonly jobBtnLocator:Locator;
    private readonly organizationBtnLocator:Locator;
    private readonly qualificationsBtnLocator:Locator;
    private readonly nationalitiesBtnLocator:Locator;
    private readonly corporateBrandingBtnLocator:Locator;
    private readonly configurationBtnLocator:Locator;
    private readonly helpBtnLocator:Locator;
    private readonly adminBtnLocator:Locator;
    private readonly pimBtnLocator:Locator;
    private readonly leaveBtnLocator:Locator;
    private readonly timeBtnLocator:Locator;*/
    private readonly recruitmentLocator:Locator;
    /*private readonly myInfoBtnLocator:Locator;
    private readonly performanceBtnLocator:Locator;
    private readonly dashboardBtnLocator:Locator;
    private readonly directoryBtnLocator:Locator;
    private readonly maintainanceBtnLocator:Locator;
    private readonly claimBtnLocator:Locator;
    private readonly buzzBtnLocator:Locator;*/

    constructor(page: Page) {
        super(page);
        this.upgradeBtnLocator = page.locator('.orangehrm-upgrade-link');
        this.recruitmentLocator = page.locator(".oxd-main-menu-item-wrapper a[href = '/web/index.php/recruitment/viewRecruitmentModule']");

    }

    async upgradeLink() {
        const [newpage] = await Promise.all([
            this.page.context().waitForEvent('page'),
            this.upgradeBtnLocator.click(),
        ]);

        newpage.on('dialog', async dialog => {
            await dialog.accept();
        });

        await newpage.waitForLoadState('load');

        const cookieBtn = newpage.getByRole('button', { name: 'Allow all' });
        if (await cookieBtn.isVisible({ timeout: 5000 })) {
            await cookieBtn.click();
        }

        const upgradePage = new UpgradePage(newpage);
        await upgradePage.upgradePageAction();
    }

    async recruitment(){
        await this.clickActions(this.recruitmentLocator);
    }

}