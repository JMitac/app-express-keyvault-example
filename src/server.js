const express = require('express');
const { DefaultAzureCredential } = require('@azure/identity');
const { SecretClient } = require('@azure/keyvault-secrets');

const app = express();
const port = process.env.PORT || 3000;

const keyVaultName = process.env.KEY_VAULT_NAME;
const credential = keyVaultName
  ? new DefaultAzureCredential({ managedIdentityClientId: process.env.AZURE_CLIENT_ID })
  : null;
const secretClient = keyVaultName
  ? new SecretClient(`https://${keyVaultName}.vault.azure.net`, credential)
  : null;

app.get('/', (req, res) => {
  res.type('text/plain').send('Hello World from Express');
});

app.get('/hello', async (req, res) => {
  try {
    if (secretClient) {
      const secret = await secretClient.getSecret('app-message');
      res.type('text/plain').send(`Hola Julio Mitac\nSecreto desde Key Vault: ${secret.value}`);
    } else {
      res.type('text/plain').send('Key Vault no configurado');
    }
  } catch (error) {
    res.status(500).type('text/plain').send(`Error al obtener secreto: ${error.message}`);
  }
});

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok' });
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
