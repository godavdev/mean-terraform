import { implement } from "@orpc/server";
import { contract } from "@repo/contracts";
import { prisma } from "./prisma.ts";

const impl = implement(contract);

export const router = impl.router({
  posts: {
    create: impl.posts.create.handler(
      async ({ input }) => await prisma.post.create({ data: input })
    ),
    delete: impl.posts.delete.handler(
      async ({ input }) => await prisma.post.delete({ where: { id: input.id } })
    ),
    list: impl.posts.list.handler(async () => await prisma.post.findMany()),
  },
});
