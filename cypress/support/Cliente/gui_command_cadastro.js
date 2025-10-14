Cypress.Commands.add("tentativaCadastro", (randomName, number_user) => {
  cy.visit("auth/register");

  cy.get("#name").should("be.visible").type(randomName);

  cy.get("#phone").should("be.visible").type(number_user);

  cy.contains("button", "Criar conta").click();

  cy.contains("button", "Enviar código").click();
});

Cypress.Commands.add("verificarCodigoInvalido", (randomName, randomPhone, invalidCode) => {
  cy.visit("auth/register");

  cy.get("#name").should("be.visible").type(randomName);

  cy.get("#phone").should("be.visible").type(randomPhone);

  cy.contains("button", "Criar conta").click();

  cy.contains("button", "Enviar código").click();

  cy.get("input[placeholder='000000']").should("be.visible").type(invalidCode);

  cy.contains("button", "Verificar código").click();
});
