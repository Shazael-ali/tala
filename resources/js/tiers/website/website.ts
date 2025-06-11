/**
 * website.ts Common Script File
 *
 * @project yii2
 * @company Codendot <https://codendot.com>
 * @author Jawdat Sobh <jawdat@codendot.com>
 * @since Monday, July 10, 2023 at 11:49 AM GMT+3
 *
 */

import "@scss/tiers/website/website.scss"
import "@/native"
;(() => {
	function main() {
		// TODO...
	}

	document.addEventListener("readystatechange", async (event: any) => {
		if (event.target.readyState === "complete") {
			// (await import("@/modules/theme"))?.initTheme?.()
			main()

			const header = document.querySelector(".header-wrapper")
			console.log("header", header)

			const handleScroll = () => {
				if (header) {
					if (window.scrollY > 20) {
						header.classList.add("scrolled")
						console.log("header", "scrolled")
					} else {
						header.classList.remove("scrolled")
					}
				}
			}

			handleScroll()
			window.addEventListener("scroll", handleScroll)
		}
	})
})()
