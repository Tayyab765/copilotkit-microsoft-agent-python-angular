// ADDED: the Standard catalog page shows no chat; this is the main page's src/app/app.ts (step 3), unchanged.
import { Component } from "@angular/core";
import { CopilotChat } from "@copilotkit/angular";

@Component({
  selector: "app-root",
  imports: [CopilotChat],
  template: `<copilot-chat />`,
})
export class App {}
