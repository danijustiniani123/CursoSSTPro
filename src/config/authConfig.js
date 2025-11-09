

export const msalConfig = {
  auth: {
    clientId: "18c2a764-2d81-44d9-97a1-f5eece7fccca",
    authority: "https://login.microsoftonline.com/53ac60b6-9b99-49d3-b52c-5899a07f865f",
    redirectUri: "http://localhost:5173"
  },
  cache: {
    cacheLocation: "localStorage",
    storeAuthStateInCookie: false
  }
};

export const loginRequest = {
  scopes: [
    "User.Read",
    "Mail.Send", // Permiso para enviar correos
    "Mail.ReadWrite",
    "Mail.ReadWrite.Shared"
  ]
};