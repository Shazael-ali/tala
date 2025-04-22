/**
 * ContactUs.vue Startup File
 *
 * @project Startup
 * @company Codendot <https://codendot.com>
 * @author Jawdat Sobh <jawdat@codendot.com>
 * @since Thursday, April 17, 2025 at 11:41 AM GMT+3
 *
 */

import { createApp } from "@/lib/app"
import AppComponent from "../apps/ContactUs.vue"
import bootstrap from "../bootstrap/ContactUs"

const app = createApp("contactus", AppComponent)
bootstrap(app)
app.mount()
