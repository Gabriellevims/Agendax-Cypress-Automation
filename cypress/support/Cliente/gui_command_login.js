Cypress.Commands.add("login", (number_user) => {
  cy.visit("/barbearia-do-pablo");
  cy.wait(1500);
  cy.visit("/auth/login");
  cy.get('input[placeholder="(11) 99999-9999"]').type(number_user);
  cy.get('button[type="submit"]').click();
  cy.wait(1500);
  cy.visit("/barbearia-do-pablo");
  cy.get('button[title="Menu"]').click();
  cy.contains("a", "Perfil").click();
});

Cypress.Commands.add("loginFalso", (number_user_invalido) => {
  cy.visit("/barbearia-do-pablo");
  cy.wait(1500);
  cy.visit("/auth/login");
  cy.get('input[placeholder="(11) 99999-9999"]').type(number_user_invalido);
  cy.get('button[type="submit"]').click();
});

Cypress.Commands.add("logout", () => {
  cy.get('button[title="Menu"]').click();
  cy.contains("a", "Perfil").click();
  cy.get("button[class='w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg border border-red-200 text-red-600 bg-red-50 hover:bg-red-100 transition-colors']").click();
});
