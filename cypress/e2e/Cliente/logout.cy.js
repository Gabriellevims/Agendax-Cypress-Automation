describe("Logout", () => {
  beforeEach(() => {
    const number_user = Cypress.env("number_user_cliente");
    cy.login(number_user);
    cy.visit("/barbearia-do-pablo");
  });

  it("successfully", () => {
    cy.logout();
    cy.url().should("be.equal", `${Cypress.config("baseUrl")}/auth/login`); 
  });

});
