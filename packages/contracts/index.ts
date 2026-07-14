import { oc } from "@orpc/contract";
import z from "zod";

export const postSchema = z.object({
  author: z.string().min(1),
  content: z.string().min(1),
  id: z.string().min(1),
  title: z.string().min(1),
});

const createPostContract = oc
  .input(postSchema.omit({ id: true }))
  .output(postSchema);

const listPostsContract = oc.output(z.array(postSchema));

const deletePostContract = oc
  .input(postSchema.pick({ id: true }))
  .output(postSchema);

export const contract = {
  posts: {
    create: createPostContract,
    delete: deletePostContract,
    list: listPostsContract,
  },
};
