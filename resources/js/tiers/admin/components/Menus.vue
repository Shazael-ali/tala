<script setup lang="ts">
import Crud from "@/modules/crud/components/Crud.vue";
import { FieldType, createFields, fetch } from "@/modules/crud/lib/crud";
import type { Menu } from "@/types/models/mixed";
import { shallowRef } from "vue";

type Props = {
	filter: any;
};
const { filter } = defineProps<Props>();

type slots = {
	actions: (props: { item: Menu }) => void;
};
defineSlots<slots>();

const crud = shallowRef<any>();

const fields = createFields(
	{
		type: FieldType.Number,
		name: "id",
		label: "ID",
		searchable: true,
		sortable: true,
		fitable: true,
	},
	{
		type: FieldType.String,
		name: "name",
		label: "Name",
		searchable: true,
		sortable: true,
	},
	{
		type: FieldType.Number,
		name: "created_at",
		label: "Creation Date",
		searchable: false,
		sortable: false,
		fitable: true,
	},
	{
		type: FieldType.Number,
		name: "updated_at",
		label: "Last Update",
		searchable: false,
		sortable: false,
		fitable: true,
	},
);

const refresh = () => {
	crud.value?.refresh?.();
};

defineExpose({ refresh });
</script>
<template>
	<Crud
		:permission="'menu'"
		ref="crud"
		:fields="fields"
		:fetch="fetch<Menu>('/menu', '', { filter })"
		order-by="-created_at"
	>
		<template #actions="{ item }">
			<slot
				name="actions"
				:item="item"
			></slot>
		</template>
		<template #created_atValue="{ item }">
			<pre class="m-0 p-0">{{ item.createdAt }}</pre>
		</template>
		<template #updated_atValue="{ item }">
			<pre class="m-0 p-0">{{ item.updatedAt }}</pre>
		</template>
	</Crud>
</template>
