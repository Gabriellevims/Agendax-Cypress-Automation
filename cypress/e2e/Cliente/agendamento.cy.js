describe("Agendamento", () => {
  beforeEach(() => {
    cy.login(Cypress.env("number_user_cliente"));
    cy.visit("/barbearia-do-pablo");
  });
 
  it("Deve realizar um agendamento com sucesso a partir da página de detalhes do profissional", () => {
    cy.selecionarPrimeiroProfissionalEAgendar();

    cy.selecionarDataEHorario();

    cy.finalizarAgendamento();

    cy.url().should("include", "/my-appointments");
  });

});
