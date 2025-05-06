/**
 * treeSpecies.vue Startup File
 *
 * @project Tala
 * @company Codendot <https://codendot.com>
 * @author Jawdat Sobh <jawdat@codendot.com>
 * @since Friday, May 2, 2025 at 11:36 AM GMT+3
 *
 */

import { createApp } from "@/lib/app"
import AppComponent from "../apps/treeSpecies.vue"
import bootstrap from "../bootstrap/treeSpecies"

const app = createApp("treespecies", AppComponent)
bootstrap(app)
app.mount()
