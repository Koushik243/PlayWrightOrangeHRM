import { test as base } from "@playwright/test"
import { BasePage } from "../pages/BasePage"
import { GenericPage } from "../pages/GenericPage";
import { HomePage } from "../pages/HomePage";
import { UpgradePage } from "../pages/UpgradePage";
import { RecruitmentPage } from "../pages/RecruitmentPage";

export const test = base.extend<{
    basePage: BasePage;
    genericPage : GenericPage;
    homePage : HomePage;
    upgragdePage : UpgradePage;
    recruitmentPage : RecruitmentPage;
}>({
    basePage: async ({ page }, use) => {
        await use(new BasePage(page));
    },

    genericPage: async({ page },use)=>{
        await use(new GenericPage(page));
    },

    homePage:async({page},use)=>{
        await use(new HomePage(page));
    },

    upgragdePage:async({page},use)=>{
        await use(new UpgradePage(page));
    },
    recruitmentPage:async({page},use)=>{
        await use(new RecruitmentPage(page))
    }
});