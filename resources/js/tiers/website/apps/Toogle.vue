<script setup lang="ts">
import Icon from '@/components/Icon.vue';
import { mdiMenu } from '@/lib/icons';
import MenuElement from './MenuElement.vue';
import { ref } from 'vue';

const sidebarOpen = ref(false)
const sidebar = () => {
    sidebarOpen.value = !sidebarOpen.value;
}
</script>
<template>
    <div
        class="icon"
        @click="sidebar"
    >
        <Icon :path="mdiMenu" />
    </div>
    <div
        class="sideBar"
        @click="sidebar"
        :class="{ 'showSideBar': sidebarOpen }"
    >
        <MenuElement></MenuElement>
    </div>

</template>
<style lang="scss">
@import '@scss/bootstrap';

.sideBar {
    display: none;
    position: absolute;
    top: 0;
    left: 0;
    background-color: $white;
    z-index: 20;
    width: 80%;
    height: 100%;

    &.showSideBar {
        display: block !important;
    }
}
</style>
