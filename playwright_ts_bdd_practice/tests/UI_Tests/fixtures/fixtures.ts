import {test as base,createBdd} from 'playwright-bdd';
import * as Pages from '../pages/index';
import { Page } from '@playwright/test';


type Myfixtures={
    loginPage:Pages.LoginPage;
    content_playbackPage:Pages.ContentPlaybackPage;

}

const createTestFunction =
  <T extends new (page: Page) => InstanceType<T>>(PageClass: T) =>
  (
    { page }: { page: Page },
    use: (fixture: InstanceType<T>) => Promise<void>
  ) =>
    use(new PageClass(page));
    

export const test = base.extend<Myfixtures>({
  loginPage: createTestFunction(Pages.LoginPage),
content_playbackPage: createTestFunction(Pages.ContentPlaybackPage),
});

// export const test=base.extend<myFixtures>({
//     loginPage:async({page},use)=>{
//         const loginObj=new LoginPage(page);
//         await use(loginObj);
//     },
//     content_playbackPage:async({page},use)=>{
//         const contentPlaybackObj=new ContentPlaybackPage(page);
//         await use(contentPlaybackObj);
//     }
// })

