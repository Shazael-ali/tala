/**
 * MenuManager.vue Startup File
 *
 * @project Startup
 * @company Codendot <https://codendot.com>
 * @author Jawdat Sobh <jawdat@codendot.com>
 * @since Tuesday, April 8, 2025 at 11:31 AM GMT+3
 *
 */

import { createApp } from "@/lib/app"
import AppComponent from "../apps/MenuManager.vue"
import bootstrap from "../bootstrap/MenuManager"

const app = createApp("menumanager", AppComponent)
bootstrap(app)
app.mount()
