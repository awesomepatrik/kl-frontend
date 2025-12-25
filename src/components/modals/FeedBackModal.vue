<template>
    <ModalContainer :is-open="props.isOpen" :close-click="cancel" wrapper-class="w-full md:w-3/6 lg:w-2/6">
        <div class="flex flex-col w-full items-center">
            <h2 class="text-center text-xl font-semibold tracking-wide mb-5">Feedback</h2>

            <div class="flex w-full flex-col px-8 mb-8">
                <label class="control-label tracking-[0.1em] mb-3">Student Attendance</label>

                <!-- <div class="flex flex-col lg:flex-row w-full gap-6 mb-3">
                    <div class="form-check flex items-center">
                        <input class="form-check-input appearance-none rounded-full h-4 w-4 border border-gray-300 bg-white checked:bg-green-600 checked:border-green-600 focus:outline-none transition duration-200 mt-1 align-top bg-no-repeat bg-center bg-contain float-left mr-1 cursor-pointer" type="radio" name="flexRadioDefault" id="flexRadioDefault1" >
                        <label class="control-label inline-block " for="flexRadioDefault2">
                            Absent
                        </label>
                    </div>

                    <div class="form-check flex items-center">
                        <input class="form-check-input appearance-none rounded-full h-4 w-4 border border-gray-300 bg-white checked:bg-green-600 checked:border-green-600 focus:outline-none transition duration-200 mt-1 align-top bg-no-repeat bg-center bg-contain float-left mr-1 cursor-pointer" type="radio" name="flexRadioDefault" id="flexRadioDefault2" checked>
                        <label class="control-label inline-block" for="flexRadioDefault2">
                            Attended
                        </label>
                    </div>

                    <div class="form-check flex items-center">
                        <input class="form-check-input appearance-none rounded-full h-4 w-4 border border-gray-300 bg-white checked:bg-green-600 checked:border-green-600 focus:outline-none transition duration-200 mt-1 align-top bg-no-repeat bg-center bg-contain float-left mr-1 cursor-pointer" type="radio" name="flexRadioDefault" id="flexRadioDefault3" >
                        <label class="control-label inline-block" for="flexRadioDefault3">
                            Leave in the middle
                        </label>
                    </div>

                    <div class="form-check flex items-center">
                        <input class="form-check-input appearance-none rounded-full h-4 w-4 border border-gray-300 bg-white checked:bg-green-600 checked:border-green-600 focus:outline-none transition duration-200 mt-1 align-top bg-no-repeat bg-center bg-contain float-left mr-1 cursor-pointer" type="radio" name="flexRadioDefault" id="flexRadioDefault4" >
                        <label class="control-label inline-block" for="flexRadioDefault4">
                            Late
                        </label>
                    </div>
                </div> -->

                <div class="flex flex-col lg:flex-row w-full gap-6 mb-3">
                    <div class="form-check flex items-center" v-for="label in attendaceLabelList" :key="label.value">
                        <input class="form-check-input appearance-none rounded-full h-4 w-4 border border-gray-300 bg-white checked:bg-green-600 checked:border-green-600 focus:outline-none transition duration-200 mt-1 align-top bg-no-repeat bg-center bg-contain float-left mr-1 cursor-pointer" type="radio" :value="label.value" name="flexRadioDefault" :id="label.name" v-model="props.feedback.attendanceStatus">
                        <label class="control-label inline-block " for="flexRadioDefault2">
                            {{ label.text }}
                        </label>
                    </div>
                </div>

                <div class="flex w-full mb-5 text-black">
                    <TextArea id="comment" placeholder="Please leave a comment for this lesson." v-model="props.feedback.comment"/>
                </div>

                <div class="flex w-full justify-center">
                    <ButtonInnerBlue :handle-click="confirm" :show-spinner="props.feedback.showSpinner" add-class="w-full lg:w-3/6">送信する</ButtonInnerBlue>
                </div>

            </div>

        </div>
    </ModalContainer>
</template>

<script setup>
    import ModalContainer from '@/components/common/ModalContainer.vue'
    import TextArea from '@/components/common/TextArea.vue'
    import ButtonInnerBlue from '@/components/common/ButtonInnerBlue.vue'

    const props = defineProps({
        id:{
            type: Number,
            default:0
        },
        isOpen:{
            type: Boolean,
            default:false
        },
        feedback:{
            type: Object,
            default: {}
        },
    })

    const attendaceLabelList = [
        {value: 1, text: 'Absent', name:'state1'},
        {value: 2, text: 'Attended', name:'state2'},
        {value: 3, text: 'Leave in the middle', name:'state3'},
        {value: 4, text: 'Late', name:'state4'}
    ]

    const emit = defineEmits(['cancel','confirm'])

    function cancel(){
        emit('cancel')
    }

    function confirm(){
        props.feedback.showSpinner = true;
        emit('confirm', props.feedback);
    }
</script>

<style scoped>

</style>