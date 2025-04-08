<script setup lang="ts">
import Icon from "@/components/Icon.vue";
import Ref from "@/components/Ref.vue";
import Search from "@/components/Search.vue";
import { api } from "@/lib/api";
import { tree2flat } from "@/lib/helper/array";
import { createIds } from "@/lib/helper/strings";
import { translate } from "@/lib/metadata";
import Button from "@/modules/bootstrap/components/Button.vue";
import ListGroup from "@/modules/bootstrap/components/ListGroup.vue";
import ListGroupItem from "@/modules/bootstrap/components/ListGroupItem.vue";
import Modal from "@/modules/bootstrap/components/Modal.vue";
import { confirm } from "@/modules/bootstrap/lib/confirm";
import { successToast, warningToast } from "@/modules/bootstrap/lib/toast";
import StringInput from "@/modules/form/components/StringInput.vue";
import TextInput from "@/modules/form/components/TextInput.vue";
import ToggleInput from "@/modules/form/components/ToggleInput.vue";
import Locals from "@/modules/form/components/helper/Locals.vue";
import ModalForm from "@/modules/form/components/helper/ModalForm.vue";
import type { Field } from "@/modules/form/lib/field";
import { Model } from "@/modules/form/lib/model";
import { RequiredRule } from "@/modules/form/rules/required";
import { StringRule } from "@/modules/form/rules/string";
import type { DataList } from "@/modules/form/types";
import ImageInput from "@/modules/upload/components/form/ImageInput.vue";
import type { Content, Category } from "@/types/models/cms";
import type { Menu } from "@/types/models/mixed";
import type { MenuItem as MenuItemType } from "@/types/models/mixed";
import {
	mdiBackupRestore,
	mdiClose,
	mdiContentDuplicate,
	mdiPencil,
	mdiPlusThick,
	mdiRouterNetworkWireless,
} from "@/lib/icons";
import { ShallowRef, computed, nextTick, ref, shallowRef } from "vue";
import MenuTree from "../components/MenuTree.vue";
import Menus from "../components/Menus.vue";

const crud = shallowRef<any>();
const manageModal = shallowRef<any>();
const manageMenu = shallowRef<Menu>();
const restoreModal = shallowRef<any>();
const restoreMenu = shallowRef<Menu>();
const manageItemModal = shallowRef<any>();
const items = ref<any>();
const saving = ref<boolean>(false);

class MenuItemLocal extends Model {
	get language(): Field {
		return this.field("language", "Language", this.initData?.language ?? "en");
	}

	get label(): Field {
		return this.field("label", "Label", this.initData?.label ?? "");
	}

	get rules(): any[] {
		return [
			[[this.label], StringRule],
			[[this.label], RequiredRule],
		];
	}
}

class MenuItem extends Model {
	get id(): Field {
		return this.field("id", "ID", this.initData?.id ?? createIds("menu"));
	}

	get type(): Field {
		return this.field("type", "Type", this.initData?.type ?? "custom");
	}

	get url(): Field {
		return this.field("url", "Url", this.initData?.url ?? "");
	}

	get tab(): Field {
		return this.field("tab", "Open in New Tab", this.initData?.tab ?? 0);
	}

	get image(): Field {
		return this.field("image", "Image", this.initData?.image ?? null);
	}

	get classes(): Field {
		return this.field("classes", "Classes", this.initData?.classes ?? "");
	}

	get locals(): MenuItemLocal[] {
		return this.hasLocals((initData: DataList) => new MenuItemLocal(initData));
	}

	get rules(): any[] {
		return [
			[[this.url], StringRule],
			[[this.url], RequiredRule],
		];
	}
}

const backup = (item: Menu) => {
	api()
		.post("/menu/backup", { name: item.name })
		.then(({ data }: any) => {
			if (data) {
				successToast(`Backup ${item.name} successfully`);
			} else {
				warningToast(`Backup ${item.name} failed`);
			}
		});
};

const backups = (item: Menu) => {
	restoreMenu.value = item;
	nextTick(() => {
		restoreModal.value?.open?.();
	});
};

const restore = (item: Menu) => {
	api()
		.post("/menu/restore", { name: item.name, id: item.id })
		.then(({ data }: any) => {
			if (data) {
				successToast(`Restore ${item.name} successfully`);
			} else {
				warningToast(`Restore ${item.name} failed`);
			}
		});
};

const endRestore = () => {
	restoreMenu.value = undefined;
};

