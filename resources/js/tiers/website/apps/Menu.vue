<script setup lang="ts">
import Icon from "@/components/Icon.vue";
import Var from "@/components/Var.vue";
import { language, languages, metadata, translate } from "@/lib/metadata";
import Offcanvas from "@/modules/bootstrap/components/Offcanvas.vue";
import ToggleButton from "@/modules/bootstrap/components/ToggleButton.vue";
import type { MenuItem } from "@/types/models/mixed";
import { vAutoAnimate } from "@formkit/auto-animate/vue";
import { mdiChevronDown, mdiChevronUp, mdiMenu } from "@/lib/icons";
import { reactive } from "vue";

type Props = {
    items: Array<MenuItem>;
};
const { items } = defineProps<Props>();

const isMobile = metadata()?.isMobile;
const langs = languages();

const active = reactive<{ 1?: MenuItem; 2?: MenuItem }>({
    1: undefined,
    2: undefined,
});

const findLocal = (locals: any[]) => {
    return locals.find((item) => item.language === language()) ?? locals.at(0);
};

const open = (item: MenuItem, level: number) => {
    if (item.children?.length) {
        if (active[level]?.id !== item.id) {
            active[level] = item;
        } else {
            active[level] = undefined;
        }
    } else {
        document.location.href = item.url;
    }
};

const getClasses = (item: MenuItem) => {
    const c: any = {};
    item.classes
        ?.split?.(" ")
        ?.map?.((x) => x.trim())
        ?.filter((x) => x)
        ?.forEach?.((n: string) => {
            c[n] = true;
        });
    return c;
};
</script>

<template>
    <ToggleButton ref="toggler">
        <template #toggler="{ open }">
            <a
                href="#"
                class="side-toggler-link"
                @click.prevent.stop="open"
            >
                <Icon :path="mdiMenu" /> 
            </a>
        </template>

        <template #content="{ element, closed }">
            <Teleport to="body">
                <Offcanvas
                    :ref="element"
                    :title="''"
                    backdrop
                    scroll
                    :placement="language() === 'ar' ? 'end' : 'start'"
                    @closed="closed"
                    class="side-menu"
                    no-padding
                >
                    <div class=" d-flex flex-column h-100">
                        <div class="level level-1">
                            <template
                                v-for="item in items"
                                :key="item.id"
                            >
                                <Var
                                    name="local"
                                    :value="findLocal(item.locals)"
                                >
                                    <template #="{ local }">
                                        <div
                                            class="item item-1"
                                            v-auto-animate
                                        >
                                            <a
                                                href="#"
                                                @click.prevent="open(item, 1)"
                                                class="link link-1"
                                                :class="{ active: active[1]?.id === item.id, ...(getClasses(item)) }"
                                            >
                                                {{ local.label }}
                                                <Icon
                                                    v-if="item.children?.length"
                                                    :path="active[1]?.id === item.id ? mdiChevronUp : mdiChevronDown"
                                                />
                                            </a>
                                            <template v-if="active[1]?.id === item.id && item.children?.length">
                                                <div class="level level-2">
                                                    <template
                                                        v-for="item2 in item.children"
                                                        :key="item2.id"
                                                    >
                                                        <Var
                                                            name="local2"
                                                            :value="findLocal(item2.locals)"
                                                        >
                                                            <template #="{ local2 }">
                                                                <div
                                                                    class="item item-2"
                                                                    v-auto-animate
                                                                >
                                                                    <a
                                                                        href="#"
                                                                        @click.prevent="open(item2, 2)"
                                                                        class="link link-2"
                                                                        :class="{ active: active[2]?.id === item2.id, ...(getClasses(item2)) }"
                                                                    >
                                                                        {{ local2.label }}
                                                                        <Icon
                                                                            v-if="item2.children?.length"
                                                                            :path="active[2]?.id === item2.id ? mdiChevronUp : mdiChevronDown"
                                                                        />
                                                                    </a>
                                                                    <template
                                                                        v-if="active[2]?.id === item2.id && item2.children?.length"
                                                                    >
                                                                        <div class="level level-3">
                                                                            <template
                                                                                v-for="item3 in item2.children"
                                                                                :key="item3.id"
                                                                            >
                                                                                <Var
                                                                                    name="local3"
                                                                                    :value="findLocal(item3.locals)"
                                                                                >
                                                                                    <template #="{ local3 }">
                                                                                        <div
                                                                                            class="item item-3"
                                                                                            v-auto-animate
                                                                                        >
                                                                                            <a
                                                                                                href="#"
                                                                                                @click.prevent="open(item3, 3)"
                                                                                                class="link link-3"
                                                                                                :class="{ ...(getClasses(item3)) }"
                                                                                            >
                                                                                                {{ local3.label }}
                                                                                            </a>
                                                                                        </div>
                                                                                    </template>
                                                                                </Var>
                                                                            </template>
                                                                        </div>
                                                                    </template>
                                                                </div>
                                                            </template>
                                                        </Var>
                                                    </template>
                                                </div>
                                            </template>
                                        </div>
                                    </template>
                                </Var>
                            </template>
                        </div>
                    </div>
                </Offcanvas>
            </Teleport>
        </template>
    </ToggleButton>
</template>

<style lang="scss">
@import "@scss/bootstrap";

.side-toggler-link {
    position: relative;
    z-index: 10;
    border-radius: 50%;
    height: 60px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    color: $info;
    text-decoration: none;
    font-size: 16px;
    font-weight: 500;

    .lbl {
        @include xs {
            display: none;
        }
    }
}

.side-menu {
    background: $white;
    // --bs-offcanvas-zindex: 2000000001 !important;

    .level {
        position: relative;
        display: flex;
        flex-direction: column;

        .item {

            .link {
                text-decoration: none;
                color: $info;
                min-height: 60px;
                display: flex;
                flex-direction: row;
                align-items: center;
                justify-content: space-between;
                flex-wrap: wrap;
                padding: 0 20px;
                font-size: 18px;
                font-weight: 500;
                // border-bottom: 1px solid $border;
            }

            &.active {
                >.link {
                    color: $primary;
                }
            }
        }

        &.level-1 {
            padding-bottom: 50px;
        }

        &.level-2 {

            >.item {

                >.link {
                    padding-left: 40px;

                    @include ar {
                        padding-left: 20px;
                        padding-right: 40px;
                    }
                }
            }
        }

        &.level-3 {

            >.item {
                >.link {
                    padding-left: 60px;

                    @include ar {
                        padding-left: 20px;
                        padding-right: 60px;
                    }
                }
            }
        }
    }

    .actions {
        margin-top: auto;
        min-height: 60px;
        background: $gray;
        display: flex;
        flex-direction: row;
        justify-content: center;
        align-items: center;
        gap: 30px;

        .link {
            text-decoration: none;
            color: rgba($info, 0.7);
            transition: all 0.25s ease;
            font-weight: 700;
            font-size: 20px;

            &:hover {
                color: $info;
            }
        }
    }
}
</style>
