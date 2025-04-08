<script setup lang="ts" generic="S extends string = string,V extends any = any">
import { computed, ref, watch } from "vue";

type Props = {
    name: S;
    value: Promise<V> | V;
    loadName?: false | string;
};
const { name, value, loadName = false } = defineProps<Props>();

type Emits = {
    load: [name: string, value: V];
};
const emit = defineEmits<Emits>();

const v = ref<"#notResolvedYet#" | V>("#notResolvedYet#");

watch(
    () => value,
    () => {
        setValue();
    },
    { deep: true },
);

const isPromise = (obj: any): boolean => {
    return !!obj && typeof obj.then === "function";
}

const setValue = () => {
    if (isPromise(value)) {
        (value as any).then((data: any) => {
            v.value = data;
            emit("load", loadName || name, v as any);
        });
    } else {
        v.value = value as any;
        emit("load", loadName || name, v as any);
    }
};

type Slots = {
    default: (props: { [name in S]: V }) => void;
};

const slots = defineSlots<Slots>();

const bind = computed(() => {
    return { [(`${name}`)]: (v.value as V) }
})

setValue();
</script>
<template>
    <template v-if="v !== '#notResolvedYet#'">
        <slot
            name="default"
            v-bind="(bind as any)"
        ></slot>
    </template>
</template>
