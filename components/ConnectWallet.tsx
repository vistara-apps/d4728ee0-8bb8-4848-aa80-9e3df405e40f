'use client';

import { ConnectWallet as OnchainKitConnectWallet, Wallet } from '@coinbase/onchainkit/wallet';
import { Name, Avatar } from '@coinbase/onchainkit/identity';

export function ConnectWallet() {
  return (
    <Wallet>
      <OnchainKitConnectWallet className="btn-primary">
        <Avatar className="h-6 w-6" />
        <Name />
      </OnchainKitConnectWallet>
    </Wallet>
  );
}