const manage = (item: Menu) => {
	manageMenu.value = item;
	items.value = item.attrs?.menu ?? [];
	nextTick(() => {
		manageModal.value?.open?.();
	});
};

const endManage = () => {
	manageMenu.value = undefined;
	items.value = undefined;
	crud.value?.refresh?.();
};

type MenuResource = {
	title: string;
	type: string;
	path: string;
	expand: string;
	label: (row: any) => string;
	keyword: any;
	filter: (item: any) => string;
	items: any;
	select: <T = any>(item: Required<T>) => MenuItemType;
};

const resources: Array<MenuResource> = [
	{
		title: "CMS Contents",
		type: "cms-content",
		path: "/contents",
		expand: "local,locals",
		label: (row: Content) => `${row.local?.title}`,
		keyword: ref<string>(""),
		filter: (item: MenuResource) =>
			item.keyword.value
				? `&filter[or][0][title][like]=${item.keyword.value}&filter[or][1][excerpt][like]=${item.keyword.value}&filter[or][2][plain_text][like]=${item.keyword.value}`
				: "",
		items: shallowRef<Content>(),
		select: <Content>(row) => ({
			id: createIds("menu"),
			url: row.url,
			type: "cms-content",
			tab: 0,
			image: row.attrs?.image ?? null,
			classes: "",
			locals: row.locals?.map?.((local) => ({
				language: local.language,
				label: local.title,
			})),
		}),
	},
    {
		title: "CMS Categories",
		type: "cms-category",
		path: "/categories",
		expand: "local,locals",
		label: (row: Category) => `${row.local?.title}`,
		keyword: ref<string>(""),
		filter: (item: MenuResource) =>
			item.keyword.value
				? `&filter[or][0][title][like]=${item.keyword.value}&filter[or][1][excerpt][like]=${item.keyword.value}`
				: "",
		items: shallowRef<Category>(),
		select: <Category>(row) => ({
			id: createIds("menu"),
			url: row.url,
			type: "cms-category",
			tab: 0,
			image: row.attrs?.image ?? null,
			classes: "",
			locals: row.locals?.map?.((local) => ({
				language: local.language,
				label: local.title,
			})),
		}),
	},
];

const searchData = (resource: MenuResource) => {
	if (resource.keyword.value) {
		api()
			.get(
				`${resource.path}?expand=${resource.expand}${resource.filter(
					resource,
				)}&page=1&per-page=10`,
			)
			.then(({ data }: any) => {
				resource.items.value = data;
			});
	} else {
		resource.items.value = undefined;
	}
};

const clearData = (resource: MenuResource) => {
	resource.keyword.value = "";
	resource.items.value = undefined;
};

const addToMenu = (item: any) => {
	items.value.push({ ...item, children: [] });
	save();
};

const mapData = computed(() =>
	tree2flat(items.value).reduce((l, t: any) => {
		l[t.id] = t;
		return l;
	}, {}),
);

let xhrReq: any = null;
const save = () => {
	if (manageMenu.value) {
		if (xhrReq) {
			xhrReq.abort();
		}
		saving.value = true;
		api()
			.put(
				`/menu/${manageMenu.value.id}`,
				{ attrs: { menu: [...items.value] } },
				{
					request(xhr: any) {
						xhrReq = xhr;
					},
				},
			)
			.finally(() => {
				xhrReq = null;
				saving.value = false;
			});
	}
};

const updateItems = (list) => {
	items.value = list;
	save();
};

const manageItem = (data: any = {}) => {
	manageItemModal.value?.open?.(data);
};

const saveItem = (model: MenuItem, done: (onlyStop?: boolean) => void) => {
	const id = model.id.value;
	const data = model.data;
	if (Object.hasOwn(mapData.value, id)) {
		Object.keys(data).forEach((prop: string) => {
			mapData.value[id][prop] = data[prop];
		});
		save();
	} else {
		addToMenu(data);
	}
	done();
};

const removeItem = (data: any) => {
	confirm("Remove Menu Item").then((confirmed) => {
		if (confirmed) {
			recursiveRemove(
				items.value,
				(list: Array<any>, item: any, index: number) => {
					if (item.id === data.id) {
						list.splice(index, 1);
						return true;
					}
					return item.children;
				},
			);
			save();
		}
	});
};

