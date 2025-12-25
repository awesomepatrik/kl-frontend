<template>
    <div @click="goToDetails(eventValue)" v-if="eventValue" class="flex flex-col border border-default-border hover:border-btn-blue rounded-lg p-7 bg-white cursor-pointer">
        <div class="flex w-full items-center justify-between mb-4">
            <EventCalendarDate :date="eventValue.start"/>

            <!--Admin controls and student bookmark-->
            <div v-if="role === 'admin'" class="flex gap-2">
                
                <template v-if="moment(eventValue.start).tz('Asia/Manila') >= moment(new Date()).tz('Asia/Manila')">
                    <div @click.stop="router.push({name: role + '_edit_event', params: { uuid: eventValue.uuid } })" class="flex w-[40px] h-[40px] justify-center items-center rounded-lg bg-control-blue shadow-md border hover:border-btn-blue">
                        <svg width="17" height="16" viewBox="0 0 17 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M9.89132 2.67383L1.07858 11.4872C1.03424 11.5317 1.00223 11.5878 0.986982 11.6482L0.0101745 15.5689C-0.0190447 15.6869 0.0156372 15.8124 0.10177 15.8985C0.166941 15.9637 0.255742 15.9998 0.346575 15.9998C0.374397 15.9998 0.402854 15.9964 0.430549 15.9894L4.35125 15.0124C4.41235 14.9972 4.46787 14.9653 4.51221 14.921L13.3257 6.10822L9.89132 2.67383Z" fill="#1F70D2"/>
                            <path d="M15.5091 1.4725L14.5281 0.491501C13.8724 -0.164151 12.7297 -0.163516 12.0748 0.491501L10.8732 1.69317L14.3074 5.12743L15.5091 3.92576C15.8366 3.59838 16.017 3.16264 16.017 2.6992C16.017 2.23576 15.8366 1.80001 15.5091 1.4725Z" fill="#1F70D2"/>
                        </svg>
                    </div>
                
                    <div v-if="attendees_count === 0" @click.stop="deleteModal = true" class="flex w-[40px] h-[40px] justify-center items-center rounded-lg bg-control-blue shadow-md border hover:border-btn-blue" >
                        <svg width="17" height="18" viewBox="0 0 17 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M1 4.2002H2.6H15.4" stroke="#D24B46" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                            <path d="M13.8 4.2V15.4C13.8 15.8243 13.6314 16.2313 13.3313 16.5314C13.0313 16.8314 12.6243 17 12.2 17H4.19998C3.77563 17 3.36866 16.8314 3.0686 16.5314C2.76855 16.2313 2.59998 15.8243 2.59998 15.4V4.2M4.99998 4.2V2.6C4.99998 2.17565 5.16855 1.76869 5.46861 1.46863C5.76866 1.16857 6.17563 1 6.59998 1H9.79998C10.2243 1 10.6313 1.16857 10.9313 1.46863C11.2314 1.76869 11.4 2.17565 11.4 2.6V4.2" stroke="#D24B46" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                            <path d="M6.59998 8.2002V13.0002" stroke="#D24B46" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                            <path d="M9.79999 8.2002V13.0002" stroke="#D24B46" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>
                    </div>
                </template>

                <div v-else class="w-auto p-2 rounded-lg bg-gray-300 control-label-bold text-centers">
                    Reservation Closed
                </div>
                
            </div>

            <template v-else>
                <svg @click.stop="checkBookmark" class="cursor-pointer" :class="eventValue.bookmarked ? 'text-btn-blue' : 'text-white'" width="18" height="17" viewBox="0 0 18 17" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                    <path d="M9.47553 1.08156L10.7696 5.06434C10.9704 5.68237 11.5464 6.10081 12.1962 6.10081H16.3839C16.8683 6.10081 17.0697 6.72062 16.6778 7.00532L13.2899 9.46681C12.7641 9.84878 12.5442 10.5258 12.745 11.1439L14.0391 15.1266C14.1887 15.5873 13.6615 15.9704 13.2696 15.6857L9.88168 13.2242C9.35595 12.8422 8.64405 12.8422 8.11832 13.2242L4.73037 15.6857C4.33851 15.9704 3.81127 15.5873 3.96095 15.1266L5.25503 11.1439C5.45584 10.5258 5.23585 9.84878 4.71012 9.46681L1.32217 7.00532C0.930313 6.72062 1.1317 6.10081 1.61606 6.10081H5.8038C6.45364 6.10081 7.02958 5.68237 7.23039 5.06434L8.52447 1.08156C8.67415 0.620905 9.32585 0.620901 9.47553 1.08156Z" stroke="#1F70D2"/>
                </svg>
            </template>
        </div>

        <div class="flex flex-col justify-between h-full">
            <!--Title and description-->
            <div class="flex flex-col h-auto mb-3 gap-1">
                <div v-if="role === 'admin'" class="p-1 rounded-lg shadow-lg bg-gray-200 text-[11px] md:text-[13px] w-20 text-center" :class="eventValue.is_published ? 'text-btn-blue' : 'text-black'">
                    {{ eventValue.is_published ? 'Published' : 'Draft' }}
                </div>
                <h2 class="font-[600] text-[16px] md:text-[20px]">{{ eventValue.title }}</h2>
                <div class="text-[11px] md:text-[13px] font-[400] text-gray-400 max-h-14 truncate overflow-hidden" v-html="eventValue.description"></div>
            </div>

            <div class="flex flex-col gap-1 mb-3">
                <!--Time -->
                <div class="flex w-full gap-2">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M8 1C4.13542 1 1 4.13542 1 8C1 11.8646 4.13542 15 8 15C11.8646 15 15 11.8646 15 8C15 4.13542 11.8646 1 8 1Z" stroke="#051222" stroke-miterlimit="10"/>
                        <path d="M8 3.3335V8.5835H11.5" stroke="#051222" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                    <span class="control-label">{{ moment(eventValue.start).tz('Asia/Manila').format('HH:mm') + ' ~ ' + moment(eventValue.end).tz('Asia/Manila').format('HH:mm')  }} (JST)</span>
                </div>

                <!-- Location or link -->
                <div v-if="role === 'admin' || (role === 'student' && eventValue.reserved)" class="flex w-full gap-2">
                    <!--Link-->
                    <template v-if="eventValue.address">
                        <svg width="16" height="16" viewBox="0 0 12 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M6.19257 1C3.32584 1 1 3.21369 1 5.94015C1 9.07732 4.46171 14.0488 5.73281 15.766C5.78557 15.8385 5.85472 15.8975 5.93462 15.9381C6.01453 15.9788 6.10291 16 6.19257 16C6.28222 16 6.37061 15.9788 6.45051 15.9381C6.53041 15.8975 6.59956 15.8385 6.65232 15.766C7.92342 14.0496 11.3851 9.07985 11.3851 5.94015C11.3851 3.21369 9.05929 1 6.19257 1Z" stroke="#1F70D2" stroke-linecap="round" stroke-linejoin="round"/>
                            <path d="M6.19265 7.92362C7.14857 7.92362 7.9235 7.14869 7.9235 6.19277C7.9235 5.23684 7.14857 4.46191 6.19265 4.46191C5.23672 4.46191 4.46179 5.23684 4.46179 6.19277C4.46179 7.14869 5.23672 7.92362 6.19265 7.92362Z" stroke="#1F70D2" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>
                        <span class="font-[400] text-[11px] md:text-[13px] text-btn-blue">{{ eventValue.address }}</span>
                    </template>
                    
                    <!--Location-->
                    <template v-else>
                        <svg  width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M6.65405 8.77099C6.95668 9.17556 7.34277 9.51032 7.78614 9.75255C8.22952 9.99479 8.71981 10.1388 9.22375 10.1749C9.72769 10.211 10.2335 10.1383 10.7069 9.96173C11.1802 9.78515 11.6101 9.50883 11.9673 9.15151L14.0813 7.03749C14.7231 6.37298 15.0782 5.48297 15.0702 4.55915C15.0622 3.63534 14.6916 2.75164 14.0384 2.09838C13.3851 1.44512 12.5014 1.07457 11.5776 1.06654C10.6538 1.05851 9.76378 1.41365 9.09927 2.05546L7.88723 3.26045" stroke="#1F70D2" stroke-linecap="round" stroke-linejoin="round"/>
                            <path d="M9.47276 7.36168C9.17014 6.9571 8.78404 6.62234 8.34067 6.38011C7.89729 6.13787 7.40701 5.99382 6.90306 5.95773C6.39912 5.92164 5.89331 5.99435 5.41994 6.17093C4.94657 6.34751 4.51671 6.62383 4.15953 6.98115L2.04551 9.09517C1.4037 9.75968 1.04856 10.6497 1.05659 11.5735C1.06462 12.4973 1.43517 13.381 2.08843 14.0343C2.74169 14.6875 3.62539 15.0581 4.54921 15.0661C5.47302 15.0742 6.36303 14.719 7.02754 14.0772L8.23253 12.8722" stroke="#1F70D2" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>
                        <a :href="'http://' + eventValue.link" target="_blank" class="font-[400] text-[11px] md:text-[13px] text-btn-blue">{{ eventValue.link }}</a>
                    </template>
                </div>
            </div>
        </div>

        <div class="flex w-full items-center justify-end gap-1 mb-3">
            <span class="font-[400] text-[10px] md:text-[11px] text-gray-400"> {{ attendees_count }} attendees • </span>
            <span class="font-[400] text-[10px] md:text-[11px] text-red-600"> {{  eventValue.slots - attendees_count }} spots left </span>
        </div>

        <div v-if="role === 'student'" class="h-[50px]">
            <button v-if="moment(eventValue.start) < moment(new Date())" type="button" class="w-full h-[50px] bg-gray-300 rounded-lg control-label-bold relative">
                Reservation closed
            </button>
            <ButtonOuterRed v-else-if="eventValue.reserved" add-class="w-full relative" :disabled="!eventValue.can_join">
                Cancel Reservation
            </ButtonOuterRed>
            <ButtonInnerBlue @click="showUpgradePlan" v-else-if="!eventValue.can_join" add-class="w-full relative" :disabled="!eventValue.can_join">
                <img v-if="!eventValue.can_join" src="../../../assets/lock1.png" class="w-6 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"/>
                Reserve a seat
            </ButtonInnerBlue>
            <ButtonInnerBlue v-else add-class="w-full relative">
                Reserve a seat
            </ButtonInnerBlue>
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
    import ButtonInnerBlue from '@/components/common/ButtonInnerBlue.vue'
    import ButtonOuterRed from '@/components/common/ButtonOuterRed.vue'
    import EventCalendarDate from '@/components/common/EventCalendarDate.vue'
    import ConfirmationAlertModal from '@/components/modals/ConfirmationAlertModal.vue'
    import { ref, watch, computed } from 'vue'
    import { useRoute, useRouter } from 'vue-router'
    import { useStore } from 'vuex'
    import moment from 'moment-timezone'

    const props = defineProps({
        event: {
            type: Object,
            default: null
        }
    })
    const emit = defineEmits(['onBookmark'])

    const router = useRouter()
    const route = useRoute()
    const store = useStore()

    const role = computed(() => store.state.global.role)
    const attendees_count = computed(() => {
        return eventValue.value.attendees.filter(x => x.role_id === 3).length
    })

    const eventValue = ref(props.event)
    const deleteModal = ref(false)

    async function checkBookmark(){
        eventValue.value.bookmarked =! eventValue.value.bookmarked
        await axios.post('/v2/events/bookmark', {event_id: eventValue.value.id, checked: eventValue.value.bookmarked})
    }

    function goToDetails(event){
        router.push({name: role.value + '_event_details', params: { uuid: event.uuid}})
    }

    async function deleteEvent(){
        await store.dispatch('toggleLoader')

        await axios.delete('/v2/events/'+ eventValue.value.uuid + '/delete').then((response) => {
            store.dispatch('showToaster', {
                open: true,
                type: 'success',
                message: 'Successfully deleted event'
            })

            if( route.name === role.value + '_events')
                router.go()
            else{
                router.push({
                    name: role.value + '_events'
                })
            }
            deleteModal.value = false
        })

        await store.dispatch('toggleLoader')
    }

    function getImageUrl(url) {
        return new URL(url, import.meta.url).href
    }

    function showUpgradePlan(){
        store.dispatch('setUpgradePlan', {
            open: true,
            type: 'community event'
        })
    }

    watch(() => props.events, (newVal, oldVal) => {
        eventValue.value = newVal
    })

</script>