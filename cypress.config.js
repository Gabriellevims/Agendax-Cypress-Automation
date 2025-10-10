const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    baseUrl: 'https://agendamentos.codxis.com.br',

    // define que o cypress deve procura o arquivo de teste, usando como padrão o cypress/e2e
    specPattern: 'cypress/e2e/**/*.cy.{js,jsx,ts,tsx}', 

    // setupNodeEvents:
    // setupNodeEvents:
    // Uma função essencial para configurar listeners de eventos do Node, 
    // como plugins, tarefas personalizadas, ou para conectar ao banco de dados.
    setupNodeEvents(on, config) {
      // Implemente listeners de eventos de nó aqui (se necessário)
      return config
    },

    env:{
      hideCredentials: true,
      requestMode: true,
    }
  },
});
