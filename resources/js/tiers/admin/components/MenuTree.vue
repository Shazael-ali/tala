<script setup lang="ts">
import Icon from "@/components/Icon.vue";
import { tree2flat } from "@/lib/helper/array";
import type { MenuItem } from "@/types/models/mixed";
import { mdiArrowAll } from "@/lib/icons";
import type SortableJS from "sortablejs";
import { Sortable } from "sortablejs-vue3";
import { computed, nextTick, ref, watch } from "vue";
import { metadata } from "@/lib/metadata";

defineOptions({
  inheritAttrs: false,
});

type Action = "update" | "add" | "remove";

type Props = {
  items: Array<MenuItem>;
  parent?: MenuItem;
  level?: number;
  depth?: number;
  map?: { [id: string]: MenuItem };
};
const {
  items,
  parent = undefined,
  level = 1,
  depth = metadata()?.menuDepth ?? 3,
  map = undefined,
} = defineProps<Props>();

type Emits = {
  update: [items: Array<MenuItem>, parent?: MenuItem];
};
const emit = defineEmits<Emits>();

type Slots = {
  actions: (props: { item: MenuItem }) => void;
};
defineSlots<Slots>();

const data = computed(
  () =>
    map ??
    tree2flat(items).reduce((l, t) => {
      l[t.id] = t;
      return l;
    }, {})
);

const list = ref<Array<MenuItem>>(items);
const ver = ref<number>(0);

watch(
  () => items,
  (newItems) => {
    list.value = newItems;
    ver.value++;
  },
  { deep: true }
);

const options = {
  group: "nested",
  handle: ".handle",
  animation: 150,
  fallbackOnBody: true,
  swapThreshold: 0.65,
  multiDrag: true,
  selectedClass: "selected",
  swap: true,
  swapClass: "highlight",
  direction: "vertical",
};

const change = (event: SortableJS.SortableEvent, action: Action) => {
  const item = data.value[event.item.dataset.id];
  if (!Array.isArray(list.value)) {
    list.value = [];
  }
  if (action === "update") {
    list.value.splice(event.oldIndex, 1);
    nextTick(() => {
      list.value.splice(event.newIndex, 0, item);
      update();
    });
  } else if (action === "add") {
    list.value.splice(event.newIndex, 0, item);
  } else if (action === "remove") {
    list.value.splice(event.oldIndex, 1);
    update();
  }
  if (parent) {
    data.value[parent.id].children = list.value;
  }
};

const update = () => {
  emit("update", list.value, parent);
};
</script>
<template>
  <div class="sortable-wrapper">
    <Sortable
      :key="ver"
      :list="list"
      itemKey="id"
      v-bind="$attrs"
      :options="options"
      @update="(event) => change(event, 'update')"
      @add="(event) => change(event, 'add')"
      @remove="(event) => change(event, 'remove')"
    >
      <template #item="{ element, index, key }">
        <div class="mb-2" :data-id="element.id">
          <div class="item border rounded d-flex gap-3 align-items-center p-3">
            <div class="handle">
              <Icon :path="mdiArrowAll" />
            </div>
            <div
              :style="{
                background: `url(${
                  element.image?.url ?? ''
                }) no-repeat center #fff`,
                backgroundSize: 'cover',
                minWidth: '34px',
                height: '34px',
              }"
              class="border rounded"
            ></div>
            <a
              :href="element.url"
              target="_blank"
              v-html="
                element.locals.find((local) => local.language === 'en')?.label
              "
            ></a>
            <div class="actions ms-auto d-flex gap-2 align-items-center">
              <slot name="actions" :item="element"></slot>
            </div>
          </div>
          <template v-if="level < depth">
            <MenuTree
              :items="element.children"
              :parent="element"
              :level="level + 1"
              :depth="depth"
              :map="data"
              class="my-3 ms-3"
              @update="update"
            >
              <template v-for="(_, slot) in $slots" v-slot:[slot]="scope">
                <slot :name="slot" v-bind="{ ...scope }" />
              </template>
            </MenuTree>
          </template>
        </div>
      </template>
    </Sortable>
  </div>
</template>
<style lang="scss">
@import "@scss/bootstrap";

.sortable-wrapper {
  position: relative;

  .handle {
    cursor: move;
  }

  .sortable-ghost {
    background: none;

    > .item {
      border: 1px dashed $primary !important;
      background: rgba($primary, 0.3);
    }
  }
}
</style>
