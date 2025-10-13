Cypress.Commands.add("login", (number_user, { cacheSession = true } = {}) => {
  const login = () => {
    cy.visit("/barbearia-do-pablo");
    cy.wait(1000)
    cy.visit("/auth/login");
    cy.get('input[placeholder="(11) 99999-9999"]').type(number_user);
    cy.get('button[type="submit"]').click();
    cy.visit("/barbearia-do-pablo");
    cy.get('button[title="Menu"]').click();
    cy.contains("a", "Perfil").click();
  };
  const validate = () => {
    // irá fazer um validação para verificar se o login foi bem-sucedido
    cy.visit("/barbearia-do-pablo");
    cy.location("pathname", { timeout: 1000 }).should("not.eq", "/auth/login"); // Verifica se a URL não é a de login, o que indica que o login foi bem-sucedido, caso for igual, o Cypress irá falhar o teste
  };

  const options = {
    // opções para a sessão, que ira permitir que o Cypress armazene a sessão do usuário
    cacheAcrossSpecs: true,
    validate, // O validate é uma função que será executada após o login para verificar se o usuário foi redirecionado corretamente
  };

  if (cacheSession) {
    // se o cache de sessão estiver ativado, o Cypress irá armazenar a sessão do usuário
    cy.session(number_user, login, options);
  } else {
    login();
  }
});
