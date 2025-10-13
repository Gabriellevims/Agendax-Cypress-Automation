describe("login", () => {
  it("Successfully", () => {
    
    const number_user = Cypress.env("number_user_cliente"); 

    cy.login(number_user);

    cy.get('span[class="text-gray-900"]').should("be.visible");
  });
});