const recursiveRemove = (
	data: Array<any>,
	cb: (data: Array<any>, item: any, index: number) => Array<any> | true,
) => {
	data.forEach((item, index) => {
		const children = cb(data, item, index);
		if (Array.isArray(children) && children.length > 0) {
			recursiveRemove(children, cb);
		}
	});
};
</script>

<template>
	<Menus
		ref="crud"
		:filter="{ backup: 0 }"
	>
		<template #actions="{ item }">
			<Button
				@click="backup(item)"
			>
				<Icon :path="mdiContentDuplicate" />
				{{ translate('Backup') }}
			</Button>
			<Button
				@click="backups(item)"
			>
				<Icon :path="mdiBackupRestore" />
				{{ translate('Restore') }}
			</Button>
			<Button
				@click="manage(item)"
			>
				<Icon :path="mdiPencil" />
				{{ translate('Manage') }}
			</Button>
		</template>
	</Menus>
	<Modal
		v-if="restoreMenu"
		ref="restoreModal"
		size="xl"
		@closed="endRestore"
		title="Backup Versions"
	>
		<Menus :filter="{ backup: 1, name: restoreMenu.name }">

			<template #actions="{ item }">
				<Button @click="restore(item)">
					<Icon :path="mdiContentDuplicate" />
					{{ translate('Restore') }}
				</Button>
			</template>
		</Menus>
	</Modal>
	<Modal
		v-if="manageMenu"
		ref="manageModal"
		size="xl"
		@close="endManage"
	>

		<template #title>
			<h5 class="modal-title d-flex gap-3 align-items-center">
				<span>
					Manage Menu Items
				</span>
				<template v-if="saving">
					<small class="text-muted">Saving...</small>
				</template>
			</h5>
		</template>
		<div class="row">
			<div class="col-md-5">

				<template
					v-for="res in resources"
					:key="res.type"
				>
					<div class="card mb-4">
						<div class="card-header">
							<h5 class="m-0 p-0">{{ res.title }}</h5>
						</div>
						<div class="card-header">
							<Search
								v-model="res.keyword.value"
								@search="searchData(res)"
								@clear="clearData(res)"
							></Search>
						</div>
						<template v-if="Array.isArray(res.items.value)">
							<template v-if="res.items.value.length > 0">
								<div style="max-height:300px;overflow-y:auto;overflow-x:hidden;">
									<ListGroup
										flush
										type="actions"
									>
										<template
											v-for="item in res.items.value"
											:key="item.id"
										>
											<ListGroupItem
												v-html="res.label(item)"
												@click.prevent="addToMenu(res.select(item))"
											/>
										</template>
									</ListGroup>
								</div>
							</template>

							<template v-else>
								<div class="card-body">
									<div class="py-1 text-muted">
										No data for keyword <span class="text-primary">{{ res.keyword }}</span>
									</div>
								</div>
							</template>
						</template>

						<template v-else>
							<div class="card-body">
								<div class="py-1 text-muted">There are no items</div>
							</div>
						</template>
					</div>
				</template>
				<Button @click="manageItem({ type: 'custom' })">
					<Icon :path="mdiPlusThick" /> Add Custom Link
				</Button>
			</div>
			<div class="col-md-7">

				<template v-if="items">
					<MenuTree
						:items="items"
						:map="mapData"
						@update="updateItems"
					>
						<template #actions="{ item }">
							<Button
								@click="manageItem(item)"
								size="sm"
							>
								<Icon :path="mdiPencil" />
							</Button>
							<Button
								@click="removeItem(item)"
								size="sm"
							>
								<Icon :path="mdiClose" />
							</Button>
						</template>
					</MenuTree>
				</template>
			</div>
		</div>
	</Modal>
	<ModalForm
		ref="manageItemModal"
		:model-class="MenuItem"
		name="Menu Item"
		@save="saveItem"
	>

		<template #="{ model }">
			<div class="mb-4">
				<ImageInput
					:field="model.image"
					crop
					:aspect-ratio="1"
				/>
			</div>
			<Locals :models="model.locals">
				<template #="{ model }">
					<div class="mb-4">
						<StringInput :field="model.getField('label')" />
					</div>
				</template>
			</Locals>
			<div class="mb-4">
				<TextInput :field="model.url" />
			</div>
			<div class="mb-4">
				<ToggleInput
					:field="model.tab"
					:true-value="1"
					:false-value="0"
				/>
			</div>
			<div class="mb-4">
				<StringInput :field="model.classes" />
			</div>
		</template>
	</ModalForm>
</template>
