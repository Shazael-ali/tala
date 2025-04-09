/**
 * MenuElement.vue Startup File
 *
 * @project Startup
 * @company Codendot <https://codendot.com>
 * @author Jawdat Sobh <jawdat@codendot.com>
 * @since Tuesday, April 8, 2025 at 02:58 PM GMT+3
 *
 */

import { createApp } from "@/lib/app"
import AppComponent from "../apps/MenuElement.vue"
import bootstrap from "../bootstrap/MenuElement"

const app = createApp("menuelement", AppComponent)
bootstrap(app)
app.mount()
