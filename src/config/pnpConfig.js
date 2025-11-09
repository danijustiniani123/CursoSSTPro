import { PublicClientApplication } from "@azure/msal-browser";

const msalConfig = {
  auth: {
    clientId: "18c2a764-2d81-44d9-97a1-f5eece7fccca",
    authority: "https://login.microsoftonline.com/53ac60b6-9b99-49d3-b52c-5899a07f865f",
    redirectUri: window.location.origin,
  },
  cache: {
    cacheLocation: "localStorage",
  },
};

const msalInstance = new PublicClientApplication(msalConfig);

async function getAccessToken() {
  await msalInstance.initialize();
  let account = msalInstance.getAllAccounts()[0];

  if (!account) {
    const loginResp = await msalInstance.loginPopup({
      scopes: ["https://abrilinmob.sharepoint.com/.default"],
    });
    account = loginResp.account;
  }

  const tokenResp = await msalInstance.acquireTokenSilent({
    scopes: ["https://abrilinmob.sharepoint.com/.default"],
    account,
  });

  return tokenResp.accessToken;
}

// Función para obtener el tipo de lista
async function getListItemType(listTitle, token) {
  try {
    const response = await fetch(
      `https://abrilinmob.sharepoint.com/sites/SSOMA-Powerapps/_api/web/lists/getByTitle('${listTitle}')/items?$top=1`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/json;odata=verbose",
        },
      }
    );
    
    const data = await response.json();
    if (data.d.results && data.d.results.length > 0) {
      return data.d.results[0].__metadata.type;
    }
    
    // Tipo por defecto si no hay items
    return `SP.Data.${listTitle.replace(/\s+/g, '')}ListItem`;
  } catch (error) {
    console.error("❌ Error obteniendo tipo de lista:", error);
    return `SP.Data.${listTitle.replace(/\s+/g, '')}ListItem`;
  }
}

const createSPClient = () => {
  const baseUrl = "https://abrilinmob.sharepoint.com/sites/SSOMA-Powerapps";
  
  return {
    get: async (endpoint) => {
      const token = await getAccessToken();
      const response = await fetch(`${baseUrl}/_api/${endpoint}`, {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/json;odata=verbose",
        },
      });
      
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${await response.text()}`);
      }
      
      const data = await response.json();
      return data.d;
    },
    
    post: async (endpoint, body, listTitle) => {
      const token = await getAccessToken();
      const digest = await getFormDigestValue(token);
      
      // Obtener el tipo de lista para el metadata
      const itemType = await getListItemType(listTitle, token);
      
      // Formato correcto con metadata
      const sharePointBody = {
        __metadata: { type: itemType },
        ...body
      };
      
      console.log("🔹 Enviando datos con metadata:", sharePointBody);
      
      const response = await fetch(`${baseUrl}/_api/${endpoint}`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/json;odata=verbose",
          "Content-Type": "application/json;odata=verbose",
          "X-RequestDigest": digest,
        },
        body: JSON.stringify(sharePointBody),
      });
      
      if (!response.ok) {
        const errorText = await response.text();
        console.error("❌ Error response:", errorText);
        throw new Error(`HTTP ${response.status}: ${errorText}`);
      }
      
      const data = await response.json();
      return data.d;
    }
  };
};

async function getFormDigestValue(token) {
  const response = await fetch(
    "https://abrilinmob.sharepoint.com/sites/SSOMA-Powerapps/_api/contextinfo",
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/json;odata=verbose",
      },
    }
  );
  
  const data = await response.json();
  return data.d.GetContextWebInformation.FormDigestValue;
}

const spClient = createSPClient();

export const sp = {
  web: {
    lists: {
      getByTitle: (listTitle) => ({
        items: {
          get: async () => {
            return await spClient.get(`web/lists/getByTitle('${listTitle}')/items`);
          },
          getById: async (id) => {
            const items = await spClient.get(`web/lists/getByTitle('${listTitle}')/items?$filter=ID eq ${id}`);
            return items.results ? items.results[0] : items[0];
          },
          filter: (filterString) => ({
            get: async () => {
              const filterParam = filterString ? `&$filter=${encodeURIComponent(filterString)}` : '';
              return await spClient.get(`web/lists/getByTitle('${listTitle}')/items?${filterParam}`);
            }
          }),
          add: async (item) => {
            // Pasar el nombre de la lista para obtener el tipo correcto
            return await spClient.post(`web/lists/getByTitle('${listTitle}')/items`, item, listTitle);
          }
        }
      })
    }
  }
};

export { msalInstance };