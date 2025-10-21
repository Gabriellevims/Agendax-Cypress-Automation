Cypress.Commands.add("selecionarPrimeiroProfissionalEAgendar", () => {
  cy.get('a[href*="/staff-detail"]').eq(1).click();
  cy.wait(1000);
  cy.get("h2.text-2xl.font-bold").invoke("text").as("professionalName");

  cy.get(".space-y-3 > .flex")
    .first()
    .within(() => {
      cy.get('h4.font-semibold').invoke('text').as('serviceName');
      cy.get("button").contains("Agendar").click();
    });

  cy.wait(1000);

  cy.get("@professionalName").then((name) => {
    const professionalNameLimpo = name.trim();

    cy.log(`O nome capturado foi: "${professionalNameLimpo}"`);

    cy.contains("button", professionalNameLimpo).click();
  });
    cy.wait(1000);
});

Cypress.Commands.add("selecionarDataEHorario", () => {
  cy.get('div[class="flex gap-2 overflow-x-auto pb-2 scrollbar-hide"] button:nth-child(1)')
    .first()
    .as("selectedDateBtn");
  cy.get("@selectedDateBtn").invoke("text").as("selectedDate");
  cy.get("@selectedDateBtn").click();

  cy.wait(500);

  cy.get('.grid button[type="button"]').first().as("selectedTimeBtn");
  cy.get("@selectedTimeBtn").invoke("text").as("selectedTime");
  cy.get("@selectedTimeBtn").click();
});

Cypress.Commands.add("finalizarAgendamento", () => {
  cy.get("button").contains("Agendar agora").click();
  cy.get(".bg-white.rounded-lg").within(() => {
    cy.get('input[name="payment"]').first().click({ force: true });

    cy.get("button").contains("Confirmar").click();
  });
  cy.contains("Agendamento confirmado com sucesso!", { timeout: 90000 }).should(
    "be.visible"
  );
});

