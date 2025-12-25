<template>
<nav class="fixed w-full top-0 left-0 z-30 h-[60px] flex items-center md:items-stretch bg-white shadow">
    <div class="hidden md:flex w-full pr-6">
        <div class="w-full hidden md:flex">
            <div v-if="isMaskedUser" class="w-full flex absolute items-center justify-center z-100">
                <span class="bg-orange-300 px-2">Masked User Mode</span>
            </div>
            <div class="w-full flex items-center justify-end gap-4">
                <router-link :to="{name:'student_upgrade_plan'}" v-if="role === 'student' && user.account_type.is_subscription_based && !(user.previous_account_type_id === 5 && user.account_type_id === 7) && !['Community', 'Kredo Video Plan'].includes(user.account_type.name)" class="flex items-center justify-center bg-[#E9F1FB] rounded-lg font-[600] text-[11px] md:text-[13px] text-btn-blue w-[145px] h-[40px]">
                    Upgrade Plan
                </router-link>

                <div class="h-full flex items-center py-2" v-if="role === 'student' && !user.account_type.is_subscription_based && !demoEIAccounts.includes(user.email)">
                    <router-link :to="{name:'lesson_reservation'}" class="flex items-center justify-center text-white bg-btn-blue rounded-lg h-full w-[200px]">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        <span class="text-sm font-medium ml-2">レッスンを予約する</span>
                    </router-link>                    
                </div>                

                <div class="h-full flex items-center" v-if="role === 'teacher'">
                    <ButtonInnerBlue  :to="role + '_schedule'" add-class="h-[40px] w-[200px] font-normal">
                        <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M16 4.36994C16 3.76373 15.7592 3.18234 15.3305 2.75369C14.9019 2.32503 14.3205 2.08421 13.7143 2.08421H13.1429V1.52886C13.1429 1.22136 12.9064 0.957426 12.5989 0.942068C12.5217 0.938346 12.4445 0.950348 12.372 0.977349C12.2995 1.00435 12.2332 1.04579 12.1772 1.09915C12.1212 1.15251 12.0766 1.21668 12.0462 1.28779C12.0157 1.35889 12 1.43543 12 1.51278V2.08421H4V1.52886C4 1.22136 3.76357 0.957426 3.45607 0.942068C3.37881 0.938346 3.30159 0.950348 3.22911 0.977349C3.15662 1.00435 3.09037 1.04579 3.03437 1.09915C2.97837 1.15251 2.93379 1.21668 2.90333 1.28779C2.87286 1.35889 2.85715 1.43543 2.85714 1.51278V2.08421H2.28571C1.67951 2.08421 1.09812 2.32503 0.66947 2.75369C0.240816 3.18234 0 3.76373 0 4.36994V4.79851C0 4.8364 0.015051 4.87273 0.0418419 4.89953C0.0686328 4.92632 0.104969 4.94137 0.142857 4.94137H15.8571C15.895 4.94137 15.9314 4.92632 15.9582 4.89953C15.9849 4.87273 16 4.8364 16 4.79851V4.36994ZM0 14.6557C0 15.2619 0.240816 15.8433 0.66947 16.2719C1.09812 16.7006 1.67951 16.9414 2.28571 16.9414H13.7143C14.3205 16.9414 14.9019 16.7006 15.3305 16.2719C15.7592 15.8433 16 15.2619 16 14.6557V6.19137C16 6.16295 15.9887 6.1357 15.9686 6.11561C15.9485 6.09552 15.9213 6.08423 15.8929 6.08423H0.107143C0.0787268 6.08423 0.0514747 6.09552 0.0313815 6.11561C0.0112883 6.1357 0 6.16295 0 6.19137V14.6557ZM12.2857 7.22709C12.4552 7.22709 12.621 7.27736 12.7619 7.37154C12.9029 7.46573 13.0127 7.5996 13.0776 7.75622C13.1425 7.91284 13.1595 8.08519 13.1264 8.25146C13.0933 8.41773 13.0117 8.57045 12.8918 8.69033C12.7719 8.8102 12.6192 8.89184 12.4529 8.92491C12.2867 8.95798 12.1143 8.94101 11.9577 8.87613C11.8011 8.81126 11.6672 8.7014 11.573 8.56044C11.4788 8.41948 11.4286 8.25376 11.4286 8.08423C11.4286 7.85691 11.5189 7.63889 11.6796 7.47814C11.8404 7.31739 12.0584 7.22709 12.2857 7.22709ZM12.2857 10.0842C12.4552 10.0842 12.621 10.1345 12.7619 10.2287C12.9029 10.3229 13.0127 10.4567 13.0776 10.6134C13.1425 10.77 13.1595 10.9423 13.1264 11.1086C13.0933 11.2749 13.0117 11.4276 12.8918 11.5475C12.7719 11.6674 12.6192 11.749 12.4529 11.7821C12.2867 11.8151 12.1143 11.7982 11.9577 11.7333C11.8011 11.6684 11.6672 11.5585 11.573 11.4176C11.4788 11.2766 11.4286 11.1109 11.4286 10.9414C11.4286 10.7141 11.5189 10.496 11.6796 10.3353C11.8404 10.1745 12.0584 10.0842 12.2857 10.0842ZM9.42857 7.22709C9.5981 7.22709 9.76382 7.27736 9.90477 7.37154C10.0457 7.46573 10.1556 7.5996 10.2205 7.75622C10.2853 7.91284 10.3023 8.08519 10.2692 8.25146C10.2362 8.41773 10.1545 8.57045 10.0347 8.69033C9.91479 8.8102 9.76206 8.89184 9.59579 8.92491C9.42952 8.95798 9.25718 8.94101 9.10056 8.87613C8.94394 8.81126 8.81007 8.7014 8.71588 8.56044C8.6217 8.41948 8.57143 8.25376 8.57143 8.08423C8.57143 7.85691 8.66174 7.63889 8.82248 7.47814C8.98323 7.31739 9.20124 7.22709 9.42857 7.22709ZM9.42857 10.0842C9.5981 10.0842 9.76382 10.1345 9.90477 10.2287C10.0457 10.3229 10.1556 10.4567 10.2205 10.6134C10.2853 10.77 10.3023 10.9423 10.2692 11.1086C10.2362 11.2749 10.1545 11.4276 10.0347 11.5475C9.91479 11.6674 9.76206 11.749 9.59579 11.7821C9.42952 11.8151 9.25718 11.7982 9.10056 11.7333C8.94394 11.6684 8.81007 11.5585 8.71588 11.4176C8.6217 11.2766 8.57143 11.1109 8.57143 10.9414C8.57143 10.7141 8.66174 10.496 8.82248 10.3353C8.98323 10.1745 9.20124 10.0842 9.42857 10.0842ZM9.42857 12.9414C9.5981 12.9414 9.76382 12.9917 9.90477 13.0858C10.0457 13.18 10.1556 13.3139 10.2205 13.4705C10.2853 13.6271 10.3023 13.7995 10.2692 13.9658C10.2362 14.132 10.1545 14.2848 10.0347 14.4046C9.91479 14.5245 9.76206 14.6061 9.59579 14.6392C9.42952 14.6723 9.25718 14.6553 9.10056 14.5904C8.94394 14.5256 8.81007 14.4157 8.71588 14.2747C8.6217 14.1338 8.57143 13.9681 8.57143 13.7985C8.57143 13.5712 8.66174 13.3532 8.82248 13.1924C8.98323 13.0317 9.20124 12.9414 9.42857 12.9414ZM6.57143 10.0842C6.74096 10.0842 6.90668 10.1345 7.04763 10.2287C7.18859 10.3229 7.29845 10.4567 7.36333 10.6134C7.4282 10.77 7.44518 10.9423 7.4121 11.1086C7.37903 11.2749 7.29739 11.4276 7.17752 11.5475C7.05765 11.6674 6.90492 11.749 6.73865 11.7821C6.57238 11.8151 6.40004 11.7982 6.24341 11.7333C6.08679 11.6684 5.95292 11.5585 5.85874 11.4176C5.76456 11.2766 5.71429 11.1109 5.71429 10.9414C5.71429 10.7141 5.80459 10.496 5.96534 10.3353C6.12608 10.1745 6.3441 10.0842 6.57143 10.0842ZM6.57143 12.9414C6.74096 12.9414 6.90668 12.9917 7.04763 13.0858C7.18859 13.18 7.29845 13.3139 7.36333 13.4705C7.4282 13.6271 7.44518 13.7995 7.4121 13.9658C7.37903 14.132 7.29739 14.2848 7.17752 14.4046C7.05765 14.5245 6.90492 14.6061 6.73865 14.6392C6.57238 14.6723 6.40004 14.6553 6.24341 14.5904C6.08679 14.5256 5.95292 14.4157 5.85874 14.2747C5.76456 14.1338 5.71429 13.9681 5.71429 13.7985C5.71429 13.5712 5.80459 13.3532 5.96534 13.1924C6.12608 13.0317 6.3441 12.9414 6.57143 12.9414ZM3.71429 10.0842C3.88381 10.0842 4.04953 10.1345 4.19049 10.2287C4.33145 10.3229 4.44131 10.4567 4.50618 10.6134C4.57106 10.77 4.58803 10.9423 4.55496 11.1086C4.52189 11.2749 4.44025 11.4276 4.32038 11.5475C4.2005 11.6674 4.04778 11.749 3.88151 11.7821C3.71524 11.8151 3.54289 11.7982 3.38627 11.7333C3.22965 11.6684 3.09578 11.5585 3.0016 11.4176C2.90741 11.2766 2.85714 11.1109 2.85714 10.9414C2.85714 10.7141 2.94745 10.496 3.10819 10.3353C3.26894 10.1745 3.48696 10.0842 3.71429 10.0842ZM3.71429 12.9414C3.88381 12.9414 4.04953 12.9917 4.19049 13.0858C4.33145 13.18 4.44131 13.3139 4.50618 13.4705C4.57106 13.6271 4.58803 13.7995 4.55496 13.9658C4.52189 14.132 4.44025 14.2848 4.32038 14.4046C4.2005 14.5245 4.04778 14.6061 3.88151 14.6392C3.71524 14.6723 3.54289 14.6553 3.38627 14.5904C3.22965 14.5256 3.09578 14.4157 3.0016 14.2747C2.90741 14.1338 2.85714 13.9681 2.85714 13.7985C2.85714 13.5712 2.94745 13.3532 3.10819 13.1924C3.26894 13.0317 3.48696 12.9414 3.71429 12.9414Z" fill="white"/>
                        </svg>
                        <span class="ml-1 mt-1" >Create a Schedule</span>
                    </ButtonInnerBlue>
                </div>
                <div class="flex items-center">
                    <NotificationTray v-if="showNotifFeature"/>
                    <ProfileDropDown/>
                </div>
                
            </div>
        </div>
    </div>
    <div class="md:hidden flex w-full justify-center items-center bg-gray-900 relative text-white h-full shadow-md px-3">
        <div class="flex items-center w-full gap-3">
            <button @click="router.back()" class="cursor-pointer">
                <svg width="8" height="14" viewBox="0 0 8 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M7 1L1 7L7 13" stroke="white" stroke-linecap="square" stroke-linejoin="round"/>
                </svg>
            </button>
            
            <a href="/" class="flex w-auto">
                <SidebarLogoMobile/>
            </a>
        </div>
        
        <div class="flex items-center gap-1">
            <NotificationTray v-if="showNotifFeature"/>
            <button @click="sidebarHandler()">
                <svg width="30" height="16" viewBox="0 0 30 16" fill="#00000" xmlns="http://www.w3.org/2000/svg">
                    <line x1="20" y1="1" x2="30" y2="1" stroke="white" stroke-width="2"/>
                    <line x1="10" y1="8" x2="30" y2="8" stroke="white" stroke-width="2"/>
                    <line y1="15" x2="30" y2="15" stroke="white" stroke-width="2"/>
                </svg>
            </button>
        </div>
    </div>

