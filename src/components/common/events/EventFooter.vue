<template>
    <div v-if="(routeName === 'student_event_details' || routeName === 'admin_event_details') && selected_event" class="flex justify-between fixed bottom-0 left-0 w-full py-2 lg:py-4 bg-white shadow-2xl pl-4 md:pl-72 pr-4 lg:pr-8 items-center border-t border-default-border">
        <div class="flex flex-col gap-1 md:gap-0">
            <div class="flex flex-col md:flex-row item-center gap-1 md:gap-4">
                <div class="flex gap-2 ">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M8 1C4.13542 1 1 4.13542 1 8C1 11.8646 4.13542 15 8 15C11.8646 15 15 11.8646 15 8C15 4.13542 11.8646 1 8 1Z" stroke="#051222" stroke-miterlimit="10"/>
                        <path d="M8 3.3335V8.5835H11.5" stroke="#051222" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                    <label class="control-label">{{ moment(selected_event.start).tz('Asia/Manila').format('HH:mm') }} ~ {{ moment(selected_event.end).tz('Asia/Manila').format('HH:mm') }}  (JST)</label>
                </div>

                <div class="flex gap-2">
                    <template v-if="selected_event.link && selected_event.reserved" >
                        <a :href="selected_event.link" 
                            target="_blank"
                            class="font-[400] text-[11px] md:text-[13px]"
                        >
                            <div class="flex w-auto">
                                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M6.65405 8.77099C6.95668 9.17556 7.34277 9.51032 7.78614 9.75255C8.22952 9.99479 8.71981 10.1388 9.22375 10.1749C9.72769 10.211 10.2335 10.1383 10.7069 9.96173C11.1802 9.78515 11.6101 9.50883 11.9673 9.15151L14.0813 7.03749C14.7231 6.37298 15.0782 5.48297 15.0702 4.55915C15.0622 3.63534 14.6916 2.75164 14.0384 2.09838C13.3851 1.44512 12.5014 1.07457 11.5776 1.06654C10.6538 1.05851 9.76378 1.41365 9.09927 2.05546L7.88723 3.26045" stroke="#1F70D2" stroke-linecap="round" stroke-linejoin="round"/>
                                    <path d="M9.47276 7.36168C9.17014 6.9571 8.78404 6.62234 8.34067 6.38011C7.89729 6.13787 7.40701 5.99382 6.90306 5.95773C6.39912 5.92164 5.89331 5.99435 5.41994 6.17093C4.94657 6.34751 4.51671 6.62383 4.15953 6.98115L2.04551 9.09517C1.4037 9.75968 1.04856 10.6497 1.05659 11.5735C1.06462 12.4973 1.43517 13.381 2.08843 14.0343C2.74169 14.6875 3.62539 15.0581 4.54921 15.0661C5.47302 15.0742 6.36303 14.719 7.02754 14.0772L8.23253 12.8722" stroke="#1F70D2" stroke-linecap="round" stroke-linejoin="round"/>
                                </svg>
                                <label class="ml-2 text-btn-blue cursor-pointer">{{ selected_event.link }}</label>
                            </div>
                        </a>
                    </template>

                    <template v-else>
                        <svg width="12" height="17" viewBox="0 0 12 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M6.19257 1C3.32584 1 1 3.21369 1 5.94015C1 9.07732 4.46171 14.0488 5.73281 15.766C5.78557 15.8385 5.85472 15.8975 5.93462 15.9381C6.01453 15.9788 6.10291 16 6.19257 16C6.28222 16 6.37061 15.9788 6.45051 15.9381C6.53041 15.8975 6.59956 15.8385 6.65232 15.766C7.92342 14.0496 11.3851 9.07985 11.3851 5.94015C11.3851 3.21369 9.05929 1 6.19257 1Z" stroke="#1F70D2" stroke-linecap="round" stroke-linejoin="round"/>
                            <path d="M6.19259 7.92362C7.14851 7.92362 7.92344 7.14869 7.92344 6.19277C7.92344 5.23684 7.14851 4.46191 6.19259 4.46191C5.23666 4.46191 4.46173 5.23684 4.46173 6.19277C4.46173 7.14869 5.23666 7.92362 6.19259 7.92362Z" stroke="#1F70D2" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>
                        <label class="font-[400] text-[11px] md:text-[13px] text-btn-blue">{{ selected_event.address }}</label>
                    </template>
                </div>
            </div>
            <h2 class="header-title">{{ selected_event.title }}</h2>
        </div>

        <template v-if="routeName === 'student_event_details'">
            <button v-if="moment(selected_event.start).tz('Asia/Manila') <= moment(new Date()).tz('Asia/Manila')" type="button" class="px-4 lg:px-14 h-[50px] bg-gray-300 rounded-lg control-label-bold relative" :disabled="!selected_event.can_join">
                Reservation closed
            </button>
            <ButtonOuterRed v-else-if="selected_event.reserved"
                @click="cancel"
                :show-spinner="cancelSpinner"
                add-class="px-4 lg:px-14 relative"
                :disabled="!selected_event.can_join"
            > 
                Cancel reservation 
            </ButtonOuterRed>
            
            <ButtonInnerBlue v-else-if="!selected_event.can_join"
                @click="showUpgradePlan" 
                add-class="px-4 lg:px-14 relative"
            > 
                <img src="../../../assets/lock1.png" class="w-6 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"/>
                Reserve a seat 
            </ButtonInnerBlue>

            <ButtonInnerBlue v-else
                @click="join" 
                :show-spinner="reserveSpinner"
                add-class="px-4 lg:px-14 relative"
                :disabled="!selected_event.can_join"
            > 
                Reserve a seat 
            </ButtonInnerBlue>
        </template>
        
        <div v-else-if="routeName === 'admin_event_details'" class="flex flex-col lg:flex-row gap-2">
            <button v-if="moment(selected_event.start).tz('Asia/Manila') <= moment(new Date()).tz('Asia/Manila')" type="button" class="w-full px-4 lg:w-[150px] h-[50px] bg-gray-300 rounded-lg control-label-bold">Reservation closed</button>
            <template v-else>
                <ButtonOuterRed 
                    @click="deleteModal = true" 
                    add-class="h-[30px] lg:h-[50px] lg:w-[150px] px-2 lg:px-4 whitespace-nowrap" 
                    :disabled="selected_event.attendees.filter(x => x.role_id === 3).length > 0"
                > 
                    Delete 
                </ButtonOuterRed>

                <ButtonInnerBlue 
                    @click="goToEdit" 
                    add-class="h-[30px] lg:h-[50px] lg:w-[150px] px-2 lg:px-4 whitespace-nowrap"
                > 
                    Edit Event 
                </ButtonInnerBlue>
            </template>
        </div>
    </div>

    <ConfirmationAlertModal 
        :open="deleteModal"
        message="Are you sure you want to delete it?"
        @close="deleteModal = false"
        @confirm="deleteEvent"
    />
