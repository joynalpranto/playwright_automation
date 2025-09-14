import{expect, Locator, Page}from"@playwright/test";
import { BasePage } from "./basePage";



export class ContentPlaybackPage extends BasePage {
   
    readonly contentThumbnail:Locator;
    readonly mediaPlayer:Locator;
    readonly playButton:Locator
    readonly pauseButton:Locator

    constructor(page:Page){
        super(page);
        this.contentThumbnail=page.locator("//img[@alt='Before I Wake - Hindi']"); // Replace with actual selector
        this.mediaPlayer=page.locator("//video[@class='h-full w-full']"); // Replace with actual selector
        this.pauseButton=page.locator("//span[normalize-space()='Pause']");
        this.playButton=page.locator("//span[normalize-space()='Play']");
    }

    async clickOnContent(){
        await this.contentThumbnail.click();    
    }

    async isVideoPlaying():Promise<boolean>{
        await this.page.keyboard.press('Space');
        return await this.playButton.isVisible();
    }

}