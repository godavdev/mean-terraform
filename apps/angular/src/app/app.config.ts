import {
  type ApplicationConfig,
  provideBrowserGlobalErrorListeners,
} from "@angular/core";

import { provideORPC } from "./orpc";

export const appConfig: ApplicationConfig = {
  providers: [provideBrowserGlobalErrorListeners(), ...provideORPC()],
};
