<template>
    <Breadcrumb :bread-crumb="breadcrumb"/>

    <div v-if="showSpinner" class="flex w-full h-[400px] justify-center items-center">
        <Spinner spinner-color="#1F70D2"/>
    </div>

    <template v-else>
        <div v-if="details" class="flex flex-col lg:flex-row w-full gap-6 mt-4 mb-8">
            <div class="flex flex-col w-full lg:w-8/12 gap-4">

                <div class="flex flex-col w-full content-section bg-white min-h-[400px]">
                    <h2 class="header-title border-b border-gray-300 pb-3 mb-4">{{ details.title }}</h2>
                    <RichTextEditor :editable="false" class="preview-rich-text-box control-label" v-model="details.description"/>
                </div>

                <div class="flex flex-col w-full content-section bg-white">
                    <h2 class="header-title mb-4">Attendees {{ '(' + details.attendees.filter(x => x.user !== null).length + ')' }}</h2>
                    <div class="grid grid-cols-3 md:grid-cols-4 xl:grid-cols-6 gap-4">
                        <div v-for="attendee in details.attendees.filter(x => x.user !== null)" :key="attendee.id"  class="flex flex-col items-center justify-center group cursor-pointer">
                            <div class="group-hover:border-[4px] border-btn-blue rounded-full" @click="triggerProfileView(attendee.user)">
                                <Avatar
                                    v-model="attendee.user"
                                    :size="80"
                                />
                            </div>
                            <span class="font-[600] text-[11px] md:text-[13px] text-center">{{ attendee.user.name_en }}</span>
                            <span class="text-[11px] text-gray-600 text-center">{{attendee.role }}</span>
                        </div>
                    </div>
                </div>
            </div>

            <div class="flex w-full lg:w-4/12">
                <div class="flex flex-col border border-default-border rounded-lg h-[400px] w-full bg-white">
            
                    <div class="flex w-full gap-2 px-4 lg:px-9 pt-9 mb-5">
                        <div class="flex w-auto mt-1">
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M8 1C4.13542 1 1 4.13542 1 8C1 11.8646 4.13542 15 8 15C11.8646 15 15 11.8646 15 8C15 4.13542 11.8646 1 8 1Z" stroke="#051222" stroke-miterlimit="10"/>
                                <path d="M8 3.3335V8.5835H11.5" stroke="#051222" stroke-linecap="round" stroke-linejoin="round"/>
                            </svg>
                        </div>
                        <div class="flex flex-col">
                            <label class="control-label">{{ schedule }} (JST)</label> 
                            <a :href="'https://calendar.google.com/calendar/render?action=TEMPLATE&dates=' + moment(details.start).tz('Asia/Manila').format('YYYYMMDD') + getTimeforCalendar(details.start) +'%2F' + moment(details.end).tz('Asia/Manila').format('YYYYMMDD') + getTimeforCalendar(details.end) + '&details=' + details.description + '&location='+ details.link + '&text=' + details.title" 
                                :title="details.title"
                                target="_blank"
                                class="font-[400] text-[11px] md:text-[13px] text-btn-blue cursor-pointer"
                            >
                                Add to calendar
                            </a>
                        </div> 
                    </div>

                    <div class="flex w-full gap-2 px-4 lg:px-9 mb-5">
                        <!--student-->
                        <template v-if="role === 'student' && details.reserved">
                            <template v-if="details.link">
                                <a :href="details.link" 
                                    target="_blank"
                                    class="font-[400] text-[11px] md:text-[13px]"
                                >
                                    <div class="flex w-auto">
                                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M6.65405 8.77099C6.95668 9.17556 7.34277 9.51032 7.78614 9.75255C8.22952 9.99479 8.71981 10.1388 9.22375 10.1749C9.72769 10.211 10.2335 10.1383 10.7069 9.96173C11.1802 9.78515 11.6101 9.50883 11.9673 9.15151L14.0813 7.03749C14.7231 6.37298 15.0782 5.48297 15.0702 4.55915C15.0622 3.63534 14.6916 2.75164 14.0384 2.09838C13.3851 1.44512 12.5014 1.07457 11.5776 1.06654C10.6538 1.05851 9.76378 1.41365 9.09927 2.05546L7.88723 3.26045" stroke="#1F70D2" stroke-linecap="round" stroke-linejoin="round"/>
                                            <path d="M9.47276 7.36168C9.17014 6.9571 8.78404 6.62234 8.34067 6.38011C7.89729 6.13787 7.40701 5.99382 6.90306 5.95773C6.39912 5.92164 5.89331 5.99435 5.41994 6.17093C4.94657 6.34751 4.51671 6.62383 4.15953 6.98115L2.04551 9.09517C1.4037 9.75968 1.04856 10.6497 1.05659 11.5735C1.06462 12.4973 1.43517 13.381 2.08843 14.0343C2.74169 14.6875 3.62539 15.0581 4.54921 15.0661C5.47302 15.0742 6.36303 14.719 7.02754 14.0772L8.23253 12.8722" stroke="#1F70D2" stroke-linecap="round" stroke-linejoin="round"/>
                                        </svg>
                                        <label class="ml-2 text-btn-blue cursor-pointer">{{ details.link }}</label>
                                    </div>
                                </a>
                            </template>
                            
                            <template v-else-if="details.address">
                                <div class="flex w-auto">
                                    <svg width="12" height="17" viewBox="0 0 12 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M6.19257 1C3.32584 1 1 3.21369 1 5.94015C1 9.07732 4.46171 14.0488 5.73281 15.766C5.78557 15.8385 5.85472 15.8975 5.93462 15.9381C6.01453 15.9788 6.10291 16 6.19257 16C6.28222 16 6.37061 15.9788 6.45051 15.9381C6.53041 15.8975 6.59956 15.8385 6.65232 15.766C7.92342 14.0496 11.3851 9.07985 11.3851 5.94015C11.3851 3.21369 9.05929 1 6.19257 1Z" stroke="#1F70D2" stroke-linecap="round" stroke-linejoin="round"/>
                                        <path d="M6.19259 7.92362C7.14851 7.92362 7.92344 7.14869 7.92344 6.19277C7.92344 5.23684 7.14851 4.46191 6.19259 4.46191C5.23666 4.46191 4.46173 5.23684 4.46173 6.19277C4.46173 7.14869 5.23666 7.92362 6.19259 7.92362Z" stroke="#1F70D2" stroke-linecap="round" stroke-linejoin="round"/>
                                    </svg>
                                </div>
                                <a class="font-[400] text-[11px] md:text-[13px] text-btn-blue cursor-pointer">{{ details.address }}</a>
                            </template>
                        </template>

                        <!--admin-->
                        <template v-else-if="role === 'admin'">
                            <template v-if="details.link">
                                <a :href="details.link" 
                                    target="_blank"
                                    class="font-[400] text-[11px] md:text-[13px]"
                                >
                                    <div class="flex w-auto">
                                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M6.65405 8.77099C6.95668 9.17556 7.34277 9.51032 7.78614 9.75255C8.22952 9.99479 8.71981 10.1388 9.22375 10.1749C9.72769 10.211 10.2335 10.1383 10.7069 9.96173C11.1802 9.78515 11.6101 9.50883 11.9673 9.15151L14.0813 7.03749C14.7231 6.37298 15.0782 5.48297 15.0702 4.55915C15.0622 3.63534 14.6916 2.75164 14.0384 2.09838C13.3851 1.44512 12.5014 1.07457 11.5776 1.06654C10.6538 1.05851 9.76378 1.41365 9.09927 2.05546L7.88723 3.26045" stroke="#1F70D2" stroke-linecap="round" stroke-linejoin="round"/>
                                            <path d="M9.47276 7.36168C9.17014 6.9571 8.78404 6.62234 8.34067 6.38011C7.89729 6.13787 7.40701 5.99382 6.90306 5.95773C6.39912 5.92164 5.89331 5.99435 5.41994 6.17093C4.94657 6.34751 4.51671 6.62383 4.15953 6.98115L2.04551 9.09517C1.4037 9.75968 1.04856 10.6497 1.05659 11.5735C1.06462 12.4973 1.43517 13.381 2.08843 14.0343C2.74169 14.6875 3.62539 15.0581 4.54921 15.0661C5.47302 15.0742 6.36303 14.719 7.02754 14.0772L8.23253 12.8722" stroke="#1F70D2" stroke-linecap="round" stroke-linejoin="round"/>
                                        </svg>
                                        <label class="ml-2 text-btn-blue cursor-pointer">{{ details.link }}</label>
                                    </div>
                                </a>
                            </template>
                            
                            <template v-else-if="details.address">
                                <div class="flex w-auto">
                                    <svg width="12" height="17" viewBox="0 0 12 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M6.19257 1C3.32584 1 1 3.21369 1 5.94015C1 9.07732 4.46171 14.0488 5.73281 15.766C5.78557 15.8385 5.85472 15.8975 5.93462 15.9381C6.01453 15.9788 6.10291 16 6.19257 16C6.28222 16 6.37061 15.9788 6.45051 15.9381C6.53041 15.8975 6.59956 15.8385 6.65232 15.766C7.92342 14.0496 11.3851 9.07985 11.3851 5.94015C11.3851 3.21369 9.05929 1 6.19257 1Z" stroke="#1F70D2" stroke-linecap="round" stroke-linejoin="round"/>
                                        <path d="M6.19259 7.92362C7.14851 7.92362 7.92344 7.14869 7.92344 6.19277C7.92344 5.23684 7.14851 4.46191 6.19259 4.46191C5.23666 4.46191 4.46173 5.23684 4.46173 6.19277C4.46173 7.14869 5.23666 7.92362 6.19259 7.92362Z" stroke="#1F70D2" stroke-linecap="round" stroke-linejoin="round"/>
                                    </svg>
                                </div>
                                <a class="font-[400] text-[11px] md:text-[13px] text-btn-blue cursor-pointer">{{ details.address }}</a>
                            </template>
                        </template>
                       
                    </div>

                    <iframe v-if="renderComponent && details.address && !details.link" :src="'https://maps.google.com/maps?q=' + details.address +'&t=&z=13&ie=UTF8&iwloc=&output=embed&language=ja'" 
                        frameborder="0"
                        style="border:0; width: 100%; height: 290px;" 
                        allowfullscreen
                    >
                    </iframe>
                </div>
            </div>
        </div>
        <div v-if="details" class="flex flex-col w-full mb-24">
            <h2 class="header-title mb-4">Similar Events</h2>
            <div v-if="details.category" class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                <template v-for="event in details.category.similar_events.filter(x => x.uuid !== route.params.uuid)" :key="event.id">
                    <EventCard :event="event"/>
                </template>
            </div>
        </div>

        <ProfileViewModal
            :open="profileViewModal"
            :user="userDetails"
            @close="profileViewModal = false"
        />
    </template>
