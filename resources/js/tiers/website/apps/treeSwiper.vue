<script lang="ts" setup>
import { onMounted, ref } from 'vue';
import Swiper from 'swiper';
import { Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/effect-fade'; // Needed for fade effect

const swiperInstance = ref<Swiper | null>(null);
const swiperTree = ref<HTMLElement | null>(null);

type Props = {
    trees: any[];
};

const { trees } = defineProps<Props>();
console.log(trees);


onMounted(() => {
    if (swiperTree.value) {
        swiperInstance.value = new Swiper(swiperTree.value, {
            modules: [Pagination, Autoplay],
            slidesPerView: 1,
            // autoplay: true,
            // loop: true,
            // speed: 200,
            effect: 'fade',
            fadeEffect: {
                crossFade: true
            },
            pagination: {
                el: '.tree-wiper-pagination',
                clickable: true,
            },

        });
    }
});
</script>

<template>
    <div
        ref="swiperTree"
        class="swiper tree-swiper my-5"
    >
        <div class="swiper-wrapper">
            <div
                class="swiper-slide"
                v-for="image in trees"
            >

                <div class="image">
                    <img
                        :src="image.url"
                        alt=""
                    >
                </div>



            </div>
        </div>

        <div class="tree-swiper-pagination"></div>

    </div>
</template>

<style lang="scss">
@import '@scss/bootstrap';
@import 'swiper/css';
@import 'swiper/css/navigation';
@import 'swiper/css/effect-fade';
@import 'swiper/css/scrollbar';

.tree-swiper {


    .image {
        height: 258px;

    }
}
</style>
.
