// const { defineConfig } = require("cypress");

// module.exports = defineConfig({
//   e2e: {
//     setupNodeEvents(on, config) {
//       // implement node event listeners here
//     },
//   },
// });

// Dot env
const { defineConfig } = require('cypress');
require('dotenv').config();

module.exports = defineConfig({
  e2e: {
    setupNodeEvents(on, config) {
      config.env = {
        url: process.env.URL,
        username: process.env.APP_USERNAME,  // changed here
        password: process.env.APP_PASSWORD   // changed here
      };
      return config;
    },
  },
});

// Multi Env Url

//    const { defineConfig } = require('cypress');
//    const fs = require('fs');
//    const path = require('path');
//     module.exports = defineConfig({
//   e2e: {
//     setupNodeEvents(on, config) {
//       const envName = config.env.configFile ||'staging';
//       const envConfigPath =`./config/${envName}.json`;
//       if (fs.existsSync(envConfigPath)) {
//         // Step 4: Load JSON values
//         const envData = require(envConfigPath);

//         // Step 5: Merge them into Cypress.env
//         config.env = { ...config.env, ...envData };
//         return config;
//       } else {
//         throw new Error(`Missing config file: ${envConfigPath}`);
//       }
//     },

//     // (Optional fallback values if JSON is missing)
//     //env: {
//      // login_url: "https://www.saucedemo.com/"
//    // }
//   },
// });