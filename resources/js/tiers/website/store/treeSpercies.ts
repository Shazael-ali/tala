import { api } from "@/lib/api"
import { defineStore } from "@node_modules/pinia/dist/pinia"
import { computed, onMounted, ref, shallowRef, watch } from "vue"
import { language } from "../../../lib/metadata"
import { serialize } from "@/lib/helper/object"
import { mdiTurkey } from "@/lib/icons"

interface Category {
	id: number
	name: string
	parent: number | null
}

export const usetreeSpeciesStore = defineStore("treeSpecies", () => {
	const treeSpecies = ref<Category[]>([])
	const combinationCategories = shallowRef<{ [parentId: number]: number[] }>({})
	const contents = shallowRef<any[]>([])
	const keyword = ref<string>("")
	const page = ref<number>(1)
	const perPage = ref<number>(6)
	const pages = ref<number>(0)
	const total = ref<number>(0)
	const isLoading = ref(true)
	function fetchTreeSpeciesCategories() {
		api()
			.get("tree-species/get-all-categories")
			.then((res: any) => {
				treeSpecies.value = Object.values(res.data).map((category: any) => ({
					id: category.id,
					name:
						language() == "en"
							? category.locals[0].title
							: category.locals[1].title,
					parent: category.parent_id || null,
				}))
			})
			.catch((error) => {
				console.error("Error fetching categories:", error)
			})
	}
	const nestedCategories = computed(() => {
		const categoryMap: { [key: number]: Category & { children: Category[] } } =
			{}

		treeSpecies.value.forEach((category) => {
			categoryMap[category.id] = { ...category, children: [] }
		})

		const rootCategories: (Category & { children: Category[] })[] = []

		treeSpecies.value.forEach((category) => {
			if (category.parent && categoryMap[category.parent]) {
				categoryMap[category.parent].children.push(categoryMap[category.id])
			} else {
				rootCategories.push(categoryMap[category.id])
			}
		})

		return rootCategories
	})

	const selectCombinationCategories = (categories: {
		[parentId: number]: number[]
	}) => {
		combinationCategories.value = categories
		reset()
		search()
	}

	const setKeyword = (value: string) => {
		keyword.value = value
		reset()
		search()
	}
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

		if (combinationCategories.value) {
			console.log(JSON.stringify(combinationCategories.value))
			params.push(serialize(combinationCategories.value, "csid"))
		}

		api()
			.get(`/tree-species/get-trees?${params.join("&")}`)
			.then(({ data, header }: any) => {
				total.value = parseInt(header("x-pagination-total-count")) ?? 0
				page.value = parseInt(header("x-pagination-current-page")) ?? 1
				perPage.value = parseInt(header("x-pagination-per-page")) ?? 1
				pages.value = parseInt(header("x-pagination-page-count")) ?? 0

				contents.value = [...contents.value, ...data]
				isLoading.value = false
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

	const reset = () => {
		contents.value = []
		page.value = 1
	}
	onMounted(() => {
		fetchTreeSpeciesCategories()
		search()
	})

	return {
		loadMore,
		treeSpecies,
		nestedCategories,
		setKeyword,
		fetchTreeSpeciesCategories,
		contents,
		isLoading,
		selectCombinationCategories,
		page,
		pages,
	}
})