</template>

<script setup>
    import Breadcrumb from '@/components/layouts/dashboard/Breadcrumb.vue'
    import RichTextEditor from '@/components/common/RichTextEditor.vue'
    import EventCard from '@/components/common/cards/EventCard.vue'
    import Avatar from '@/components/common/Avatar.vue'
    import Spinner from '@/components/Spinner.vue'
    import { ref, computed, onMounted, nextTick } from 'vue'
    import { useStore } from 'vuex'
    import moment from 'moment-timezone'
    import { onBeforeRouteUpdate, useRoute, useRouter } from 'vue-router'
    import ProfileViewModal from '@/components/modals/ProfileViewModal.vue'

    const store = useStore()
    const route = useRoute()
    const router = useRouter()

    const user = computed(() => store.state.global.user)
    const role = computed(() => store.state.global.role)
    const details = computed(() => store.state.global.selectedEvent)
    const schedule = computed(() => {
        const from = moment(details.value.start).tz('Asia/Manila').format('dddd, MMM DD, YYYY') + ' at ' +  moment(details.value.start).tz('Asia/Manila').format('hh:mm A')
        const to = moment(details.value.end).tz('Asia/Manila').format('dddd, MMM DD, YYYY') + ' at ' +  moment(details.value.end).tz('Asia/Manila').format('hh:mm A') 
        return from + ' to ' + to
    })

    const breadcrumb = ref({
        events: 'Events',
        event_name: null
    })
    const renderComponent = ref(true)
    const showSpinner = ref(false)
    const profileViewModal = ref(false)
    const userDetails = ref({})

    function triggerProfileView(data) {
        userDetails.value = data;
        profileViewModal.value = true;
    }

    function getTimeforCalendar(date){
        return 'T' + moment(date).tz('Asia/Manila').format('HHmm') + '00Z+09:00'
    }

    async function getDetails(currentRoute){
        showSpinner.value = true

        await axios.get('/v2/events/' + currentRoute.params.uuid + '/details').then((response) => {
            details.value = response.data.event
            breadcrumb.value.event_name = response.data.event.title
            store.dispatch('setSelectedEvent', response.data.event)
        }).catch((error) => {
            showSpinner.value = false
        })

        showSpinner.value = false
    }

    async function reRenderComponent(){
        renderComponent.value = false
        await nextTick()
        renderComponent.value = true
    }

    onMounted(async () => {
        await getDetails(route)
        await reRenderComponent()
    })

    onBeforeRouteUpdate(async (to, from, next) => {
        await getDetails(to)
        await reRenderComponent()
        next()
    })
</script>

<style scoped>
    iframe {
        @apply rounded-b-lg border-b border-default-border;
    }
</style>