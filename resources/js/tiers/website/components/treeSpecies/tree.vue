<script lang="ts" setup>
import { ref, onMounted } from 'vue';


import { usetreeSpeciesStore } from '../../store/treeSpercies';
import { language, translate } from '@/lib/metadata';
const trees = usetreeSpeciesStore()


</script>
<template>
    <div
        class="trees my-5"
        v-if="trees.contents"
    >
        <div
            class="tree"
            v-for="(tree, index) in trees.contents"
            :key="index"
        >
            <a :href="tree.url">
                <div
                    class="title text-center"
                    v-if='language() === "en"'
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
                <div class="location">

                </div>

                <div
                    class="description"
                    v-if='language() === "en"'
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


        <div
            v-if="trees.loadMore"
            class="text-center p-4"
        >
            <button
                @click="trees.loadMore"
                class="text-blue-600 hover:text-blue-800"
            >
                Load More
            </button>
        </div>

    </div>


</template>
<style lang='scss'>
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
                width: 100%;
                height: 256px;
                position: relative;
                padding: 2rem 5rem;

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
                    padding: .5rem 0;
                    border-radius: 15px;
                    width: 100%;
                    font-weight: 600;
                    font-size: 1.02rem;
                }



            }
        }
    }
}
</style>
