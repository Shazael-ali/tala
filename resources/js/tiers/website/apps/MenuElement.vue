<script setup lang="ts">
import Icon from '@/components/Icon.vue';
import { mdiWindowClose } from '@/lib/icons';
import { translate } from '@/lib/metadata';

</script>
<template>

    <div class="close">
        <Icon :path="mdiWindowClose" />
    </div>

    <div class="element">
        <div>{{ translate('Home') }}</div>
        <div>{{ translate('About Us') }}</div>
        <div>{{ translate('Tree Species') }}</div>
        <div>{{ translate('Projects') }}</div>
        <div>{{ translate('Insights') }}</div>
        <div>{{ translate('Contact Us') }}</div>
    </div>
</template>
<style lang="scss">
@import '@scss/bootstrap';

.element {
    // @include ar {
    //     text-align: left;
    // }
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    font-size: 3rem;

    div {
        margin: 20px 0;
    }
}
</style>
