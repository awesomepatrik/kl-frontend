<template>
    <ModalContainer :is-open="openValue" :close-click="closeModal" content-class="flex flex-col items-center justify-center">
        <Warning/>
        <h1 class="font-[600] text-[20px] text-center my-4">{{ message }}</h1>
        <div class="flex gap-4 w-full p-8">
            <ButtonOuterBlue @click="closeModal" add-class="w-full">Cancel</ButtonOuterBlue>
            <ButtonInnerBlue @click="confirm" add-class="w-full">Yes</ButtonInnerBlue>
        </div>
    </ModalContainer>
</template>
<script setup>
    import ModalContainer from '@/components/common/ModalContainer.vue'
    import ButtonInnerBlue from '@/components/common/ButtonInnerBlue.vue'
    import ButtonOuterBlue from '@/components/common/ButtonOuterBlue.vue'
    import Warning from '@/components/common/svg/Warning.vue'
    import { ref, watch } from 'vue'

    const props = defineProps({
        open: {
            type: Boolean,
            default: false
        },
        message: {
            type: String,
            default: null
        }
    })
    const emit = defineEmits(['close', 'confirm'])

    const openValue = ref(props.open)

    function closeModal(){
        emit('close')
    }

    function confirm(){
        emit('confirm')
    }

    watch(() => props.open, (newVal, oldVal) => {
        openValue.value = newVal
    })
</script>