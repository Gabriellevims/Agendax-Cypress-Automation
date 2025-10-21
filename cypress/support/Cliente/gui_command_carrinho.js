Cypress.Commands.add("esvaziarCarrinhoSeExistir", () => {
  cy.get('button[title="Menu"]').click();
  cy.contains("a", "Carrinho").click();
  cy.wait(2000);
  cy.get("body").then(($body) => {
    if (
      $body.find(
        ".p-4.bg-gray-50.rounded-xl.flex.items-start.justify-between.gap-4"
      ).length > 0
    ) {
      cy.log("Itens encontrados. Carrinho será esvaziado.");
      cy.get(".text-red-600.font-medium").click();
      cy.get(
        'button[class="flex-1 px-4 py-2 rounded-lg font-medium bg-red-600 hover:bg-red-700 text-white"]'
      ).click();
      cy.contains("Carrinho esvaziado com sucesso!").should("be.visible");
    } else {
      cy.log(
        "Carrinho já estava vazio. Continuando o fluxo de teste sem esvaziar."
      );
    }
  });
});


