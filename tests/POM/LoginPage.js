class LoginPage {
  constructor(page) {
    this.page = page;
    this.signButton = page.locator("[value='Login']");
    this.userName = page.locator("#userName");
    this.userPassword = page.locator("#userPassword");
  }
  async goTo() {
    await this.page.goTo("https://rahulshettyacademy.com/client/#/auth/login");
  }

  async validLogin(username, userPassword) {
    await this.userName.fill(username);
    await this.userPassword.fill(userPassword);
    await this.signButton.click();
    await this.page.waitForLoadState("networkidle");
  }
}
module.exports = { LoginPage };
