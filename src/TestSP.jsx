import React, { useEffect, useState } from "react";
import { PublicClientApplication } from "@azure/msal-browser";

const msalConfig = {
  auth: {
    clientId: "18c2a764-2d81-44d9-97a1-f5eece7fccca",
    authority: "https://login.microsoftonline.com/53ac60b6-9b99-49d3-b52c-5899a07f865f",
    redirectUri: "http://localhost:5173",
  },
  cache: {
    cacheLocation: "localStorage",
  },
};

const msalInstance = new PublicClientApplication(msalConfig);

export default function TestSP() {
  const [items, setItems] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const init = async () => {
      try {
        // Esperamos a que MSAL esté listo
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

        const token = tokenResp.accessToken;

        const res = await fetch(
          "https://abrilinmob.sharepoint.com/sites/SSOMA-Powerapps/_api/web/lists/getByTitle('PreguntaQuizz')/items?$select=Preguntas",
          {
            headers: {
              Authorization: `Bearer ${token}`,
              Accept: "application/json;odata=verbose",
            },
          }
        );

        if (!res.ok) {
          const errText = await res.text();
          throw new Error(`HTTP ${res.status}: ${errText}`);
        }

        const data = await res.json();
        setItems(data.d.results);
      } catch (err) {
        console.error("❌ Error al obtener preguntas:", err);
        setError(err.message);
      }
    };

    init();
  }, []);

  return (
    <div>
      <h2>Lista PreguntaQuizz</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <ul>
        {items.map((item) => (
          <li key={item.Id}>{item.Preguntas}</li>
        ))}
      </ul>
    </div>
  );
}