<script setup lang="ts">
import { translate } from "@/lib/metadata";
import { ref, onMounted, onBeforeUnmount } from "vue";

interface CounterItem {
    value: string;
    image: string;
    className: string;
    alt: string;
}

type Props = {
    content: {
        projectCompleted: CounterItem;
        satisfiedClient: CounterItem;
        planted: CounterItem;
    };
};

const { content } = defineProps<Props>();

// Convert the object to an array for easier iteration
const counterItems = [
    content.projectCompleted,
    content.satisfiedClient,
    content.planted
];

const displayValues = ref<number[]>(counterItems.map(item => 0)); // Initialize display values

let observer: IntersectionObserver | null = null;

// Counting animation function
const startCounting = (index: number, targetValue: number) => {
    let currentValue = 0;
    const duration = 2000; // 2 seconds
    const increment = targetValue / (duration / 60);

    const animate = () => {
        currentValue += increment;
        displayValues.value[index] = Math.min(Math.ceil(currentValue), targetValue);
        if (currentValue < targetValue) requestAnimationFrame(animate);
    };

    requestAnimationFrame(animate);
};

// Observer setup function
const setupObserver = () => {
    observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            const index = Number(entry.target.getAttribute("data-index"));
            if (entry.isIntersecting && displayValues.value[index] === 0) {
                // Start the counting animation when the element enters view
                startCounting(index, parseInt(counterItems[index].value));
            } else if (!entry.isIntersecting) {
                // Reset the counter when the element exits view
                displayValues.value[index] = 0;
            }
        });
    }, { threshold: 0.5 });

    // Observe each counter element
    document.querySelectorAll(".counter-value").forEach((el) => observer?.observe(el));
};

onMounted(() => setupObserver());
onBeforeUnmount(() => observer?.disconnect());
</script>

<template>
    <div class="counter-container">
        <!-- Project Completed -->
        <div class="counter-item completed">
            <div class="counter-image">
                <img
                    :src="content.projectCompleted.image"
                    class="img-fluid"
                    :alt="content.projectCompleted.alt"
                >
            </div>
            <div class="counter-container-number counter-container-number-completed">
                <h1
                    class="counter-value"
                    data-index="0"
                >+{{ displayValues[0] }}{{ translate('k') }}</h1>
                <p>Projects Completed</p>
            </div>
        </div>

        <!-- Satisfied Client -->
        <div class="counter-item satisfiedClient">
            <div class="counter-container-number counter-container-number-satisfied">
                <h1
                    class="counter-value"
                    data-index="1"
                >+{{ displayValues[1] }}{{ translate('k') }}</h1>
                <p>Satisfied Clients</p>
            </div>
            <div class="counter-image">
                <img
                    :src="content.satisfiedClient.image"
                    class="img-fluid"
                    :alt="content.satisfiedClient.alt"
                >
            </div>
        </div>

        <!-- Planted -->
        <div class="counter-item planted">
            <div class="counter-image ">
                <img
                    :src="content.planted.image"
                    class="img-fluid"
                    :alt="content.planted.alt"
                >
            </div>
            <div class="counter-container-number counter-container-number-planted">
                <h1
                    class="counter-value"
                    data-index="2"
                >+{{ displayValues[2] }}{{ translate('k') }}</h1>
                <p>Trees Planted</p>
            </div>
        </div>
    </div>
</template>

<style lang="scss">
@import "@scss/bootstrap";

.counter-container {
    display: Flex;
    gap: 10px;
    width: 100%;

    .counter-image {
        img {
            border-radius: 20px;
        }
    }

    .completed {
        .counter-image {
            margin-top: 9rem;
        }

    }

    .planted {
        .counter-image {
            margin-top: 5rem;
        }
    }

    &-number {

        border-radius: 15px;
        border: 1px solid $primary;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        color: $info;

        &-completed {
            height: 183px;
            margin: 10px 0px;
        }

        &-satisfied {
            height: 267px;
            margin: 10px 0;
        }

        &-planted {
            height: 9rem;
            margin: 10px 0;
        }


        h1 {
            font-weight: 700;
        }

        p {
            font-size: 22px;
            font-weight: 400;
            line-height: 18px;
        }


    }
}


// .counter-container {
//     display: flex;
//     justify-content: space-between;
//     flex-wrap: wrap;
//     gap: 30px;

//     .counter-item {
//         display: flex;
//         align-items: center;
//         gap: 20px;
//         text-align: center;
//         margin: 20px;

//         &.satisfiedClient {
//             flex-direction: row-reverse;
//         }

//         .counter-value {
//             font-size: 2rem;
//             color: $info;
//             //font-family: $secondary-font;
//             margin-bottom: 10px;
//         }

//         .counter-image {
//             img {
//                 max-width: 100px;
//                 height: auto;
//             }
//         }

//         p {
//             margin: 0;
//             font-size: 1rem;
//             color: $dark;
//         }
//     }

//     @include xs {
//         flex-direction: column;
//         gap: 20px;

//         .counter-item {
//             margin: 10px 0;
//         }
//     }
// }
</style>
