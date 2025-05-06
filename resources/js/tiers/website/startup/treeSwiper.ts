/**
 * treeSwiper.vue Startup File
 *
 * @project Tala
 * @company Codendot <https://codendot.com>
 * @author Jawdat Sobh <jawdat@codendot.com>
 * @since Tuesday, May 6, 2025 at 08:35 AM GMT+3
 *
 */

import { createApp } from "@/lib/app"
import AppComponent from "../apps/treeSwiper.vue"
import bootstrap from "../bootstrap/treeSwiper"

const app = createApp("treeswiper", AppComponent)
bootstrap(app)
app.mount()
