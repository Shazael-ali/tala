<script setup lang="ts">
import Button from "@/modules/bootstrap/components/Button.vue";
import { nextTick, onMounted, ref } from "vue";

defineOptions({
	inheritAttrs: false,
});

type Slots = {
	default: any;
	toggler(props: { open: () => void }): any;
	content(props: { element: (el: any) => void; closed: () => void }): any;
};
defineSlots<Slots>();

type Emits = {
	open: any;
	close: any;
};
const emit = defineEmits<Emits>();

const elementRef = ref<any>(null);
const opened = ref<boolean>(false);

const open = () => {
	opened.value = true;
	nextTick(() => {
		setTimeout(() => {
			elementRef.value?.open?.();
			nextTick(() => {
				elementRef.value?.update?.();
				nextTick(() => {
					emit("open");
				});
			});
		}, 100);
	});
};

const elementRefHandler = (el: any) => {
	elementRef.value = el;
};

const closed = () => {
	opened.value = false;
	emit("close");
};

defineExpose({ open });
</script>
<template>
  <slot
      name="toggler"
      :open="open"
  >
    <Button
        @click="open"
        v-bind="$attrs"
    >
      <slot></slot>
    </Button>
  </slot>
  <template v-if="opened">
    <slot
        name="content"
        :element="elementRefHandler"
        :closed="closed"
    ></slot>
  </template>
</template>
