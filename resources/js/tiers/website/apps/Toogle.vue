<script setup lang="ts">
import Icon from '@/components/Icon.vue';
import { mdiMenu } from '@/lib/icons';
import MenuElement from './MenuElement.vue';
import { ref } from 'vue';

const sidebarOpen = ref(false)
const sidebar = () => {
    sidebarOpen.value = !sidebarOpen.value;
    document.body.style.overflow = sidebarOpen.value ? 'hidden' : '';
}
</script>

<template>
    <div
        class="icon"
        @click="sidebar"
    >
        <Icon :path="mdiMenu" />
    </div>
    <div class="sideBarWrapper">
        <div
            class="sideBar"
            @click="sidebar"
            :class="{ 'showSideBar': sidebarOpen }"
        >
            <MenuElement></MenuElement>
        </div>
    </div>
</template>

<style lang="scss">
@import '@scss/bootstrap';

.icon {
    color: $primary;
    cursor: pointer;

    &:hover {
        color: $info;
    }
}

.sideBarWrapper {
    position: absolute;
    top: 0;
    right: 0;
    height: 100%;
    overflow: hidden;
    z-index: 20;
    width: 0;
    transition: width .5s ease;
    background-color: $white;

    @include ar {
        right: auto;
        left: 0;
    }

    .sideBar {
        width: 100%;
        height: 100%;
        opacity: 0;
        transition: opacity .5s ease;
        pointer-events: none;

        &.showSideBar {
            opacity: 1;
            pointer-events: auto;
        }
    }
}

// if showSideBar exist put sideBarWapper form 0 to 100%
:has(.showSideBar) {
    &.sideBarWrapper {
        width: 100%;
    }
}
</style>
