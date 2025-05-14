/**
 * ].ts Common Script File
 *
 * @project Tala
 * @company Codendot <https://codendot.com>
 * @author Jawdat Sobh <jawdat@codendot.com>
 * @since Wednesday, May 14, 2025 at 02:33 PM GMT+3
 *
 */

import "@scss/tiers/]/].scss";
import "@/native";

(() => {

	function main()
	{
		// TODO...
	}

	document.addEventListener("readystatechange", async (event: any) => {
		if (event.target.readyState === 'complete') {
			(await import("@/modules/theme"))?.initTheme?.()
			main()
		}
	})

})()