</template>

<script setup>
    import { ref , watch, computed, onMounted } from 'vue'
    import { useRoute, useRouter } from 'vue-router'
    import { useStore } from 'vuex'
    import ButtonInnerBlue from '@/components/common/ButtonInnerBlue.vue'
    import ButtonOuterRed from '@/components/common/ButtonOuterRed.vue'
    import ConfirmationAlertModal from '@/components/modals/ConfirmationAlertModal.vue'
    import moment from 'moment-timezone'
    
    const route = useRoute()
    const router = useRouter()
    const store = useStore()
    
    const selected_event = computed(() => store.state.global.selectedEvent)
    const role = computed(() => store.state.global.role)
    const user = computed(() => store.state.global.user)

    const routeName = ref(route.name)
    const reserveSpinner = ref(false)
    const cancelSpinner = ref(false)
    const deleteModal = ref(false)

    function goToEdit(){
        router.push({ name: role.value + '_edit_event', params: { id: selected_event.value.id } })
    }

    async function join(){
        const payload = {
            event_id: selected_event.value.id
        }

        reserveSpinner.value  = true

        await axios.post('/v2/events/join', payload).then((response) => {
            if(response.data.event.reserved) {
                store.dispatch('setSelectedEvent', response.data.event)
                store.dispatch('showToaster', {
                    open: true,
                    type: 'success',
                    message: 'You have successfully reserved event schedule'
                })
            } else {
                store.dispatch('showToaster', {
                    open: true,
                    type: 'error',
                    message: 'Sorry! Not allowed anymore to join the event!'
                })
            }
        }).catch((error) => {
            reserveSpinner.value = false
        })
        reserveSpinner.value  = false
    }

    async function cancel(){
        cancelSpinner.value = true

        const uuid = selected_event.value.attendees.find(x => (x.user_id === user.value.id && x.event_id === selected_event.value.id)).uuid
        await axios.post('/v2/events/'+ uuid + '/cancel').then((response) => {
            store.dispatch('setSelectedEvent', response.data.event)
            store.dispatch('showToaster', {
                open: true,
                type: 'success',
                message: 'You have successfully cancelled the event reservation.'
            })
        }).catch((error) => {
            cancelSpinner.value = false
        })
        cancelSpinner.value = false
    }

    async function deleteEvent(){
        await store.dispatch('toggleLoader')

        await axios.delete('/v2/events/'+ selected_event.value.uuid + '/delete').then((response) => {
            store.dispatch('showToaster', {
                open: true,
                type: 'success',
                message: 'Successfully deleted event'
            })

            router.push({
                name: role.value + '_events'
            })
            
            deleteModal.value = false
        })

        await store.dispatch('toggleLoader')
    }

    function showUpgradePlan(){
        store.dispatch('setUpgradePlan', {
            open: true,
            type: 'community event'
        })
    }

    watch(() => route.name, (newVal, oldVal) => {
        routeName.value = newVal
    })

</script>