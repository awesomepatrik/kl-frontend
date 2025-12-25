<template>
    <div class="flex flex-col h-full w-12 flex items-center justify-center relative" v-click-outside="hideTray">
        <button class="relative cursor-pointer text-blue-900 hidden md:flex"  @click="showTray =! showTray">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-8 h-8 icon icon-tabler icon-tabler-bell text-white md:text-blue-600" viewBox="0 0 24 24" stroke-width="1" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round">
                <path stroke="none" d="M0 0h24v24H0z"></path>
                <path d="M10 5a2 2 0 0 1 4 0a7 7 0 0 1 4 6v3a4 4 0 0 0 2 3h-16a4 4 0 0 0 2 -3v-3a7 7 0 0 1 4 -6"></path>
                <path d="M9 17v1a3 3 0 0 0 6 0v-1"></path>
            </svg>
            <div class="w-5 h-5 text-xs rounded-full text-white bg-blue-600 border border-white absolute inset-0 mt-3 ml-5 flex items-center justify-center" v-if="unreadNotifications > 0">
                {{unreadNotifications}}
            </div>
        </button>
        <button class="relative cursor-pointer text-blue-900 flex md:hidden"  @click="showTray =! showTray">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-8 h-8 icon icon-tabler icon-tabler-bell text-white md:text-blue-600" viewBox="0 0 24 24" stroke-width="1" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round">
                <path stroke="none" d="M0 0h24v24H0z"></path>
                <path d="M10 5a2 2 0 0 1 4 0a7 7 0 0 1 4 6v3a4 4 0 0 0 2 3h-16a4 4 0 0 0 2 -3v-3a7 7 0 0 1 4 -6"></path>
                <path d="M9 17v1a3 3 0 0 0 6 0v-1"></path>
            </svg>
            <div class="w-5 h-5 text-xs rounded-full text-white bg-blue-600 border border-white absolute inset-0 mt-3 ml-5 flex items-center justify-center" v-if="unreadNotifications > 0">
                {{unreadNotifications}}
            </div>
        </button>
        <ul class="h-80 w-80 bg-white mt-96 absolute right-0" :class="showTray ? '': 'hidden'">
            <li class="w-full text-right text-sm font-light text-blue-600 p-2 ">
                <router-link @click="showTray = false" :to="{name: role + '_notifications'}">All Notifications</router-link>
            </li>
            <li class="flex w-full">
                <ul class="h-64 w-full overflow-hidden overflow-y-auto">
                    <li class="flex w-full justify-between bg-white hover:bg-gray-100 items-center" v-for="item in notifications" :key="item.id">
                        <div class="flex w-full justify-center items-center px-4 py-2">
                            
                            <div class="flex items-center justify-center h-8 w-8 text-green-500 bg-green-100 rounded-full mr-3" v-if="item.data.active">
                                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                                    <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
                                </svg>
                            </div>
                            <div class="flex items-center justify-center h-8 w-8 text-red-500 bg-red-100 rounded-full mr-3" v-else>
                                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                                    <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </div>
                            <div class="flex-1">
                                <h4 v-if="!!item.data.message" class="text-sm font-medium text-gray-800">{{ item.data.message }}</h4>
                                <h6 v-if="!!item.data.created_at" class="text-sm font-medium text-gray-800">{{ moment(item.data.created_at).format('YYYY-MM-DD') }} at {{ moment(item.data.created_at).format('HH:mm') }} {{ item.data.timezone }}</h6>
                            </div>
                            <a v-if="!!item.data.created_at" href="#" class="text-xs font-light text-gray-500">{{timePast(item.data.created_at)}}</a>
                        </div>
                    </li>
                </ul>
            </li>
        </ul>
    </div>
</template>

<script>
    import { watch, onMounted, computed, ref } from 'vue'
    import { useRouter, useRoute } from 'vue-router';
    import { useStore } from 'vuex';
    import moment from 'moment'
    import {all, TYPES, FEEDBACK, markAsRead} from '@/helpers/notification.js'
    import {timePast} from '@/helpers/formats'
    import vClickOutside from 'click-outside-vue3'

    export default{
        directives:{
            clickOutside: vClickOutside.directive
        },
        setup(){
            const store = useStore();
            const showTray = ref(false)
            const route = useRoute()
            const router = useRouter()
            const role = computed(() => store.state.global.role )
            const incomingNotification = computed(() => store.state.global.privateNotifications)
            const isReadNotification = computed(() => store.state.global.isReadNotification)
            const notifications = ref([])
            let unreadNotifications = ref(0)
            
            function gotoNotification(){
                router.push({name: role.value + '_notifications'})
            }

            function hideTray()
            { 
                showTray.value = false
            }
            
            watch(() => showTray.value, status => {
                if (status) {
                    let lists = [];
                    unreadNotifications.value = 0
                    notifications.value.map( (each) => {
                        if(!each.read_at) {
                            each.read_at = new Date();
                            lists.push(each.id);
                        }
                    })
                    if (lists.length > 0) markAsRead(lists)

                } else {
                    if (unreadNotifications.value > 0) unreadNotifications.value = 0
                }
                store.dispatch('getIsReadNotifications', status)
            }, {immediate: true})

            watch(isReadNotification, status => {
                if(status) unreadNotifications.value = 0
            }, {immediate: true})

            watch(incomingNotification, async (newData) => {
            let {id, type} = newData
            if (Object.values(TYPES).includes(type) || !Object.values(FEEDBACK).includes(type)) {
                notifications.value.unshift({id, type, read_at:null, data: {...newData}})
                unreadNotifications.value += 1
            }
            })

            onMounted(() => {
                all( (entries) => {
                    notifications.value = [...entries.filter( (each) => Object.values(TYPES).includes(each.type) )]
                    unreadNotifications.value = notifications.value.reduce((inc, val) => !val.read_at ? inc + 1 : inc, 0)
                }) 
            })
            
            return {
                unreadNotifications,
                gotoNotification,
                notifications,
                role,
                showTray,
                moment,
                timePast,
                hideTray
            }
        }
}
</script>
<style scoped></style>