/**
 * Content.vue Startup File
 *
 * @project Startup
 * @company Codendot <https://codendot.com>
 * @author Jawdat Sobh <jawdat@codendot.com>
 * @since Tuesday, April 8, 2025 at 11:31 AM GMT+3
 *
 */

import { createApp } from "@/lib/app"
import AppComponent from "../apps/Content.vue"
import bootstrap from "../bootstrap/Content"

const app = createApp("content", AppComponent)
bootstrap(app)
app.mount()
