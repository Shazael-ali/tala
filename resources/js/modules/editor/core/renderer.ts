import * as list from "@/modules/editor/views"
import { tunes } from "./tunes"

export type Content = {
	time: string
	version: string
	blocks: any[]
}

export function render(content: Content, showMore: number) {
	if (!content?.blocks?.length) {
		return ""
	}

	const blocksToShow = showMore <= 0 ? content.blocks.length : showMore

	const out: string[] = []
	// Render only the visible blocks
	for (let index = 0; index < blocksToShow; index++) {
		const item = content.blocks[index]
		if (Object.hasOwn(list, item.type)) {
			const cls = list[item.type].default
			const block = new cls(item)
			out.push(`
                <div id="${block.id}" class="block block-${
				item.type
			} ${block.classes.join(" ")} my-1">
                    ${tunes(block.render(), item)}
                </div>
            `)
		}
	}

	return out.join("") ?? ""
}
