/**
 * Toogle.vue Startup File
 *
 * @project Startup
 * @company Codendot <https://codendot.com>
 * @author Jawdat Sobh <jawdat@codendot.com>
 * @since Tuesday, April 8, 2025 at 11:40 AM GMT+3
 *
 */

import { createApp } from "@/lib/app"
import AppComponent from "../apps/Toogle.vue"
import bootstrap from "../bootstrap/Toogle"

const app = createApp("toogle", AppComponent)
bootstrap(app)
app.mount()
