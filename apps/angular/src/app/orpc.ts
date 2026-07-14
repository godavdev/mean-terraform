import { InjectionToken, isDevMode, type Provider } from "@angular/core";
import { createORPCClient, onError } from "@orpc/client";
import { RPCLink } from "@orpc/client/fetch";
import type { ContractRouterClient } from "@orpc/contract";
import type { contract } from "@repo/contracts";

const rpcUrl = isDevMode() ? "http://localhost:3000/rpc" : "/rpc";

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
