<script lang="ts" setup>
import { language } from '@/lib/metadata';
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
        <div
            class='common-section'
            :data-aos="language() === 'ar' ? 'fade-left' : 'fade-right'"
            data-aos-duration="3000"
        >
            <div class="img-container">
                <div class="img"></div>
            </div>
            <h2
                class='title'
                data-aos="fade-down"
                data-aos-easing="linear"
                data-aos-duration="1500"
            >{{ title }}</h2>
            <div
                class="my-3"
                :data-aos="language() === 'ar' ? 'fade-left' : 'fade-right'"
                data-aos-duration="3000"
            >
                <Search></Search>
            </div>
            <div
                class="my-4 filters-container"
                :data-aos="language() === 'ar' ? 'fade-left' : 'fade-right'"
                data-aos-duration="3000"
            >
                <Filter></Filter>
            </div>

        </div>

        <div
            class="subtitle"
            :data-aos="language() === 'ar' ? 'fade-left' : 'fade-right'"
            data-aos-duration="3000"
        >
            <h3 class='common-subtitle'>{{ subtitle }} </h3>
            <div class="line"></div>

        </div>


        <Tree></Tree>
    </div>
</template>
