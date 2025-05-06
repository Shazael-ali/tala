import { api } from "@/lib/api"
import { defineStore } from "@node_modules/pinia/dist/pinia"
import { onMounted, ref, shallowRef } from "vue"
import { language } from "../../../lib/metadata"

interface Category {
	id: number
	name: string
	parent: number | null
}

export const usetreeSpeciesStore = defineStore("treeSpecies", () => {
	const treeSpecies = shallowRef<Category[]>([])
	const contents = shallowRef<any[]>([])
	const keyword = ref<string>("")
	const page = ref<number>(1)
	const perPage = ref<number>(3)
	const pages = ref<number>(0)
	const total = ref<number>(0)
	function getCategories() {
		api()
			.get("tree-species/get-all-categories")
			.then((res: any) => {
				treeSpecies.value = Object.values(res.data).map((category: any) => ({
					id: category.id,

					name:
						language() == "en"
							? category.locals[0].title
							: category.locals[1].title,
					parent: category.parent_id,
				}))
			})
	}
	// function getTreespecies() {
	// 	api()
	// 		.get("tree-species/get-trees")
	// 		.then((res: any) => {
	// 			console.log(res.data)
	// 		})
	// }
	console.log(treeSpecies.value)

	let xhr: any = null
	const search = () => {
		if (xhr) {
			xhr.abort()
		}
		const params: string[] = [
			"expand=locals",
			`page=${page.value}`,
			`per-page=${perPage.value}`,
		]

		if (keyword.value.trim()) {
			params.push(`keyword=${keyword.value.trim()}`)
		}
		api()
			.get(`/tree-species/get-trees?${params.join("&")}`)
			.then(({ data, header }: any) => {
				total.value = parseInt(header("x-pagination-total-count")) ?? 0
				page.value = parseInt(header("x-pagination-current-page")) ?? 1
				perPage.value = parseInt(header("x-pagination-per-page")) ?? 1
				pages.value = parseInt(header("x-pagination-page-count")) ?? 0
				contents.value = [...contents.value, ...data]
			})
			.catch((error) => {
				console.error("API request error:", error)
			})
			.finally(() => {
				xhr = null
			})
	}
	const loadMore = () => {
		if (page.value < pages.value) {
			page.value++
			search()
		}
	}

	onMounted(() => {
		getCategories()
		search()
	})

	return {
		loadMore,
		treeSpecies,
		getCategories,
		contents,
	}
})
