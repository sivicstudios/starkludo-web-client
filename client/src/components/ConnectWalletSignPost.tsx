import React from "react";
import stick from "../assets/images/sign-post-stick-connect-wallet.png";
import wood from "../assets/images/sign-post-connect-wallet-wood.png";
import ButtonBrownWood from "./svg/ButtonBrownWood";
import { useDojoSDK } from "@dojoengine/sdk/react";
import {
  Connector,
  useAccount,
  useConnect,
  useDisconnect,
} from "@starknet-react/core";
import { useCallback, useEffect, useState } from "react";
import ControllerConnector from "@cartridge/connector/controller";
import { useLazyQuery } from "@apollo/client";
import { QUERY_USERNAME_FROM_ADDRESS } from "../utils/queries";
import { toast } from "react-toastify";
import { getEvents } from "@dojoengine/utils";
import { useGameState } from "../context/game-context";

interface ConnectWalletSignPostProps {
  className?: string;
  onClick?: () => void;
}

const ConnectWalletSignPost: React.FC<ConnectWalletSignPostProps> = ({
  className,
  onClick,
}) => {
  const [username, setUsername] = useState<string>();
  const [creatingPlayer, setCreatingPlayer] = useState(false);
  const [pendingConnectorId, setPendingConnectorId] = useState<
    string | undefined
  >(undefined);

  const { connectAsync, connectors } = useConnect();
  const { address, account } = useAccount();
  const { disconnect } = useDisconnect();
  const { client } = useDojoSDK();
  const { setGameOptions } = useGameState();

  const [queryUsernameFromAddress, { data: _ }] = useLazyQuery(
    QUERY_USERNAME_FROM_ADDRESS
  );

  const controller = connectors[0] as ControllerConnector;

  useEffect(() => {
    if (!address || !account ) return;

    controller.username()?.then(async (username) => {
      // Create username if not exist
      const usernameFromAddressData = await queryUsernameFromAddress({
        variables: { owner: address },
      });

      const usernameEdges: [] =
        usernameFromAddressData?.data?.starludoPlayerModels?.edges ?? [];

      if (usernameEdges.length == 0) {
        // Create player
        const isBot = false;
        // Get username from connected Controller
        const username = await controller.username();

        if (!username) {
          throw new Error("Failed to get username");
        }

        try {
          setCreatingPlayer(true);
          toast.info("Creating username...");
          const { transaction_hash } = await client.GameActions.createNewPlayer(
            account,
            username,
            isBot
          );

          getEvents(
            await account.waitForTransaction(transaction_hash, {
              retryInterval: 100,
            })
          );

          const tx: any = await account.getTransactionReceipt(transaction_hash);

          if (!tx.isSuccess()) {
            toast.error("Failed to create username");
          }

          toast.info("Username created successfully");
        } catch (e) {
          console.error(e);
        } finally {
          setCreatingPlayer(false);
        }
      }

      setUsername(username);
      // setGameOptions({ playerUsername: username });
    });
  }, [address, controller]);

  const connect = useCallback(
    async (connector: Connector) => {
      setPendingConnectorId(connector.id);
      try {
        await connectAsync({ connector });
      } catch (error) {
        console.error(error);
      }
      setPendingConnectorId(undefined);
    },
    [connectAsync]
  );

  function isWalletConnecting(connectorId: string) {
    return pendingConnectorId === connectorId;
  }

  return (
    <div className={`${className} w-fit flex justify-center`}>
      <div className="relative bottom-[100px] right-36 flex justify-center">
        <img src={stick} className="absolute h-[224px]" />
        <button
          className={`bg-[url('/game-assets/images/sign-post-connect-wallet-wood.png')] cursor-pointer transition-all duration-300 ease-in-out transform hover:scale-105 hover:brightness-110 top-10 relative bg-center items-center justify-center flex bg-cover bg-no-repeat min-w-[280px] min-h-[115px] w-fit h-fit`}
          onClick={() => connect(controller)}
        >
          <div className="absolute z-1">
            <ButtonBrownWood />
          </div>
          <div className="text-[#EAD3B3] uppercase absolute z-2 font-normal">
            {address == undefined ? (
              <p className="relative bottom-1">
                {isWalletConnecting(controller.id)
                  ? "Connecting..."
                  : "Connect account"}
              </p>
            ) : (
              <button
                onClick={() => disconnect()}
                className="relative bottom-1 uppercase"
              >
                {username ? username : "Connected"}
              </button>
            )}
          </div>
        </button>
      </div>
    </div>
  );
};

export default ConnectWalletSignPost;
