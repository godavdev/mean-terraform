import { Component, inject, resource, signal } from "@angular/core";
import { FormField, FormRoot, form } from "@angular/forms/signals";
import { ORPC } from "./orpc";

@Component({
  imports: [FormField, FormRoot],
  selector: "app-root",
  templateUrl: "./app.html",
})
export class App {
  private readonly orpc = inject(ORPC);

  readonly model = signal({ author: "", content: "", title: "" });
  readonly postForm = form(this.model);
  readonly postsResource = resource({
    loader: () => this.orpc.posts.list(),
  });

  async submit() {
    const { title, author, content } = this.model();
    if (!(title && author && content)) {
      return;
    }

    await this.orpc.posts.create({ author, content, title });
    this.model.set({ author: "", content: "", title: "" });
    this.postsResource.reload();
  }
}
