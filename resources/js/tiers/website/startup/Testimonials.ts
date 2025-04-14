/**
 * Testimonials.vue Startup File
 *
 * @project Startup
 * @company Codendot <https://codendot.com>
 * @author Jawdat Sobh <jawdat@codendot.com>
 * @since Friday, April 11, 2025 at 03:04 PM GMT+3
 *
 */

import { createApp } from "@/lib/app"
import AppComponent from "../apps/Testimonials.vue"
import bootstrap from "../bootstrap/Testimonials"

const app = createApp("testimonials", AppComponent)
bootstrap(app)
app.mount()
