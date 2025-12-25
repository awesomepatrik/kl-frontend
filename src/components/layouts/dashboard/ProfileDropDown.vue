<template>
    <div class="relative flex flex-col" v-click-outside="clickedOutside">
        <div class="flex items-center w-full">
            <Avatar
                v-model="user"
                :size="38"
            />
            <p class="text-gray-800 text-sm hidden lg:flex mx-2 cursor-pointer" @click="showDropDown =! showDropDown">{{ user.name_en }}</p>
            <svg @click="showDropDown =! showDropDown" aria-haspopup="true" xmlns="http://www.w3.org/2000/svg" class="cursor-pointer icon icon-tabler icon-tabler-chevron-down hidden lg:flex text-black" width="20" height="20" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round">
                <path stroke="none" d="M0 0h24v24H0z" />
                <polyline points="6 9 12 15 18 9" />
            </svg>
        </div>

        <div v-if="showDropDown" class="hidden lg:flex flex-col bg-white h-auto absolute z-30 w-[388px] pl-3 pb-3 shadow-lg border border-gray-100 overflow-y-auto top-[40px] right-0 gap-1">
            <div class="flex w-full justify-end items-center h-[50px] pr-3">
                <svg @click="showDropDown =! showDropDown" class="cursor-pointer" width="20" height="21" viewBox="0 0 20 21" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M15.6562 6.07812L4.34253 14.4909" stroke="#EB2929" stroke-linecap="round" stroke-linejoin="round"/>
                    <path d="M4.34375 6.07812L15.6575 14.4909" stroke="#EB2929" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
            </div>

            <div class="flex w-full bg-white h-[86px] relative z-0">
                <div class="w-14 bg-white">
                </div>

                <div class="flex flex-col w-full bg-btn-blue pl-14 pt-2 text-white font-[500] text-[14px] leading-[21px]">
                    <span>{{ user.name_en }}</span>
                    <template v-if="role === 'student'" >
                        <div class="flex items-center gap-1 z-10">
                            <Coin/>{{user.points_balance}}
                        </div>
                        <div class="flex flex-col w-full items-end justify-center z-10  text-white font-[500] text-[11px] pr-6  tracking-[0.05em]">
                            <span>{{user.account_type.name}}</span>
                            <span v-if="user.account_type.name === 'Trial'" class="-mt-1">Expires on  {{ moment(user.trial_ends_at).format('MM/DD/YYYY') }} </span>
                        </div>
                    </template>

                    <template v-if=" role === 'teacher'">
                         <div class="flex flex-col w-full items-end z-10  text-white font-[500] text-[11px] leading-[21px] mt-7 pr-6 tracking-[0.05em]">
                            <span>Teacher</span>
                        </div>
                    </template>

                    <template v-if=" role === 'admin'">
                         <div class="flex flex-col w-full items-end z-10  text-white font-[500] text-[11px] leading-[21px] mt-7 pr-6 tracking-[0.05em]">
                            <span>Admin</span>
                        </div>
                    </template>
                </div>

                <svg class="absolute z-0" width="100" height="100" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="42" cy="42" r="42" fill="#F2AD24"/>
                </svg>
                <svg class="absolute z-0 ml-[11px] mt-[6px]" width="100" height="100" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="42" cy="42" r="42" fill="#20C98C"/>
                </svg>

                <div class="absolute z-0 h-[85px] w-[85px] ml-[5px] flex items-center justify-center bg-blue-100 rounded-full">
                    <Avatar
                        v-model="user"
                        :size="80"
                    />                   
                </div>                
                
                <svg class="absolute z-0 bottom-0 right-0  w-[196px]" width="196" height="55" viewBox="0 0 196 55" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <ellipse cx="113.5" cy="57.5" rx="113.5" ry="57.5" fill="#20C98C"/>
                </svg>
            </div>

            <!-- Temporary Hidden start-->
            <!--
                <div  v-if="role === 'student'" class="flex w-full items-center justify-between mt-5 px-3 mb-5">
                    <h2 class="font-[600] text-[20px] leading-[27px] tracking-[0.1em] text-black">学習目標</h2>
                </div>


                <template v-if="role === 'student'">
                    <div class="flex w-full flex-col px-3 gap-1 mb-5">
                        <span class="font-[500] text-[14px] leading-[20px] text-black">In your life</span>
                        <div class="w-full rounded-lg bg-gray-100 ">
                            <svg class="absolute -ml-3 mt-2" width="25" height="18" viewBox="0 0 25 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path opacity="0.2" d="M24.12 0C23.448 2.784 22.776 5.808 22.104 9.072C21.432 12.288 20.904 15.144 20.52 17.64H13.68L13.176 16.848C13.848 14.304 14.76 11.52 15.912 8.496C17.064 5.424 18.24 2.592 19.44 0H24.12ZM10.8 0C10.128 2.784 9.456 5.808 8.784 9.072C8.112 12.288 7.584 15.144 7.2 17.64H0.432L0 16.848C0.672 14.304 1.56 11.52 2.664 8.496C3.816 5.424 4.992 2.592 6.192 0H10.8Z" fill="#1F70D2"/>
                            </svg>
                        
                            <div class="w-full font-[400] italic text-[13px] leading-[20px] p-4 text-black">
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Netus augue dis volutpat vestibulum facilisis elit. Faucibus ultrices.
                            </div>

                        </div>
                    </div>

                    <div class="flex w-full flex-col px-3 gap-1">
                        <span class="font-[500] text-[14px] leading-[20px] text-black">For Studying</span>
                        <div class="w-full rounded-lg bg-gray-100 ">
                            <svg class="absolute -ml-3 mt-2" width="25" height="18" viewBox="0 0 25 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path opacity="0.2" d="M24.12 0C23.448 2.784 22.776 5.808 22.104 9.072C21.432 12.288 20.904 15.144 20.52 17.64H13.68L13.176 16.848C13.848 14.304 14.76 11.52 15.912 8.496C17.064 5.424 18.24 2.592 19.44 0H24.12ZM10.8 0C10.128 2.784 9.456 5.808 8.784 9.072C8.112 12.288 7.584 15.144 7.2 17.64H0.432L0 16.848C0.672 14.304 1.56 11.52 2.664 8.496C3.816 5.424 4.992 2.592 6.192 0H10.8Z" fill="#1F70D2"/>
                            </svg>

                            <div class="w-full font-[400] italic text-[13px] leading-[20px] text-black p-4">
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Netus augue dis volutpat vestibulum facilisis elit. Faucibus ultrices.
                            </div>
                        </div>
                    </div>
                </template>
             -->

            <div class="flex px-3 mt-5">
                <!-- <ButtonInnerBlue v-if="role === 'student'" :handle-click="goToMyPage" add-class="flex items-center justify-between w-full px-3">
                    <span>マイページ</span>
                    <svg width="51" height="8" viewBox="0 0 51 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M50.3536 4.35355C50.5488 4.15829 50.5488 3.84171 50.3536 3.64645L47.1716 0.464466C46.9763 0.269204 46.6597 0.269204 46.4645 0.464466C46.2692 0.659728 46.2692 0.976311 46.4645 1.17157L49.2929 4L46.4645 6.82843C46.2692 7.02369 46.2692 7.34027 46.4645 7.53553C46.6597 7.7308 46.9763 7.7308 47.1716 7.53553L50.3536 4.35355ZM0 4.5H50V3.5H0V4.5Z" fill="white"/>
                    </svg>
                </ButtonInnerBlue> -->

                <ButtonInnerBlue v-if="role !== 'student'" :handle-click="logout" :show-spinner="showSpinnerLogout" add-class="flex items-center justify-between w-full px-3">
                    <span>Logout</span>
                    <svg width="51" height="8" viewBox="0 0 51 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M50.3536 4.35355C50.5488 4.15829 50.5488 3.84171 50.3536 3.64645L47.1716 0.464466C46.9763 0.269204 46.6597 0.269204 46.4645 0.464466C46.2692 0.659728 46.2692 0.976311 46.4645 1.17157L49.2929 4L46.4645 6.82843C46.2692 7.02369 46.2692 7.34027 46.4645 7.53553C46.6597 7.7308 46.9763 7.7308 47.1716 7.53553L50.3536 4.35355ZM0 4.5H50V3.5H0V4.5Z" fill="white"/>
                    </svg>
                </ButtonInnerBlue>
            </div>

            <div v-if="role === 'student'" >
                <div v-if="user.account_type.is_subscription_based" class="flex w-full control-label justify-end">
                    IT英単語帳600のダウンロードは <a href="https://f.hubspotusercontent10.net/hubfs/6283663/IT%E7%95%99%E5%AD%A6%E3%82%AA%E3%83%B3%E3%83%A9%E3%82%A4%E3%83%B3%E9%96%A2%E9%80%A3/%E2%98%85Kredo%20Programming%20Vocabulary.pdf" target="_blank" class="text-blue-600 underline">こちら</a> から。
                </div>
            </div>
        </div>
    </div>
    
