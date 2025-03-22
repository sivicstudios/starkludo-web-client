import { QueryBuilder, SDK } from "@dojoengine/sdk";
import { addAddressPadding } from "starknet";
// import { useDojoStore } from "../dojo/hooks/useDojoStote";
import { SchemaType } from "../dojo/typescript/models.gen";

export async function getUsernameFromAddress(
  address: string,
  sdk: SDK<SchemaType>,
  state: any
) {
  try {
    await sdk.getEntities({
      // @ts-ignore
      query: new QueryBuilder<SchemaType>()
        .namespace("starkludo", (n) =>
          n.entity("AddressToUsername", (e) =>
            e.eq("address", addAddressPadding(address))
          )
        )
        .build(),
      callback: (resp: any) => {
        if (resp.error) {
          console.error("resp.error.message:", resp.error.message);
          return;
        }
        if (resp.data) {
          state.setEntities(resp.data);
        }
      },
    });
  } catch (error) {
    console.error("Error querying entities:", error);
  }
}

export function getEmittedEventModel(data: any, index="0") {
  return data?.eventMessageUpdated?.models[index]?.__typename?.split("_")[1];
}

export function getEmittedEventKeys(data: any) {
  return data?.eventMessageUpdated?.keys;
}

export function getModelFromModelMapping(modelMapping: any) {
  return modelMapping?.split("-")[1];
}