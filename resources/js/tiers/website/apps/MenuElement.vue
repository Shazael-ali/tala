<script setup lang="ts">
import Icon from '@/components/Icon.vue';
import { mdiWindowClose } from '@/lib/icons';
import { translate } from '@/lib/metadata';

</script>
<template>

    <div class="close">
        <Icon :path="mdiWindowClose" />
    </div>

    <div class="element">
        <div><a href="#"> {{ translate('Home') }} </a></div>
        <div><a href="#"> {{ translate('About Us') }} </a> </div>
        <div><a href="#"> {{ translate('Tree Species') }} </a></div>
        <div><a href="#"> {{ translate('Projects') }} </a></div>
        <div><a href="#"> {{ translate('Insights') }} </a></div>
        <div><a href="#"> {{ translate('Contact Us') }}</a> </div>
        <div><a href="#"> {{ translate('Powerd by') }}
                <a
                    href="https://codendot.com"
                    target="_blank"
                >Codendot</a>
            </a>
        </div>


    </div>
</template>
<style lang="scss">
@import '@scss/bootstrap';

.close {
    text-align: center;
    margin: 35px auto;
    border: 2px solid $primary;
    border-radius: 50%;
    width: fit-content;
    padding: 5px;

    svg {
        color: $primary;

    }

    &:hover {
        color: $info;
    }
}

.element {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    font-size: 1.5rem;
    color: $primary;
    font-weight: 600;

    div {
        margin: 10px 0;

        a {
            text-decoration: none;

            &:hover {
                color: $info
            }
        }
    }
}
</style>
