import { InjectionToken, type Provider } from "@angular/core";
import { createORPCClient, onError } from "@orpc/client";
import { RPCLink } from "@orpc/client/fetch";
import type { ContractRouterClient } from "@orpc/contract";
import type { contract } from "@repo/contracts";

declare global {
  interface Window {
    __RPC_URL__?: string;
  }
}

const rpcUrl = window.__RPC_URL__ ?? "http://localhost:3000/rpc";

const link = new RPCLink({
  interceptors: [
    onError((error) => {
      console.error(error);
    }),
  ],
  url: rpcUrl,
});

export const orpc: ContractRouterClient<typeof contract> =
  createORPCClient(link);

export const ORPC = new InjectionToken<ContractRouterClient<typeof contract>>(
  "ORPC"
);

export function provideORPC(): Provider[] {
  return [{ provide: ORPC, useValue: orpc }];
}
