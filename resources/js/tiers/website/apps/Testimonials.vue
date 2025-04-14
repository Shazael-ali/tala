<script lang="ts" setup>
import { onMounted, ref } from 'vue';
import Swiper from 'swiper';
import { Navigation, Autoplay, EffectFade, Pagination } from 'swiper/modules';
import 'swiper/css/bundle';
const swiperInstance = ref<Swiper | null>(null);
const swiperT = ref<HTMLElement | null>(null);

type Props = {
    testimonials: any[];
};

const { testimonials } = defineProps<Props>();
console.log(testimonials);


onMounted(() => {
    if (swiperT.value) {
        swiperInstance.value = new Swiper(swiperT.value, {
            modules: [Navigation, Autoplay, EffectFade, Pagination],
            slidesPerView: 1,
            autoplay: true,
            loop: true,
            speed: 200,
            effect: 'fade',
            fadeEffect: {
                crossFade: false
            },

            pagination: {
                el: '.swiper-pagination',
                clickable: true,
            },
        });
    }
});


</script>

<template>
    <section class="testmonials">
        <div
            ref="swiperT"
            class="swiper my-5"
        >
            <div class="swiper-wrapper">
                <!-- Slides -->

                <div
                    class="swiper-slide testimonal-container"
                    v-for="testimonial in testimonials"
                >

                    <div class="container-quotes_left">
                        <div class="image-quots left">
                        </div>
                    </div>
                    <div class='descrition'>
                        {{ testimonial.local.excerpt }}
                    </div>


                    <div class=" container-quotes_right ">
                        <div class="image-quots">
                        </div>
                    </div>

                    <div class=" author ">
                        {{ testimonial.local.attrs.testimonialsAuthor }}
                    </div>
                </div>

            </div>
            <div class="swiper-pagination my-4"></div>
        </div>
    </section>


</template>

<style lang="scss">
@import '@scss/bootstrap';
@import 'swiper/css';
@import 'swiper/css/navigation';
@import 'swiper/css/effect-fade';
@import 'swiper/css/scrollbar';
@import 'swiper/css/pagination';

.testmonials {
    .swiper {
        width: 100%;
        max-height: 861px;

        .swiper-slide {
            background-color: $lightGreen;
            border-radius: 20px;
            padding: 3rem 5rem;

            .descrition {
                margin: 2rem 0;
                font-weight: 400;
                font-size: 27px;
                line-height: 42px;
                letter-spacing: 7%;

                @include max-screen(768px) {
                    font-size: 23px;
                    line-height: 30px;
                }

            }

            .container-quotes_right,
            .container-quotes_left {
                display: flex;
            }

            .container-quotes_right {
                justify-content: end;

                @include ar {
                    justify-content: start;
                }
            }

            .container-quotes_left {
                justify-content: start;

                @include ar {
                    justify-content: end;
                }
            }

            .image-quots {
                background : url("#{$imagesPath}/svg/quotes.svg") no-repeat center center;
                width: 80px;
                height: 80px;
                background-size: contain;

                @include max-screen(768px) {
                    width: 50px;
                    height: 50px;

                }

                &.left {
                    transform: rotate(180deg);
                }
            }



            .author {
                color: $primary;
                margin: 20px 89px 20px 0px;
                font-size: 20px;
                font-weight: 600;
                font-style: italic;
                line-height: 36px;
                display: flex;
                justify-content: end;

                @include max-screen(768px) {
                    justify-content: center;
                    margin: 10px 0;
                    font-size: 16px;
                    line-height: 25px;

                }
            }
        }


        .swiper-pagination-bullet {
            background: $info !important;
            width: 10px;
            height: 10px;

            &-active {
                width: 13px;
                height: 13px;
            }
        }
    }
}
</style>
