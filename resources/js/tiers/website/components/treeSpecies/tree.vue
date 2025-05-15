<script lang="ts" setup>
import { ref, onMounted, watch } from 'vue';
import { usetreeSpeciesStore } from '../../store/treeSpercies';
import { language, translate } from '@/lib/metadata';

const trees = usetreeSpeciesStore();

const message = ref(translate("No data found !!"));
const isDataEmpty = ref(false);


watch(
    [() => trees.isLoading, () => trees.contents],
    ([isLoading, contents]) => {

        if (!isLoading) {
            isDataEmpty.value = contents.length === 0;
        }

    },
    { immediate: true, deep: true }
);
</script>

<template>


    <template v-if="trees.isLoading">
        <div class="loading text-center my-5">
            <span
                class="spinner-border spinner-border-sm me-2"
                role="status"
            ></span>
            Loading...
        </div>
    </template>

    <template v-else>
        <template v-if="trees.contents.length > 0">

            <div class="trees my-4">
                <div
                    class="tree"
                    v-for="(tree, index) in trees.contents"
                    :key="index"
                    data-aos="fade-up"
                    data-aos-duration="2000"
                >
                    <a :href="tree.url">
                        <div
                            class="title text-center"
                            v-if="language() === 'en'"
                        >
                            {{ tree.locals[0].title }}
                        </div>
                        <div
                            class="title text-center"
                            v-else
                        >
                            {{ tree.locals[1].title }}
                        </div>
                        <div class="images">
                            <img
                                v-if="tree.attrs?.images"
                                :src="tree?.attrs?.images[0]?.url"
                                :alt="tree.title"
                            />
                        </div>
                        <div class="location"></div>
                        <div
                            class="description"
                            v-if="language() === 'en'"
                        >
                            {{ tree.locals[0]?.excerpt }}
                        </div>
                        <div
                            class="description"
                            v-else
                        >
                            {{ tree.locals[1]?.excerpt }}
                        </div>
                        <div class="button">
                            <a :href="tree.url"> {{ translate("More") }} </a>
                        </div>
                    </a>
                </div>
            </div>
            <div
                v-if="trees.page < trees.pages"
                class="text-center my-5"
            >
                <div
                    @click="trees.loadMore"
                    class="load-more-button"
                >
                    Load More
                </div>
            </div>
        </template>

        <template v-else-if="isDataEmpty">
            <div class="text-center my-5">
                <h1 class="error-message">{{ message }}</h1>
            </div>
        </template>
    </template>
</template>

<style lang="scss">
@import '@scss/bootstrap';

.trees {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 16px;

    @include max-screen(1190px) {
        grid-template-columns: repeat(2, 1fr);
    }

    @include max-screen(980px) {
        grid-template-columns: repeat(1, 1fr);
    }

    .tree {
        border: 1px solid #c8c8c8;
        border-radius: 24px;
        padding: 1rem;

        a {
            text-decoration: none;

            .images {
                height: 256px;
                position: relative;
                padding: 2rem 5rem;

                @include min-screen(1720px) {
                    height: 381px;
                }

                img {
                    width: 100%;
                    height: 100%;
                    border-radius: 10px;
                }
            }

            .title {
                color: $primary;
                font-size: 1.3rem;
                font-weight: 600;
                margin: 6px 0;
                white-space: nowrap;
                overflow: hidden;
                text-overflow: ellipsis;
                width: 97%;
            }

            span {
                font-size: 15px;
            }

            .description {
                font-size: 1rem;
                font-weight: 400;
                padding: 0 2rem;
                color: $primary;
                display: -webkit-box;
                -webkit-box-orient: vertical;
                -webkit-line-clamp: 2;
                overflow: hidden;
                height: 50px;
            }

            .button {
                a {
                    display: block;
                    text-decoration: none;
                    text-align: center;
                    border: 1px solid $info;
                    margin: 1rem 0;
                    padding: 0.5rem 0;
                    border-radius: 15px;
                    width: 100%;
                    font-weight: 600;
                    font-size: 1.02rem;
                }
            }
        }
    }
}

.loading {
    font-size: 1.2rem;
    color: $primary;
}

.load-more-button {
    background: $primary;
    color: $white;
    padding: 0.5rem 1.5rem;
    border-radius: 22px;
    font-size: 1.2rem;
    font-weight: 600;
    cursor: pointer;
    width: fit-content;
    margin: 0 auto;

    &:hover {
        background: $lightGreen ;
        color: $primary;
        transition: all 0.3s ease-in-out;
    }
}

.error-message {
    color: $primary;
    text-transform: uppercase;
}
</style>
