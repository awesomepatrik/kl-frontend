<template>
    <ModalContainer :is-open="props.isOpen" :close-click="cancel" wrapper-class="w-full md:w-3/6 lg:w-2/6">
        <div class="flex flex-col w-full justify-center mb-5 relative">
            <h2 class="header-title mb-5 text-center text-black">Details</h2>

            <div class="flex flex-col divide-y divide-gray-300 divide-bg-gray-300 border-b border-gray-300 mb-5">
                <div class="flex justify-between items-center py-3 px-8 border-t border-gray-200">
                    <span class="label">Course</span>
                    <span class="label-bold">{{ props.lesson.course }}</span>
                </div>
                <div class="flex justify-between items-center py-3 px-8">
                    <span class="label">Subject</span>
                    <span class="label-bold">{{ props.lesson.subject }}</span>
                </div>
                <div class="flex justify-between items-center py-3 px-8">
                    <span class="label">Date</span>
                    <span class="label-bold">{{ getDate(props.lesson.schedule_start) }}</span>
                </div>

                <div class="flex justify-between items-center py-3 px-8">
                    <span class="label">Time</span>
                    <span class="label-bold">{{ startSched }} - {{ endSched }}</span>
                </div>
                <div class="flex justify-between items-center py-3 px-8 hidden">
                    <span class="label">Zoom</span>
                    <span class="label text-blue-500"> </span>
                </div>
                <div class="flex justify-between items-center py-3 px-8 hidden">
                    <span class="text-sm font-normal tracking-wide">Points Cost</span>
                    <div class="flex items-center">
                        <div class="flex items-center spacing-x-2">
                            <Coin/>
                            <span class="label flex items-center ml-1"> </span>
                        </div>

                        <div class="flex items-center mx-1">
                            <ArrowRight/>
                        </div>

                        <div class="flex items-center">
                            <Coin/>
                            <span class="label flex items-center ml-1"> </span>
                        </div>
                    </div>
                </div>

                <div class="flex flex-col lg:flex-row justify-between gap-2 lg:gap-0 lg:items-center py-3 px-8">
                    <span class="label">{{role === 'teacher'? "Student's Memo" : "レッスンメモ"}}</span>
                    <input type="text" disabled class="label w-64 focus:outline-none" :placeholder="role === 'teacher'? '' : '先生に質問したいことがあれば英語で書いてみよう！'"/>
                </div>
            </div>

            <div class="flex flex-col w-full justify-center items-center p-6 gap-3">
                <div class="flex flex-col lg:flex-row w-full items-center gap-3">
                    <ButtonOuterBlue add-class="w-full" :handle-click="cancel">Cancel</ButtonOuterBlue>
                    <ButtonInnerBlue add-class="w-full" :handle-click="confirm">{{role === 'student' ? 'Confirm' : 'Review'}}</ButtonInnerBlue>
                </div>
                <button @click="cancelReservation" v-if="role === 'teacher'" type="button" class="h-[50px] bg-blue-200 w-full rounded-md text-btn-blue font-[600] text-[13px]">
                    <template v-if="showCancelSpinner">
                        <div class="flex gap-3 w-full items-center justify-center">
                            <Spinner spinner-color="#1F70D2" size="5"/> Processing...
                        </div>
                    </template>

                    <template v-else>
                        Cancel Reservation
                    </template>
                    
                </button>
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
    import Spinner from '@/components/Spinner.vue'
    import momentTimezone from 'moment-timezone'
    import { computed, ref } from 'vue'
    import { useStore } from 'vuex'

    const props = defineProps({
        lesson:{
            type: Object,
            default: {}
        },
        isOpen:{
            type: Boolean,
            default:false
        }
    })

    const store = useStore()
    const role = computed(() => store.state.global.role)
    const startSched = computed(() =>{
        if(role.value === 'teacher')
            return momentTimezone(props.lesson.schedule_start).tz('Asia/Manila').format('HH:mm')
        else if(role.value === 'student')
            return momentTimezone(props.lesson.schedule_start).tz('Japan').format('HH:mm') 
    })
    const endSched = computed(() =>{
        if(role.value === 'teacher')
            return momentTimezone(props.lesson.schedule_end).tz('Asia/Manila').format('HH:mm')
        else if(role.value === 'student')
            return momentTimezone(props.lesson.schedule_end).tz('Japan').format('HH:mm') 
    })

    const emit = defineEmits(['cancel','confirm','cancelLesson'])
    const showCancelSpinner = ref(false)

    function getDate(schedule_date) {
        const weekday = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
        let date = new Date(schedule_date);
        let day = weekday[date.getDay()];

        return date.toLocaleDateString() +' - '+ day;
    }

    function cancel(){
        emit('cancel')
    }

    function confirm(){
        emit('confirm')
    }

    async function cancelReservation(){
        const payload = {
            reservation_uuid: props.lesson.uuid,
            should_refund: true,
            cancelled_by_teacher: true
        }

        showCancelSpinner.value = true
        await axios.post('/v2/reservations/cancel', payload).then(async(response) =>{
            store.dispatch('showToaster', {
                open: true,
                type: 'success',
                message: 'Reservation cancelled successfully'
            })

            emit('cancelLesson')
        }).catch((error) =>{
            showCancelSpinner.value = false
        })
        showCancelSpinner.value = false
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