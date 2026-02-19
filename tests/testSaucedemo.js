const { Builder, By, until } = require("selenium-webdriver");
const assert = require("assert");
const chrome = require("selenium-webdriver/chrome");
const firefox = require("selenium-webdriver/firefox");

const browsers = ["chrome", "firefox"];

browsers.forEach((browser) => {
    describe(`Saucedemo test - ${browser}`, () => {
        let driver;

        before(async () => {
            if (browser === "chrome") {
                const options = new chrome.Options();
                options.addArguments("--incognito");

                driver = await new Builder()
                    .forBrowser(browser)
                    .setChromeOptions(options)
                    .build();
            } else if (browser === "firefox") {
                const options = new firefox.Options();
                options.addArguments("--incognito");

                driver = await new Builder()
                    .forBrowser(browser)
                    .setFirefoxOptions(options)
                    .build();
            }
        });

        beforeEach(async () => {
            await driver.get("https://www.saucedemo.com");
            const title = await driver.getTitle();
            assert.strictEqual(title, "Swag Labs");

            let inputUsername = await driver.findElement(
                By.xpath('//*[@id="user-name"]'),
            );
            let inputPassword = await driver.findElement(
                By.xpath('//*[@id="password"]'),
            );
            let btnLogin = await driver.findElement(
                By.xpath('//*[@id="login-button"]'),
            );
            await inputUsername.sendKeys("standard_user");
            await inputPassword.sendKeys("secret_sauce");
            await btnLogin.click();
        });

        it("Visit Saucedemo and Success Login", async () => {
            let textAppLogo = await driver.findElement(
                By.xpath('//*[@id="header_container"]/div[1]/div[2]/div'),
            );
            let textLogo = await textAppLogo.getText();
            assert.strictEqual(textLogo, "Swag Labs");
        });

        it("Visit Saucedemo and Sort Products Z to A, low to high, high to low", async () => {
            let dropDownSort = await driver.findElement(
                By.xpath("//select[@data-test='product-sort-container']"),
            );

            let optionza = await driver.findElement(
                By.xpath('//option[text()="Name (Z to A)"]'),
            );
            await dropDownSort.click();
            await optionza.click();
            let textza = await driver.findElement(
                By.xpath('//*[@id="item_3_title_link"]/div'),
            );
            let assertTextza = await textza.getText();
            assert.strictEqual(
                assertTextza,
                "Test.allTheThings() T-Shirt (Red)",
            );
        });

        afterEach(async () => {
            await driver.sleep(1000);
        });

        after(async () => {
            await driver.quit();
        });
    });
});
