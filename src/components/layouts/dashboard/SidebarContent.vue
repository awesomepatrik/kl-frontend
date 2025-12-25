<template>
    <div class="flex flex-col h-full">
        <div class="flex w-full items-center justify-end p-[18px] border-b md:border-0 border-gray-800 flex md:hidden">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512" 
                class="w-4 fill-current text-white cursor-pointer"
                @click="toggleSideBar"
            >
                <path d="M310.6 361.4c12.5 12.5 12.5 32.75 0 45.25C304.4 412.9 296.2 416 288 416s-16.38-3.125-22.62-9.375L160 301.3L54.63 406.6C48.38 412.9 40.19 416 32 416S15.63 412.9 9.375 406.6c-12.5-12.5-12.5-32.75 0-45.25l105.4-105.4L9.375 150.6c-12.5-12.5-12.5-32.75 0-45.25s32.75-12.5 45.25 0L160 210.8l105.4-105.4c12.5-12.5 32.75-12.5 45.25 0s12.5 32.75 0 45.25l-105.4 105.4L310.6 361.4z"/>
            </svg>
        </div>
        
        <div class="flex items-center md:mt-4 gap-3 px-6 mb-3 hidden md:flex">
            <a href="/" class="">
                <AppLogo/>
                <!-- <SidebarLogo/> -->
            </a>
        </div>
        
        <div class="flex flex-col overflow-hidden overflow-y-auto h-full scrollbar">
            <!--Avatar when mobile mode-->
            <div v-if="user" class="flex md:hidden py-4 px-6 gap-1 w-full justify-between border-b border-gray-800 shadow-inner">
                <Avatar
                    v-model="user"
                    :size="38"
                />
                <div class="flex flex-col justify-between">
                    <label v-if="user.name_en" class="font-semibold text-[13px] text-white">{{ user.name_en }}</label>
                    <label v-if="user.account_type && user.account_type.name" class="text-[11px] text-white">{{ user.account_type.name }}</label>
                </div>
            </div>
             <!-- Students Links -->
            <StudentLinks v-if="role === 'student'"/>

            <!-- Teacher Links -->
            <TeacherLinks v-if="role === 'teacher'"/>

            <!-- Admin Links -->
            <AdminLinks v-if="role === 'admin'"/>

            <div class="flex flex-col border-t border-gray-800">
                <div class="flex flex-col p-6">
                    <a v-if="role == 'student' && user.account_type.is_subscription_based && user.account_type_id != trial && hideWhenCommunityPlan" href="https://share.hsforms.com/1TdqECJbMRq2dXKqTKhf3zg3qoi7" target="_blank" class="flex items-center text-gray-400 mb-1 hover:text-white py-2 px-3 rounded-md hover:bg-blue-600">
                        <button v-if="role == 'student'" class="flex items-center text-[14px]" >
                            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path>
                            </svg>
                            <span class="ml-2">キャリアサポート</span>
                        </button>
                    </a>

                    <router-link v-if="role == 'student' || role =='teacher'" :to="{name: role+'_account_settings'}" :class="route.name === role+'_account_settings' ? active_link : default_link">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                        <span v-if="role == 'student' && demoEI.includes(user.email)" class="ml-2">Setting</span>
                        <span v-else-if="role == 'student'" class="ml-2">アカウント設定</span>
                        <span v-else class="ml-2">Account Settings</span>
                    </router-link>
                
                    <router-link v-if="role == 'student' && !demoEI.includes(user.email)" :to="{name: role+'_help'}" :class="route.name === role+'_help' ? active_link : default_link">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span class="ml-2">ヘルプ</span>
                    </router-link>

                    <!-- Questionnaire -->
                    <!-- <router-link v-if="role == 'student' && !demoEI.includes(user.email)" :to="{name: role+'_feedback'}" :class="route.name === role+'_feedback' ? active_link : default_link">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span class="ml-2">アンケート</span>
                    </router-link> -->

                    <button class="flex items-center text-gray-400 hover:text-white py-2 px-3 rounded-md hover:bg-blue-600" @click="logout()">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                        </svg>
                        <span v-if="role == 'student' && !demoEI.includes(user.email)" class="ml-2">ログアウト</span>
                        <span v-else class="ml-2">Logout</span>
                    </button>
                </div>
            
                <p class="font-[400] text-[11px] tracking-[0.1em] footer-text m-6">© KREDO JAPAN 株式会社 <br> 2022-2023 All rights reserved.</p>
            </div>
        </div>
       

    </div>
</template>

<script setup>
    import { useStore } from 'vuex'
    import { ref, watch, onMounted, computed, nextTick } from 'vue'
    import { useRoute, useRouter } from 'vue-router'
    import useEmitter from '@/composables/useEmitter'
    import ButtonInnerBlue from '@/components/common/ButtonInnerBlue.vue'
    import TeacherLinks from '@/components/layouts/dashboard/links/TeacherLinks.vue'
    import AdminLinks from '@/components/layouts/dashboard/links/AdminLinks.vue'
    import StudentLinks from '@/components/layouts/dashboard/links/StudentLinks.vue'
    import SidebarLogo from '@/components/common/svg/SidebarLogo.vue'
    import AppLogo from '@/components/common/AppLogo.vue'
    import Avatar from '@/components/common/Avatar.vue'
    import { trial } from '../../../enums/account-types'		
    
    const store = useStore()
    const route = useRoute()
    const router = useRouter()
    const emitter = useEmitter()
    
    const link_style = 'flex w-full cursor-pointer items-center mb-1 px-3 py-2 rounded-md text-[14px] font-[400] tracking-[0.1em]'
    const default_link = link_style + ' text-gray-400 hover:text-white hover:bg-blue-600'
    const active_link = link_style + ' text-gray-100 bg-blue-700'
    
    const user = computed(() => store.state.global.user)
    const role = computed(() => store.state.global.role)
    const showMenu1 = ref(false)
    const showSubMenu1 = ref(false)
    const showMenu2 = ref(false)
    const renderComponent = ref(false)
    const demoEI = ref([
        'demo-english-innovations@mail.com'
    ])

    const hideWhenCommunityPlan = computed(() => {
        user.value.account_type.name != 'Community'
    })
    
    function toggleSideBar(){
        store.dispatch('toggleSideBar',false)
    }
    
    function logout() {
        emitter.emit('toggle-logout')
    }
    
</script>

<style scoped>
    .dropdown-menu {
        transition: 300ms;
    }
    svg.rotate-90 {
        transform: rotate(90deg);
    }
    svg.rotate-180 {
        transform: rotate(180deg);
    }
    
    .footer-text{
        color:#B7C0CB
    }

    .scrollbar::-webkit-scrollbar {
        width: 5px;
        height: 20px;
    }

    .scrollbar::-webkit-scrollbar-track {
        /* background: #f7f4ed; */
        background-color: rgb(17 24 39 )
    }

    .scrollbar::-webkit-scrollbar-thumb {
        @apply bg-blue-500;
        border-radius: 10px;
    }

    .scrollbar::-webkit-scrollbar-thumb:hover {
        /* background: #c0a0b9; */
        background: white;
    }
</style>