</nav>

</template>

<script setup>
    import { useStore } from 'vuex'
    import { watch, computed, ref, onMounted } from 'vue'
    import { useRouter, useRoute } from 'vue-router'
    import ButtonInnerBlue from '@/components/common/ButtonInnerBlue.vue'
    import useEmitter from '@/composables/useEmitter'
    import SidebarLogoMobile from '@/components/common/svg/SidebarLogoMobile.vue'
    import ProfileDropDown from '@/components/layouts/dashboard/ProfileDropDown.vue'
    import NotificationTray from '@/components/layouts/dashboard/NotificationTray.vue'
    import { privateNotification, applicationEvents } from '@/helpers/notification.js'
    import { hasFeature } from '../../../helpers/feature-flag'

    const store = useStore()
    const router = useRouter()
    const route = useRoute()
    const role = computed(() => store.state.global.role)
    const emitter = useEmitter()

    const isDark = computed(() => store.state.global.isDark)
    const isNotificationsPanelOpen = computed(() => store.state.global.isNotificationsPanelOpen)
    const isSearchPanelOpen = computed(() => store.state.global.isSearchPanelOpen)
    const isMobileSubMenuOpen = computed(() => store.state.global.isMobileSubMenuOpen)
    const isMobileMainMenuOpen = computed(() => store.state.global.isMobileMainMenuOpen)
    const user = computed(() => store.state.global.user)
    const isSidebarOpen = computed(() => store.state.global.isSidebarOpen)
    const toggleSideBar = ref(isSidebarOpen.value)
    const showNotifFeature = ref(false)

    const userAvatarOpen = ref(false)

    const isMaskedUser = ref(false)

	const demoEIAccounts = [
  	    'demo-english-innovations@mail.com'
	]	        

    function toggleUserAvatarOpen() {
    userAvatarOpen.value = !userAvatarOpen.value
    }

    function toggleMobileSubMenu() {
        store.commit('TOGGLE_MOBILE_SUB_MENU', !this.isMobileSubMenuOpen)
    }
    function toggleMobileMainMenu() {
        store.commit('TOGGLE_MOBILE_MAIN_MENU', !this.isMobileMainMenuOpen)
    }
    function toggleNotificationsPanel() {
        store.commit('TOGGLE_NOTIFICATION_PANNEL', !this.isNotificationsPanelOpen)
    }
    function toggleSearchPanel() {
        store.commit('TOGGLE_SEARCH_PANNEL', !this.isSearchPanelOpen)
    }
    function toggleTheme() {
        store.commit('TOGGLE_THEME', !this.isDark)
    }

    function logout() {
        store.dispatch('logout').then(async () => {
            if(localStorage.getItem('orig_kl_access_token')) {
                localStorage.setItem('kl_access_token', localStorage.getItem('orig_kl_access_token'))
                localStorage.removeItem('orig_kl_access_token')
                await store.dispatch('getUser').then((response) => {
                    location.href= '/'
                })
            } else {
                location.href = '/login'
            }
        })
    }

    function sidebarHandler(){
        if(isSidebarOpen.value)
            store.commit('TOGGLE_SIBEBAR',false)
        else
            store.commit('TOGGLE_SIBEBAR',true)
    }

    onMounted(() => {

        applicationEvents(user.value.id, '.account-type-updated', (events = {lists:[]}) => {
            localStorage.setItem('Before', events.previous_account_type.name.toLowerCase())
            localStorage.setItem('After', events.new_account_type.name.toLowerCase())
        });

        if(!import.meta.env.PROD || hasFeature('PUSH_NOTIFICATIONS')){

            privateNotification(user.value.id, (notifications = {lists:[]}) => {
                store.dispatch('getPrivateNotifications', {
                    notifications
                })
            })
            
             // Get notifications
            store.dispatch('getNotifications', {
                role: role.value
            })

            showNotifFeature.value = true
        }

        if(localStorage.getItem('orig_kl_access_token')) {
            isMaskedUser.value = true
        }

        emitter.on('toggle-logout', () => {
            logout()
        })
    })

</script>

<style scoped>
    .button-red-color{
        background-color: #D64545;
    }
</style>

