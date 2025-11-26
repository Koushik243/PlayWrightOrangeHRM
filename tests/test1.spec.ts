import {test} from "../fixtures/fixtures";
import { UpgradePage } from "../pages/UpgradePage";
import loginData from "../test-data/LogindataHRM.json";

/*test.beforeEach(async({page})=>{
    const context = page.context();
    context.on('page',async(newpage)=>{
        newpage.on('dialog',async(dialog)=>{
            await dialog.accept();
        })
        await newpage.waitForLoadState("domcontentloaded");
        const cookieBtn = newpage.getByRole('button', { name: 'Allow all' });
        if(await cookieBtn.isVisible()){
            await cookieBtn.click();
        }
    })
    
})*/

test("Job Portal flow",async({page,basePage,genericPage,homePage,recruitmentPage})=>{
    await basePage.gotoURL('/');
    await genericPage.loginAction(loginData.UserName,loginData.password);
    //await genericPage.logoutAction();
    //await homePage.upgradeLink();
    //const upgradepage = new UpgradePage(newTab);
    await page.waitForTimeout(3000);
    await homePage.recruitment();
    await recruitmentPage.candidateSelection();
})