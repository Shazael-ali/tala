<script setup lang="ts">
import Icon from '@/components/Icon.vue';
import { vDebounce } from '@/directives/debounce';
import { mdiMagnify } from '@/lib/icons';
import { translate } from '@/lib/metadata';
import { usetreeSpeciesStore } from '@apps/website/store/treeSpercies';

const trees = usetreeSpeciesStore()

</script>
<template>
    <div class="findSearch">
        <div class="searchbox">
            <Icon :path="mdiMagnify" />
            <input
                :placeholder="translate('Search here')"
                v-debounce="trees.setKeyword"
            >
        </div>
    </div>


</template>
<style lang='scss'>
@import '@scss/bootstrap';

.searchbox {
    display: flex;
    background-color: $gray;
    padding: 10px;
    align-items: center;
    width: 522px;
    border-radius: 21px;
    box-shadow: rgba(0, 0, 0, 0.1) 0px 5px 15px;

    @include max-screen(991px) {
        margin-bottom: 15px;
        width: fit-content;
    }

    input {
        width: 90%;
        border: 0;
        background-color: $gray;
        font-size: 20px;
        color: $primary;
        font-weight: 400;

        &:focus-visible {
            outline: none;
        }
    }

    &::Placeholder {
        font-size: 20px;
        color: $primary;
    }

    icon {
        color: $primary;
        font-size: 15px;
    }

    //search icon color
    .default-color {
        color: $primary;
        font-size: 15px;
    }


}
</style>