</template>
<script>
    import Coin from '@/components/common/svg/Coin.vue'
    import ButtonInnerBlue from '@/components/common/ButtonInnerBlue.vue'
    import Avatar from '@/components/common/Avatar.vue'
    import { ref, computed, watch, onMounted } from 'vue'
    import { useStore } from 'vuex'
    import { useRoute, useRouter } from 'vue-router'
    import vClickOutside from 'click-outside-vue3'
    import moment from 'moment'
    import { resizeAvatar } from '../../../helpers/formats'

    export default{
        directives:{
            clickOutside: vClickOutside.directive
        },
        components:{
            ButtonInnerBlue, Coin, Avatar
        },
        setup(){
            const showDropDown = ref(false)
            const showSpinnerLogout = ref(false)
            const store = useStore()
            const router = useRouter()
            const route = useRoute()
            const user = computed(() => store.state.global.user)
            const role = computed(() => store.state.global.role)

            function goToMyPage(){
                if(role.value === 'student'){
                    router.push({name: 'my_page'})
                    showDropDown.value = false
                }else{
                    showDropDown.value =! showDropDown.value
                }
            }

            async function logout(){
                showSpinnerLogout.value = true
                await store.dispatch('logout').then(async () =>{
                    if(localStorage.getItem('orig_kl_access_token')) {
                        localStorage.setItem('kl_access_token', localStorage.getItem('orig_kl_access_token'))
                        localStorage.removeItem('orig_kl_access_token')
                        await store.dispatch('getUser').then((response) => {
                            showSpinnerLogout.value = false
                            location.href= '/'
                        })
                    } else {
                        showSpinnerLogout.value = false
                        location.href = '/'
                    }
                })
            }

            function clickedOutside(){
                showDropDown.value = false
            }

            return{
                showDropDown,
                showSpinnerLogout,
                user,
                role,
                goToMyPage,
                logout,
                clickedOutside,
                moment,
                resizeAvatar
            }
        }
    }
</script>
<style scoped>
 @media (max-width: 600px){
    .myPage {
        display:none
    }
 }
</style>