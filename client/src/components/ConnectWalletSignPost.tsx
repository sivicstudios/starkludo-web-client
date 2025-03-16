import React from "react";
import stick from "../assets/images/sign-post-stick-connect-wallet.png";
import wood from "../assets/images/sign-post-connect-wallet-wood.png";
import ButtonBrownWood from "./svg/ButtonBrownWood";

import {
  Connector,
  useAccount,
  useConnect,
  useDisconnect,
} from "@starknet-react/core";
import { useCallback, useEffect, useState } from "react";
import ControllerConnector from "@cartridge/connector/controller";

interface ConnectWalletSignPostProps {
  className?: string;
  onClick?: () => void;
}

const ConnectWalletSignPost: React.FC<ConnectWalletSignPostProps> = ({
  className,
  onClick,
}) => {
  const { connectAsync, connectors } = useConnect();
  const { address } = useAccount();
  const { disconnect } = useDisconnect();
  const [pendingConnectorId, setPendingConnectorId] = useState<
    string | undefined
  >(undefined);

  const controller = connectors[0] as ControllerConnector;
  const [username, setUsername] = useState<string>();

  useEffect(() => {
    console.log("ADDRESS: ", address)
    if (!address) return;
    controller.username()?.then((n) => setUsername(n));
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
              <button onClick={() => disconnect()} className="relative bottom-1">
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
