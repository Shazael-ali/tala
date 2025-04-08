<script lang="ts" setup>
import { onMounted, ref } from 'vue';
import Swiper from 'swiper';
import { Navigation, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/effect-fade'; // Needed for fade effect

const swiperInstance = ref<Swiper | null>(null);
const swiperEl = ref<HTMLElement | null>(null);

onMounted(() => {
    if (swiperEl.value) {
        swiperInstance.value = new Swiper(swiperEl.value, {
            modules: [Navigation, Autoplay],
            slidesPerView: 6, // Start with 1 for fade effect
            spaceBetween: 10,
            autoplay: true,
            loop: true,
            speed: 200,
            effect: 'fade',
            fadeEffect: {
                crossFade: true
            },


            breakpoints: {
                0: { slidesPerView: 2 },
                575: { slidesPerView: 4 },
                768: { slidesPerView: 4 },
                992: { slidesPerView: 4 },
                1200: { slidesPerView: 6 }
            },
        });
    }
});
</script>

<template>
    <div
        ref="swiperEl"
        class="swiper my-5"
    >
        <div class="swiper-wrapper">
            <div class="swiper-slide">Slide 1</div>
            <div class="swiper-slide">Slide 2</div>
            <div class="swiper-slide">Slide 3</div>
            <div class="swiper-slide">Slide 4</div>
            <div class="swiper-slide">Slide 5</div>
            <div class="swiper-slide">Slide 6</div>
            <div class="swiper-slide">Slide 7</div>
            <div class="swiper-slide">Slide 8</div>
            <div class="swiper-slide">Slide 9</div>
        </div>


    </div>
</template>

<style lang="scss">
@import 'swiper/css';
@import 'swiper/css/navigation';
@import 'swiper/css/effect-fade';
@import 'swiper/css/scrollbar';

.swiper {
    width: 100%;
    height: 118px;

    .swiper-slide {
        display: flex;
        align-items: center;
        justify-content: center;
        background: #eee;
        border-radius: 20px;
        height: 100px;
    }
}
</style>
