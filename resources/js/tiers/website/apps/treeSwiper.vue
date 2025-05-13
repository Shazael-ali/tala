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
            autoplay: true,
            loop: true,
            speed: 300,
            effect: 'fade',
            fadeEffect: {
                crossFade: true
            },
            pagination: {
                el: '.tree-swiper-pagination',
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
    .swiper-slide {
        @include max-screen(992px) {
            display: flex;
            justify-content: center;
            align-items: center;
        }

    }

    .image {
        height: 290px;

        @include min-screen(1720px) {
            height: 400px;
        }

        @include max-screen(992px) {
            height: 390px;
        }

        @include max-screen(431px) {
            height: 353px
        }

        @include max-screen(391px) {
            height: 299px;
        }

        @include max-screen(391px) {
            height: 299px;
        }

        img {
            height: 100%;
        }

    }

    .tree-swiper-pagination {
        margin: 0 7rem;

        @include max-screen(992px) {
            margin: 0;
            display: flex;
            justify-content: center;
            align-items: center;
        }

        .swiper-pagination-bullet {
            background: $primary !important;
            width: 9px;
            height: 9px;

            &-active {
                width: 10px;
                height: 10px;
            }
        }


    }

}
</style>
