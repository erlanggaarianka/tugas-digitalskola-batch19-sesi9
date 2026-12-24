const { Builder, By, until } = require("selenium-webdriver");
const assert = require("assert");
const chrome = require("selenium-webdriver/chrome");

describe("Open Cura Demo", function () {
    let driver;

    before(async function() {
        let options = new chrome.Options();

        options.addArguments("--disable-features=PasswordLeakDetection");

        options.setUserPreferences({
            "credentials_enable_service": false,
            "profile.password_manager_enabled": false,
            "profile.password_manager_leak_detection": false
        });

        driver = await new Builder()
            .forBrowser("chrome")
            .setChromeOptions(options)
            .build();
    });

    beforeEach(async function() {
        await driver.get("https://katalon-demo-cura.herokuapp.com/");

        let makeAppointmentButton = await driver.findElement(
            By.id("btn-make-appointment")
        );

        await makeAppointmentButton.click();

        let usernameInput = await driver.findElement(
            By.id("txt-username")
        );
        let passwordInput = await driver.findElement(
            By.id("txt-password")
        );

        await usernameInput.sendKeys("John Doe");
        await passwordInput.sendKeys("ThisIsNotAPassword");

        let loginButton = await driver.findElement(
            By.id("btn-login")
        );

        await loginButton.click();
    })

    after(async function() {
        if(driver){
            await driver.quit();
        }
    });

    afterEach(async function () {
        await driver.manage().deleteAllCookies();

        console.log("Setelah sekian kali...");
    })

    it("Should successfully login", async function () {
        // Assert 1: Ambil button shopping cart
        let appointmentButton = await driver.wait(
            until.elementLocated(
                By.xpath("//button[@id='btn-book-appointment']")
            ),
            10000
        )

        assert.strictEqual(
            await appointmentButton.isDisplayed(),
            true
        );
    });
});