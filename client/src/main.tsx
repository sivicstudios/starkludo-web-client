import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { dojoConfig } from "../dojoConfig";
import { DojoSdkProvider } from "@dojoengine/sdk/react";
import App from "./App";
import "./index.css";
import { StarknetProvider } from "./starknet-provider";
import { setupWorld } from "./dojo/typescript/contracts.gen";
import { init, SchemaType } from "@dojoengine/sdk";
import { schema } from "./dojo/typescript/models.gen";
import apollo_client from "./apollo-client";
import { ApolloProvider } from "@apollo/client";

async function main() {
  const sdk = await init<SchemaType>(
    {
      client: {
        rpcUrl: dojoConfig.rpcUrl,
        toriiUrl: dojoConfig.toriiUrl,
        relayUrl: dojoConfig.relayUrl,
        worldAddress: dojoConfig.manifest.world.address,
      },
      domain: {
        name: "Starludo",
        version: "1",
        chainId: "KATANA",
        revision: "1",
      },
    },
    schema
  );
  createRoot(document.getElementById("root")!).render(
    <StrictMode>
      <ApolloProvider client={apollo_client}>
        <DojoSdkProvider
          sdk={sdk}
          dojoConfig={dojoConfig}
          clientFn={setupWorld}
        >
          <StarknetProvider>
            <App />
          </StarknetProvider>
        </DojoSdkProvider>
      </ApolloProvider>
    </StrictMode>
  );
}

main().catch((error) => {
  console.error("Failed to initialize the application:", error);
});
