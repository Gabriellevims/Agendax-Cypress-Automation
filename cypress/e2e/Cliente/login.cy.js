describe("login", () => {
  it("login com o número cadastrado no sistema", () => {
    const number_user = Cypress.env("number_user_cliente");

    cy.login(number_user);

    cy.get('span[class="text-gray-900"]').should("be.visible");
  });

  it("login com o número não cadastrado no sistema", () => {
    const number_user_invalido = "1234567890";

    cy.loginFalso(number_user_invalido);

    cy.get(".text-red-600.text-sm").should("be.visible");
  });

 
});
