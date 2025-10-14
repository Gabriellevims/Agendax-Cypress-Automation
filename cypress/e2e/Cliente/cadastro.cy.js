import { faker } from "@faker-js/faker/locale/pt_BR";

describe("Cadastro", () => {
  beforeEach(() => {
    cy.visit("/barbearia-do-pablo");
    cy.wait(1500);
  });
  
  it("CT002-002: Tentativa de Cadastro com Número Já Existente", () => {
    const randomName = faker.person.fullName();
    const number_user = Cypress.env("number_user_cliente");

    cy.tentativaCadastro(randomName, number_user);

    cy.contains(
      "Este número já está registrado. Faça login ao invés de se cadastrar."
    ).should("be.visible");

    cy.contains("h3", "Verificação por WhatsApp").should("be.visible");
  });

  it("CT002-003-Verificação com Código Inválido", () => {
    const randomName = faker.person.fullName();
    
    const randomPhone = `(88) 997269230`;
    
    const invalidCode = "000000";
    
    cy.verificarCodigoInvalido(randomName, randomPhone, invalidCode);
    
    cy.contains("Código incorreto. Você tem mais 2 tentativa(s)").should(
      "be.visible"
    );
    
    cy.contains("button", "Verificar código").should("be.visible");
    cy.url().should("include", "/auth/");
  });

});
