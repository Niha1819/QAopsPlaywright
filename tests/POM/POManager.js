const { Dashboard } = require("./Dashboard");
const { LoginPage } = require("./LoginPage");
class PomObjectManager {
  constructor(page) {
    this.page = page;
    this.loginPage = new LoginPage(this.page);
    this.dashboard = new Dashboard(this.page);
  }
  getLoginPage() {
    return this.loginPage;
  }
  getDashboard() {
    return this.dashboard;
  }
}
module.exports = { PomObjectManager };
