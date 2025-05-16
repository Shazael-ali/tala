<script lang="ts" setup>
import { onMounted, ref } from 'vue';
import Swiper from 'swiper';
import { Navigation, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/effect-fade'; // Needed for fade effect

const swiperInstance = ref<Swiper | null>(null);
const swiperp = ref<HTMLElement | null>(null);

type Props = {
    partners: any[];
};

const { partners } = defineProps<Props>();
console.log(partners);


onMounted(() => {
    if (swiperp.value) {
        swiperInstance.value = new Swiper(swiperp.value, {
            modules: [Navigation, Autoplay],
            slidesPerView: 5,
            spaceBetween: 5,
            autoplay: true,
            loop: true,
            speed: 200,
            effect: 'fade',
            fadeEffect: {
                crossFade: true
            },


            breakpoints: {
                0: { slidesPerView: 2 },
                575: { slidesPerView: 2 },
                768: { slidesPerView: 3 },
                992: { slidesPerView: 4 },
                1200: { slidesPerView: 5 }
            },
        });
    }
});
</script>

<template>
    <div
        ref="swiperp"
        class="swiper partner-swiper my-5"
    >
        <div class="swiper-wrapper">
            <div
                class="swiper-slide"
                v-for="partner in partners"
            >
                <div
                    class="country-image"
                    :style="{ backgroundImage: `url(${partner.attrs.image.url})` }"
                ></div>

            </div>
        </div>


    </div>
</template>

<style lang="scss">
@import '@scss/bootstrap';
@import 'swiper/css';
@import 'swiper/css/navigation';
@import 'swiper/css/effect-fade';
@import 'swiper/css/scrollbar';

.partner-swiper {
    width: 100%;
    height: 250px;

    .swiper-slide {
        width: 239px !important;

        @include min-screen(1720px) {
            width: 325px !important;
            // height: 240px !important;
        }

        @include xs {
            width: 100%
        }

        display: flex;
        align-items: center;
        justify-content: center;
        background: $white;
        border-radius: 20px;
        height: 200px;
        display: flex;
        flex-direction: column;
        padding: 10px;
        box-shadow: rgba(0, 0, 0, 0.25) 0px 5px 15px;
        margin: 10px 0;
        margin-left: 10px;

        @include ar {
            margin-right: 10px;
        }

        .country-image {
            width: 180px;
            height: 180px;
            background-repeat: no-repeat;
            background-position: center center;
            background-size: contain;

        }

        p {
            margin: 10px auto;
            font-size: 20px;
            color: $primary;
            font-weight: 600;
        }
    }
}
</style>
