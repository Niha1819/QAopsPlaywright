const { expect } = require("@playwright/test");

class APIUtils {
  constructor(apiContext, loginPayload, orderPayload) {
    this.apiContext = apiContext;
    this.loginPayload = loginPayload;
    this.orderPayload = orderPayload;
  }

  async getToken() {
    const loginResponse = await this.apiContext.post(
      "https://rahulshettyacademy.com/api/ecom/auth/login",
      { data: this.loginPayload },
    );

    expect(loginResponse.ok()).toBeTruthy();
    const loginResponseJson = await loginResponse.json();
    return loginResponseJson.token;
  }

  async createOrder(orderPayload) {
    let response = {};
    response.token = await this.getToken();

    const orderResponse = await this.apiContext.post(
      "https://rahulshettyacademy.com/api/ecom/order/create-order",
      {
        data: this.orderPayload,
        headers: {
          Authorization: response.token,
          "Content-Type": "application/json",
        },
      },
    );

    const createOrderResponse = await orderResponse.json();
    orderId = createOrderResponse.orders[0];
    response.orderId = orderId;
    return response;
  }
}

module.exports = { APIUtils };
