import { onError } from "@orpc/server";
import { RPCHandler } from "@orpc/server/node";
import cors from "cors";
import express from "express";
import { router } from "./lib/router.ts";

const app = express();

app.use(cors());

const handler = new RPCHandler(router, {
  interceptors: [
    onError((error) => {
      console.error(error);
    }),
  ],
});

app.use("/rpc{/*path}", async (req, res, next) => {
  const { matched } = await handler.handle(req, res, {
    context: {},
    prefix: "/rpc",
  });

  if (matched) {
    return;
  }

  next();
});

app.listen(3000, () => console.log("Server listening on port 3000"));
