<script lang="ts" setup>
import Filter from '../components/treeSpecies/filter.vue';
import Search from '../components/treeSpecies/search.vue';
import Tree from '../components/treeSpecies/tree.vue';

type Props = {
    title: string;
    subtitle: string
};

const { title, subtitle } = defineProps<Props>();


</script>
<template>
    <div class="section">
        <div class='common-section'>
            <div class="img-container">
                <div class="img"></div>
            </div>
            <h2 class='title'>{{ title }}</h2>
            <div class="my-3">
                <Search></Search>
            </div>
            <div class="my-4 filters-container">
                <Filter></Filter>
            </div>

        </div>

        <div class="subtitle">
            <h3 class='common-subtitle'>{{ subtitle }} </h3>
            <div class="line"></div>

        </div>


        <Tree></Tree>
    </div>
</template>
