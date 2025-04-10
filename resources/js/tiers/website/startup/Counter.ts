/**
 * Counter.vue Startup File
 *
 * @project Startup
 * @company Codendot <https://codendot.com>
 * @author Jawdat Sobh <jawdat@codendot.com>
 * @since Wednesday, April 9, 2025 at 04:34 PM GMT+3
 *
 */

import { createApp } from "@/lib/app"
import AppComponent from "../apps/Counter.vue"
import bootstrap from "../bootstrap/Counter"

const app = createApp("counter", AppComponent)
bootstrap(app)
app.mount()
