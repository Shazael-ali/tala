/**
 * partners.vue Startup File
 *
 * @project Startup
 * @company Codendot <https://codendot.com>
 * @author Jawdat Sobh <jawdat@codendot.com>
 * @since Saturday, April 12, 2025 at 03:47 PM GMT+3
 *
 */

import { createApp } from "@/lib/app"
import AppComponent from "../apps/partners.vue"
import bootstrap from "../bootstrap/partners"

const app = createApp("partners", AppComponent)
bootstrap(app)
app.mount()
