<script setup lang="ts">
import { onUnmounted, onMounted, nextTick } from 'vue';
import StringInput from '@/modules/form/components/StringInput.vue';
import TextInput from '@/modules/form/components/TextInput.vue';
import Button from '@/modules/bootstrap/components/Button.vue';
import { createModel } from '@/modules/form/hooks/model';
import RecaptchaInput from '@/modules/form/components/RecaptchaInput.vue';
import { translate } from "@/lib/metadata";
import { api } from '@/lib/api';
import { successToast } from '../../../modules/bootstrap/lib/toast';
import { treeSpeciesForm } from '../../../forms/trees-species-form';
import PhoneInput from '@/modules/form/components/PhoneInput.vue';

type Props = {
    tree: any[];
};

const { tree } = defineProps<Props>();
const [model, newModel, destroyModel] = createModel<treeSpeciesForm>(treeSpeciesForm);
const sendEmail = () => {
    model.value?.validate().then((valid) => {
        if (valid) {
            const data = { ...model.value?.data };
            api().post('/form/tree-form', { 'data': data, treeData: tree }).then((res) => {
                successToast('Thank you. Your Email Has Been Sent!');
                destroyModel();
                nextTick(() => {
                    newModel();
                })
            });
        }
    });

}


onUnmounted(() => {
    destroyModel();
})
onMounted(() => {
    newModel();
})
</script>
<template>

    <div class='tree-form'>
        <form
            @submit.prevent='sendEmail'
            v-if='model'
        >
            <StringInput
                noLabel
                :field="model?.firstName"
                :placeholder='model.firstName.label'
            >
            </StringInput>
            <StringInput
                noLabel
                :field="model?.lastName"
                :placeholder='model.lastName.label'
            >
            </StringInput>
            <PhoneInput
                noLabel
                :field="model?.phone"
                :placeholder='model.phone.label'
                default-country="SA"
                default-calling-code="966"
            >
            </PhoneInput>

            <StringInput
                noLabel
                :field="model?.email"
                :placeholder='model.email.label'
            >
            </StringInput>
            <TextInput
                no-label
                :field="model?.message"
                :placeholder="model.message.label"
            >
            </TextInput>
            <RecaptchaInput :field="model.recap">
            </RecaptchaInput>
            <div class="feet">
                <Button
                    type="submit"
                    :text="''"
                    :loading-text="'SENDING...'"
                > {{ translate("submit") }}</Button>
            </div>

        </form>

    </div>


</template>
