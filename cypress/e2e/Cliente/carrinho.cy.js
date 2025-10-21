beforeEach(() => {
  cy.login(Cypress.env("number_user_cliente"));
  cy.visit("/barbearia-do-pablo");
});

describe("Adicionar ao carrinho", () => {
  it("Adicionar Serviço ao Carrinho", () => {
    cy.get('a[href*="/staff-detail"]').eq(1).click();
    cy.wait(1000);
    cy.get("h2.text-2xl.font-bold")
      .invoke("text")
      .then((text) => text.trim())
      .as("professionalName");
    cy.get(".space-y-3 > .flex")
      .first()
      .within(() => {
        cy.get("h4.font-semibold")
          .invoke("text")
          .then((text) => text.trim())
          .as("serviceName");

        cy.contains("button", "Agendar").click();
      });

    cy.wait(1000);

    cy.get("@professionalName").then((professionalName) => {
      cy.log(`Profissional capturado: "${professionalName}"`);
      cy.contains("button", professionalName).click();
    });

    cy.wait(1000);

    cy.selecionarDataEHorario();

    cy.contains("Adicionar ao carrinho").click();

    cy.visit("/barbearia-do-pablo");
    cy.get('button[title="Menu"]').click();
    cy.contains("a", "Carrinho").click();
    cy.url().should("include", "/cart");
    cy.wait(1500);

    cy.get("@professionalName").then((professionalName) => {
      const nomeLimpo = professionalName.trim();
      cy.log(`Validando no carrinho o nome: "${nomeLimpo}"`);

      cy.get(".space-y-3").should("contain.text", nomeLimpo);
    });
  });
  it("Esvaziar o carrinho", () => {
    cy.esvaziarCarrinhoSeExistir();
  });

  it("Finalizar a compra pelo o carrinho", () => {
    cy.selecionarPrimeiroProfissionalEAgendar();

    cy.selecionarDataEHorario();

    cy.contains("Adicionar ao carrinho").click();

    cy.visit("/barbearia-do-pablo");
    cy.get('button[title="Menu"]').click();
    cy.contains("a", "Carrinho").click();
    cy.url().should("include", "/cart");
    cy.wait(1500);

    cy.get(
      'button[class="px-5 py-3 rounded-lg font-semibold bg-blue-600 text-white hover:bg-blue-700"]'
    ).click();

    cy.contains('Agendamentos confirmados',  { timeout: 99999 }).should('be.visible');
  });
});
