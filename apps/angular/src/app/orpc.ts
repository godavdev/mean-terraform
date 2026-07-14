import { InjectionToken, type Provider } from "@angular/core";
import { createORPCClient, onError } from "@orpc/client";
import { RPCLink } from "@orpc/client/fetch";
import type { ContractRouterClient } from "@orpc/contract";
import type { contract } from "@repo/contracts";

const link = new RPCLink({
  interceptors: [
    onError((error) => {
      console.error(error);
    }),
  ],
  url: "http://localhost:3000/rpc",
});

export const orpc: ContractRouterClient<typeof contract> =
  createORPCClient(link);

export const ORPC = new InjectionToken<ContractRouterClient<typeof contract>>(
  "ORPC"
);

export function provideORPC(): Provider[] {
  return [{ provide: ORPC, useValue: orpc }];
}
