<template>
    <ModalContainer :is-open="props.isOpen" :close-click="cancel" wrapper-class="w-full md:w-3/6 lg:w-2/6">
        <div class="flex flex-col w-full justify-center mb-5 relative">

            <div class="absolute inset-0 flex w-full justify-center items-start">
                <ImgThumb/>
            </div>

            <div class="flex justify-center mb-1">
                <span class="text-center rounded-lg text-xs bg-green-100 text-green-900 px-5 py-1">出席した</span>
            </div>

            <h2 class="header-title text-center mb-5">Chikau Kume</h2>

            <div class="flex flex-col divide-y divide-gray-300 divide-bg-gray-300 border-b border-gray-300 mb-5">
                <div class="flex justify-between items-center py-3 px-8 border-t border-gray-200">
                    <span class="label">Course</span>
                    <span class="label">Front-End</span>
                </div>
                <div class="flex justify-between items-center py-3 px-8">
                    <span class="label">Subject</span>
                    <span class="label">HTML</span>
                </div>
                <div class="flex justify-between items-center py-3 px-8">
                    <span class="label">Date</span>
                    <span class="label-bold">04/27/2020 - Monday</span>
                </div>

                <div class="flex justify-between items-center py-3 px-8">
                    <span class="label">Time</span>
                    <span class="label">13:00 ~ 14:00</span>
                </div>
                <div class="flex justify-between items-center py-3 px-8">
                    <span class="label">Zoom</span>
                    <span class="font-[400] text-[13px] text-blue-500">https://www.zoom.us/</span>
                </div>
                <div class="flex justify-between items-center py-3 px-8">
                    <span class="text-sm font-normal tracking-wide">Points Cost</span>
                    <div class="flex items-center">
                        <div class="flex items-center spacing-x-2">
                            <Coin/>
                            <span class="label flex items-center ml-1"> 800</span>
                        </div>

                        <div class="flex items-center mx-1">
                            <ArrowRight/>
                        </div>

                        <div class="flex items-center">
                            <Coin/>
                            <span class="label flex items-center ml-1"> 700</span>
                        </div>
                    </div>
                </div>

                <div class="flex justify-between items-center py-3 px-8">
                    <span class="label">Student's Memo</span>
                    <span class="label text-gray-400">Place your notes here...</span>
                </div>
            </div>

            <div class="flex flex-col lg:flex-row w-full justify-center items-center p-6 gap-3">
                <ButtonOuterBlue add-class="w-full" :handle-click="cancel">Cancel</ButtonOuterBlue>
                <ButtonInnerBlue add-class="w-full" :handle-click="confirm">Review</ButtonInnerBlue>
            </div>
        </div>

    </ModalContainer>
</template>

<script setup>
    import ModalContainer from '@/components/common/ModalContainer.vue'
    import ButtonInnerBlue from '@/components/common/ButtonInnerBlue.vue'
    import ButtonOuterBlue from '@/components/common/ButtonOuterBlue.vue'
    import Coin from '@/components/common/svg/Coin.vue'
    import ArrowRight from '@/components/common/svg/ArrowRight.vue'
    import ImgThumb from '@/components/common/svg/schedule/ImgThumb.vue'

    const props = defineProps({
        id:{
            type: Number,
            default:0
        },
        isOpen:{
            type: Boolean,
            default:false
        },
    })

    const emit = defineEmits(['cancel','confirm'])

    function cancel(){
        emit('cancel')
    }
    function confirm(){
        emit('confirm', props.id)
    }

</script>

<style scoped>
    .label{
        @apply font-[400] text-[13px] leading-[20px] text-black;
    }
    .label-bold{
        @apply font-[600] text-[13px] leading-[20px] text-black;
    }
</style>