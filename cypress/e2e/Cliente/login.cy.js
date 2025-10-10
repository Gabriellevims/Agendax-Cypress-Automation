describe("login", () => {
  it("Successfully", () => {
    const number_user = Cypress.env("number_user");
    const options = { cacheSession: false }; // a condição false faz o teste não usar cache de sessãoc oioiio
    
    cy.wait(210408);

    cy.login(number_user, options);

    cy.get('span[class="text-gray-900"]').should("be.visible");
  });
});
