// doc: Components and surfaces, step 3 "Turn on generative UI", Angular tab, src/app/app.ts, verbatim.
import { Component } from "@angular/core";
import { CopilotChat } from "@copilotkit/angular";

@Component({
  selector: "app-root",
  imports: [CopilotChat],
  template: `<copilot-chat />`,
})
export class App {}
