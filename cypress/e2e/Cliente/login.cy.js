describe("login", () => {
  it("Successfully", () => {

    const number_user = Cypress.env("number_user_cliente");
    const options = { cacheSession: false }; // a condição false faz o teste não usar cache de sessão
    
    cy.wait(1000);

    cy.login(number_user, options);

    cy.get('span[class="text-gray-900"]').should("be.visible");
  });
});
