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
		// document.querySelectorAll(".scroll-btn").forEach((button) => {
		// 	button.addEventListener("click", function () {
		// 		const targetId = this.getAttribute("data-target")
		// 		const targetElement = document.getElementById(targetId)
		// 		if (targetElement) {
		// 			targetElement.scrollIntoView({
		// 				behavior: "smooth",
		// 				block: "center",
		// 			})
		// 			// add flash
		// 			targetElement.classList.add("flash-highlight")
		// 			setTimeout(() => {
		// 				targetElement.classList.remove("flash-highlight")
		// 			}, 2000)
		// 		}
		// 	})
		// })
	}

	document.addEventListener("readystatechange", async (event: any) => {
		if (event.target.readyState === "complete") {
			// (await import("@/modules/theme"))?.initTheme?.()
			main()
		}
	})
})()
