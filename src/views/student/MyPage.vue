<template>
    <div v-if="user" class="content-section flex flex-col lg:flex-row w-full bg-white gap-6 mb-8">
        <div class="w-full lg:w-2/12 flex flex-col items-center gap-4">
            <Avatar
                v-model="user"
                :size="140"
                :editable="currentUser.id === user.id ?  true : false"
            />
            <ButtonOuterBlue @click="profileModal = true" add-class="w-full">プロフィールを見る</ButtonOuterBlue>
        </div>

        <div class="w-full lg:w-11/12 flex flex-col">

            <div class="flex w-full items-start justify-between">
                <div class="flex flex-col">
                    <div class="flex items-center w-full gap-1">
                        <h2 class="header-title">{{ user.name_en }}</h2>
                        <span class="px-2 bg-gray-200 rounded-lg font-[400] text-[11px]">{{ user.account_type.name }}</span>
                    </div>
                    <span class="control-label opacity-50">{{ user.email }}</span>
                </div>

                <ProfileSocialMedia :user="user"/>
            </div>

            <div class="flex flex-col xl:flex-row item-center lg:justify-between w-full mt-3 gap-4">
                <div class="flex gap-4 flex-col lg:flex-row">
                    <div class="flex flex-col w-full xl:w-auto border-dashed border border-[#F59E0B] rounded-lg gap-1 p-3">
                        <div class="flex">
                            <label class="flex gap-1 items-center font-[600] text-[14px] md:text-[16px] text-[#F59E0B] tracking-wider">
                                <Coin class="mt-[1px]"/> {{ user.points_balance }}
                            </label>
                            <label class="flex flex-row w-full items-center justify-end">
                                <svg @click="pointsInfoModal = true" class="cursor-pointer" width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M7 0C3.1402 0 0 3.1402 0 7C0 10.8598 3.1402 14 7 14C10.8598 14 14 10.8598 14 7C14 3.1402 10.8598 0 7 0ZM7 2.87C7.17998 2.87 7.35592 2.92337 7.50557 3.02336C7.65522 3.12335 7.77185 3.26548 7.84073 3.43176C7.90961 3.59804 7.92763 3.78101 7.89252 3.95753C7.8574 4.13405 7.77073 4.2962 7.64347 4.42347C7.5162 4.55073 7.35406 4.6374 7.17753 4.67251C7.00101 4.70763 6.81804 4.68961 6.65176 4.62073C6.48548 4.55185 6.34336 4.43522 6.24336 4.28557C6.14337 4.13592 6.09 3.95998 6.09 3.78C6.09 3.53865 6.18587 3.30719 6.35653 3.13653C6.52719 2.96587 6.75865 2.87 7 2.87ZM8.68 10.78H5.6C5.45148 10.78 5.30904 10.721 5.20402 10.616C5.099 10.511 5.04 10.3685 5.04 10.22C5.04 10.0715 5.099 9.92904 5.20402 9.82402C5.30904 9.719 5.45148 9.66 5.6 9.66H6.58V6.58H6.02C5.87148 6.58 5.72904 6.521 5.62402 6.41598C5.519 6.31096 5.46 6.16852 5.46 6.02C5.46 5.87148 5.519 5.72904 5.62402 5.62402C5.72904 5.519 5.87148 5.46 6.02 5.46H7.14C7.28852 5.46 7.43096 5.519 7.53598 5.62402C7.641 5.72904 7.7 5.87148 7.7 6.02V9.66H8.68C8.82852 9.66 8.97096 9.719 9.07598 9.82402C9.181 9.92904 9.24 10.0715 9.24 10.22C9.24 10.3685 9.181 10.511 9.07598 10.616C8.97096 10.721 8.82852 10.78 8.68 10.78Z" fill="#1F70D2"/>
                                </svg>
                             </label>
                        </div>
                        <span class="control-label opacity-60 tracking-wider">利用可能ポイント</span>
                    </div>

                    <!-- <div v-if="user.account_type.is_subscription_based" class="flex flex-col w-full xl:w-auto border-dashed border border-[#CBD0DA] rounded-lg gap-1 p-3">
                        <label class="flex gap-1 item-center font-[600] text-[11px] md:text-[13px] text-[#86BA05]"><Coin class="mt-[1px] tracking-wide"/> {{ moment(subscription.date).format('YYYY-MM-DD') }}</label>
                        <span class="control-label opacity-50 tracking-wide">Plan renewal date</span>
                    </div> -->
                    <div v-if="user.account_type.is_subscription_based" class="flex flex-col w-full xl:w-auto border-dashed border border-[#CBD0DA] rounded-lg gap-1 p-3">
                        <label class="flex gap-1 item-center font-[600] text-[14px] md:text-[16px] text-[#86BA05] tracking-wider">{{ subscription.date }}</label>
                        <span class="control-label opacity-60 tracking-wider">更新日</span>
                    </div>
                </div>

                <div class="flex gap-4 flex-col lg:flex-row">
                    <div class="flex flex-col w-full xl:w-auto border border-default-border p-3 rounded-lg gap-1 items-start">
                        <label class="flex items-center w-full control-label-bold gap-2 justify-between lg:justify-start"> 
                            Current IT Skill Level 
                            <svg @click="itModal = true" class="cursor-pointer" width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M7 0C3.1402 0 0 3.1402 0 7C0 10.8598 3.1402 14 7 14C10.8598 14 14 10.8598 14 7C14 3.1402 10.8598 0 7 0ZM7 2.87C7.17998 2.87 7.35592 2.92337 7.50557 3.02336C7.65522 3.12335 7.77185 3.26548 7.84073 3.43176C7.90961 3.59804 7.92763 3.78101 7.89252 3.95753C7.8574 4.13405 7.77073 4.2962 7.64347 4.42347C7.5162 4.55073 7.35406 4.6374 7.17753 4.67251C7.00101 4.70763 6.81804 4.68961 6.65176 4.62073C6.48548 4.55185 6.34336 4.43522 6.24336 4.28557C6.14337 4.13592 6.09 3.95998 6.09 3.78C6.09 3.53865 6.18587 3.30719 6.35653 3.13653C6.52719 2.96587 6.75865 2.87 7 2.87ZM8.68 10.78H5.6C5.45148 10.78 5.30904 10.721 5.20402 10.616C5.099 10.511 5.04 10.3685 5.04 10.22C5.04 10.0715 5.099 9.92904 5.20402 9.82402C5.30904 9.719 5.45148 9.66 5.6 9.66H6.58V6.58H6.02C5.87148 6.58 5.72904 6.521 5.62402 6.41598C5.519 6.31096 5.46 6.16852 5.46 6.02C5.46 5.87148 5.519 5.72904 5.62402 5.62402C5.72904 5.519 5.87148 5.46 6.02 5.46H7.14C7.28852 5.46 7.43096 5.519 7.53598 5.62402C7.641 5.72904 7.7 5.87148 7.7 6.02V9.66H8.68C8.82852 9.66 8.97096 9.719 9.07598 9.82402C9.181 9.92904 9.24 10.0715 9.24 10.22C9.24 10.3685 9.181 10.511 9.07598 10.616C8.97096 10.721 8.82852 10.78 8.68 10.78Z" fill="#1F70D2"/>
                            </svg>
                        </label>
                        <RateStar v-model="currentLevels.it" :total-rate="7" :disabled="true"/>
                    </div>

                    <div class="flex flex-col w-full xl:w-auto border border-default-border p-3 rounded-lg gap-1 items-start">
                        <label class="flex items-center w-full control-label-bold gap-2 justify-between lg:justify-start"> 
                            Current English Skill Level
                            <svg @click="englishModal = true" class="cursor-pointer" width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M7 0C3.1402 0 0 3.1402 0 7C0 10.8598 3.1402 14 7 14C10.8598 14 14 10.8598 14 7C14 3.1402 10.8598 0 7 0ZM7 2.87C7.17998 2.87 7.35592 2.92337 7.50557 3.02336C7.65522 3.12335 7.77185 3.26548 7.84073 3.43176C7.90961 3.59804 7.92763 3.78101 7.89252 3.95753C7.8574 4.13405 7.77073 4.2962 7.64347 4.42347C7.5162 4.55073 7.35406 4.6374 7.17753 4.67251C7.00101 4.70763 6.81804 4.68961 6.65176 4.62073C6.48548 4.55185 6.34336 4.43522 6.24336 4.28557C6.14337 4.13592 6.09 3.95998 6.09 3.78C6.09 3.53865 6.18587 3.30719 6.35653 3.13653C6.52719 2.96587 6.75865 2.87 7 2.87ZM8.68 10.78H5.6C5.45148 10.78 5.30904 10.721 5.20402 10.616C5.099 10.511 5.04 10.3685 5.04 10.22C5.04 10.0715 5.099 9.92904 5.20402 9.82402C5.30904 9.719 5.45148 9.66 5.6 9.66H6.58V6.58H6.02C5.87148 6.58 5.72904 6.521 5.62402 6.41598C5.519 6.31096 5.46 6.16852 5.46 6.02C5.46 5.87148 5.519 5.72904 5.62402 5.62402C5.72904 5.519 5.87148 5.46 6.02 5.46H7.14C7.28852 5.46 7.43096 5.519 7.53598 5.62402C7.641 5.72904 7.7 5.87148 7.7 6.02V9.66H8.68C8.82852 9.66 8.97096 9.719 9.07598 9.82402C9.181 9.92904 9.24 10.0715 9.24 10.22C9.24 10.3685 9.181 10.511 9.07598 10.616C8.97096 10.721 8.82852 10.78 8.68 10.78Z" fill="#1F70D2"/>
                            </svg>
                        </label>
                        <RateStar v-model="currentLevels.english" :total-rate="7" :disabled="true"/>
                    </div>
                </div>
            </div>

            <div v-if="showSpinner" class="flex items-center justify-center h-[500px]">
                <Spinner spinner-color="#1F70D2"/>
            </div>

            <div v-else class="flex flex-col ">
                <div class="flex w-full justify-end items-center lg:hidden cursor-pointer mt-5">
                    <svg @click="disableFields = false" v-if="disableFields && currentUser.id === user.id" width="15" height="14" viewBox="0 0 15 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M8.6549 2.33984L0.943756 10.0515C0.904961 10.0905 0.876949 10.1396 0.86361 10.1924L0.00890266 13.623C-0.0166641 13.7263 0.0136825 13.8361 0.0890488 13.9115C0.146074 13.9685 0.223774 14.0001 0.303254 14.0001C0.327598 14.0001 0.352497 13.9971 0.37673 13.9909L3.80734 13.1361C3.86081 13.1228 3.90939 13.0949 3.94818 13.0561L11.66 5.34494L8.6549 2.33984Z" fill="#1F70D2"/>
                        <path d="M13.5704 1.28844L12.712 0.430063C12.1383 -0.143632 11.1384 -0.143076 10.5654 0.430063L9.51392 1.48152L12.5189 4.4865L13.5704 3.43504C13.8569 3.14858 14.0148 2.76731 14.0148 2.3618C14.0148 1.95629 13.8569 1.57501 13.5704 1.28844Z" fill="#1F70D2"/>
                    </svg>

                    <svg @click="save" v-if="!disableFields" xmlns="http://www.w3.org/2000/svg" width="15" height="14" viewBox="0 0 448 512" fill="none">
                        <path d="M433.941 129.941l-83.882-83.882A48 48 0 0 0 316.118 32H48C21.49 32 0 53.49 0 80v352c0 26.51 21.49 48 48 48h352c26.51 0 48-21.49 48-48V163.882a48 48 0 0 0-14.059-33.941zM224 416c-35.346 0-64-28.654-64-64 0-35.346 28.654-64 64-64s64 28.654 64 64c0 35.346-28.654 64-64 64zm96-304.52V212c0 6.627-5.373 12-12 12H76c-6.627 0-12-5.373-12-12V108c0-6.627 5.373-12 12-12h228.52c3.183 0 6.235 1.264 8.485 3.515l3.48 3.48A11.996 11.996 0 0 1 320 111.48z" fill="#1F70D2"/>
                    </svg>
                </div>
                
                <div class="flex flex-col gap-2 my-5">
                    <div class="flex justify-between items-center w-full">
                        <label class="font-[600] text-[12px] md:text-[14px]">
                            中長期のビジョン
                            <span class="control-label">（ 3〜5年後になりたい自分の姿 ）</span>
                        </label>

                        <div class="hidden lg:flex cursor-pointer mt-5">
                            <svg @click="disableFields = false" v-if="disableFields && currentUser.id === user.id"  width="15" height="14" viewBox="0 0 15 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M8.6549 2.33984L0.943756 10.0515C0.904961 10.0905 0.876949 10.1396 0.86361 10.1924L0.00890266 13.623C-0.0166641 13.7263 0.0136825 13.8361 0.0890488 13.9115C0.146074 13.9685 0.223774 14.0001 0.303254 14.0001C0.327598 14.0001 0.352497 13.9971 0.37673 13.9909L3.80734 13.1361C3.86081 13.1228 3.90939 13.0949 3.94818 13.0561L11.66 5.34494L8.6549 2.33984Z" fill="#1F70D2"/>
                                <path d="M13.5704 1.28844L12.712 0.430063C12.1383 -0.143632 11.1384 -0.143076 10.5654 0.430063L9.51392 1.48152L12.5189 4.4865L13.5704 3.43504C13.8569 3.14858 14.0148 2.76731 14.0148 2.3618C14.0148 1.95629 13.8569 1.57501 13.5704 1.28844Z" fill="#1F70D2"/>
                            </svg>

                            <svg @click="savePrivate" v-if="!disableFields" xmlns="http://www.w3.org/2000/svg" width="15" height="14" viewBox="0 0 448 512" fill="none">
                                <path d="M433.941 129.941l-83.882-83.882A48 48 0 0 0 316.118 32H48C21.49 32 0 53.49 0 80v352c0 26.51 21.49 48 48 48h352c26.51 0 48-21.49 48-48V163.882a48 48 0 0 0-14.059-33.941zM224 416c-35.346 0-64-28.654-64-64 0-35.346 28.654-64 64-64s64 28.654 64 64c0 35.346-28.654 64-64 64zm96-304.52V212c0 6.627-5.373 12-12 12H76c-6.627 0-12-5.373-12-12V108c0-6.627 5.373-12 12-12h228.52c3.183 0 6.235 1.264 8.485 3.515l3.48 3.48A11.996 11.996 0 0 1 320 111.48z" fill="#1F70D2"/>
                            </svg>
                        </div>
                    </div>

                    <InputField
                        v-model="form.private.medium_long_term" 
                        :input-class="disableFields ? 'h-[50px] border-none' : 'h-[50px] border border-default-border bg-white'" 
                        :disabled="disableFields"
                    />
                </div>

                <hr>

                <div class="flex flex-col gap-2 my-5">
                    <label class="font-[600] text-[12px] md:text-[14px]">短期的なビジョン<span class="control-label">（ 〜1年以内になりたい自分の姿 ）</span></label>
                    <div class="grid grid-cols-12 gap-4">
                        <InputField
                            v-model="form.private.occupation"
                            label="職種"
                            :input-class="disableFields ? 'h-[50px] border-none' : 'h-[50px] border border-default-border bg-white'" 
                            :disabled="disableFields"
                            wrapper-class="col-span-12 md:col-span-6 lg:col-span-3"
                        />
                        <InputField
                            v-model="form.private.place"
                            label="場所"
                            :input-class="disableFields ? 'h-[50px] border-none' : 'h-[50px] border border-default-border bg-white'" 
                            :disabled="disableFields"
                            wrapper-class="col-span-12 md:col-span-6 lg:col-span-3"
                        />
                        <InputField
                            v-model="form.private.it_skills"
                            :input-class="disableFields ? 'h-[50px] border-none' : 'h-[50px] border border-default-border bg-white'" 
                            label="ITスキル"
                            :disabled="disableFields"
                            wrapper-class="col-span-12 md:col-span-6 lg:col-span-3"
                        />
                        <InputField
                            v-model="form.private.english_skills"
                            :input-class="disableFields ? 'h-[50px] border-none' : 'h-[50px] border border-default-border bg-white'" 
                            label="英語スキル"
                            :disabled="disableFields"
                            wrapper-class="col-span-12 md:col-span-6 lg:col-span-3"
                        />
                        <InputField
                            v-model="form.private.business_skills"
                            :input-class="disableFields ? 'h-[50px] border-none' : 'h-[50px] border border-default-border bg-white'" 
                            label="ビジネススキル"
                            :disabled="disableFields"
                            wrapper-class="col-span-12 lg:col-span-6"
                        />
                        <InputField
                            v-model="form.private.others"
                            :input-class="disableFields ? 'h-[50px] border-none' : 'h-[50px] border border-default-border bg-white'" 
                            label="その他"
                            :disabled="disableFields"
                            wrapper-class="col-span-12 lg:col-span-6"
                        />
                        <TextArea
                            v-model="form.private.current_challenges"
                            :input-class="disableFields ? 'border-none' : 'border border-default-border bg-white'"  
                            label="短期のビジョンの実現に対しての現状の課題感"
                            :disabled="disableFields"
                            wrapper-class="col-span-12"
                            label-class="control-label-bold"
                        />
                    </div>
                </div>
            </div>
        </div>
    </div>

    
    <div v-if="user" class="flex w-auto gap-1">
        <a v-for="(tab, index) in tabs" :key="index" 
            class="flex justify-center items-center w-full lg:w-[140px] p-2 lg:p-4 font-[400] text-[11px] md:text-[13px] rounded-t-lg cursor-pointer text-center shadow-t-lg shadow-r-lg shadow-l-lg"
            :class="tab.selected ? 'bg-btn-blue text-white' : 'bg-white text-btn-blue'"
            @click="selectTab(tab)"
        >
            {{tab.text}}
        </a>
        <!-- <a class="h-full w-full border"></a> -->
    
    </div>
    <div v-if="user" class="min-h-64 bg-white shadow-lg rounded-r-lg rounded-b-lg">
        <div v-if="selectedTab" class="flex flex-col gap-5">

            <template v-if="selectedTab.value === 1">
                <StudentStatistics :user="route.params.uuid ? user : null" class="rounded-r-lg border-b border-gray-300 py-10 px-4 lg:px-7"/>
                <VideoViewingTimeChart :user="user" class="border-b border-gray-300 py-10 px-4 lg:px-7"/>
                <StudyVideoList :user="user"/>
            </template>

            <template v-if="selectedTab.value === 2">
                <StudentStatistics :user="route.params.uuid ? user : null" class="rounded-r-lg border-b border-gray-300 py-10 px-4 lg:px-7"/>
                <LessonAttendedTimeChart :user="user" class="border-b border-gray-300 py-10 px-4 lg:px-7"/>
                <StudyPlanReservedLesson :user="user" class="p-4 lg:p-7"/>
            </template>

            <template v-if="selectedTab.value === 3">
                <Schedules :user="user" class="py-14 px-4 lg:px-7"/>
            </template>

            <template v-if="selectedTab.value === 4">
                <TodoAndReview :user="route.params.uuid ? user : null" class="p-4 lg:p-7"/>
            </template>
            
        </div>
    </div>

    <ITRatingsModal :open="itModal" @closedModal="closeItModal"/>
    
    <EnglishRatingsModal :open="englishModal" @closedModal="closeEnglishModal"/>

    <ProfileViewModal :open="profileModal" :user="user" @close="closeProfileModal"/>

    <ModalContainer :is-open="pointsInfoModal" :close-click="closePointsInfoModal" wrapper-class="w-full lg:w-6/12">
        <div class="flex items-center w-full mb-[50px] flex-col">
            <span class="control-label">{{ pointsInfoMessage }}</span>
        </div>
    </ModalContainer>

</template>

<script setup>
    import StudentStatistics from '@/components/for-students/StudentStatistics.vue'
    import VideoViewingTimeChart from '@/components/for-students/my-plan/VideoViewingTimeChart.vue'
    import LessonAttendedTimeChart from '@/components/for-students/my-plan/LessonAttendedTimeChart.vue'
    import StudyVideoList from '@/components/for-students/my-plan/StudyVideoList.vue'
    import ButtonOuterBlue from '@/components/common/ButtonOuterBlue.vue'
    import Coin from '@/components/common/svg/Coin.vue'
    import RateStar from '@/components/common/ratings/RateStar.vue'
    import InputField from '@/components/common/InputField.vue'
    import TextArea from '@/components/common/TextArea.vue'
    import ModalContainer from '@/components/common/ModalContainer.vue'
    import ITRatingsModal from '@/components/modals/ITRatingsModal.vue'
    import EnglishRatingsModal from '@/components/modals/EnglishRatingsModal.vue'
    import ProfileViewModal from '@/components/modals/ProfileViewModal.vue'
    import ProfileSocialMedia from '@/components/common/ProfileSocialMedia.vue'
    import Avatar from '@/components/common/Avatar.vue'
    import StudyPlanReservedLesson from '@/components/for-students/my-plan/StudyPlanReservedLesson.vue'
    import Schedules from '@/components/for-students/my-plan/Schedules.vue'
    import TodoAndReview from '@/components/for-students/my-plan/TodoAndReview.vue'
    import { useStore } from 'vuex'
    import { ref, computed, watch, onMounted } from 'vue'
    import { useRoute } from 'vue-router'
    import moment from 'moment'
    import Spinner from '@/components/Spinner.vue'
    import { applicationEvents } from '@/helpers/notification.js'
    import { English, IT} from '@/enums/skills'
    import { koc_english, koc_it, private_lesson_english, private_lesson_it, trial, basic, standard, premium } from '@/enums/account-types'

    const route = useRoute()

    const role = computed(() => store.state.global.role)
    const currentUser = computed(() => store.state.global.user)
    const subscription = computed(() => getSubscription())

    const tabs = ref([
        {value: 1, text: '動画学習状況', selected: true},
        {value: 2, text: 'レッスン受講状況', selected: false},
        {value: 3, text: 'スケジュール', selected: false},
        {value: 4, text: 'Todo&振り返り', selected: false},
    ])
    const currentLevels = ref({
        it: 0,
        english: 0
    })
    const form = ref({
        private: {
            medium_long_term: '',
            occupation: '',
            place: '',
            it_skills: '',
            english_skills: '',
            business_skills: '',
            others: '',
            current_challenges: ''
        },        
        public: {
            location:'',
            hobbies: '',
            intl_travel_history: '',
            ideal_career: '',
            enthusiasm: ''
        }
    })
    const selectedTab = ref(null)
    const itModal = ref(false)
    const englishModal = ref(false)
    const profileModal = ref(false)
    const pointsInfoModal = ref(false)
    const disableFields = ref(true)
    const store = useStore()
    const user = ref(null)
    const pointsInfoMessage = ref('')
    const showSpinner = ref(false)
 
    function setPointsInfoMessage() {
        switch(user.value.account_type.id) {
            case koc_english: 
            case koc_it:
                pointsInfoMessage.value = '消化するポイントは、英語レッスン 1回 100ptです。'
                break
            case private_lesson_english:
            case private_lesson_it:
                pointsInfoMessage.value = '消化するポイントは、パーソナルクラス 1回 368pt、英語レッスン 1回 100ptです。'
                break
            case trial:
                pointsInfoMessage.value = '消化するポイントは、ITアクティビティ1回 200pt、英語アクティビティ 1回 100ptです。'
                break
            case basic:
            case standard:
            case premium:
                pointsInfoMessage.value = '消化するポイントは、ITアクティビティ1回 200pt、英語アクティビティ 1回 100ptです。'
                break
            default:
        }
    }

    function getSubscription() {
        let subscriptions = user.value.subscriptions;

        if (subscriptions.length) {
            if (subscriptions[0].stripe_status == 'active') {
                return {
                    'date' : moment(user.value.next_invoice_date).format('MM/DD/YYYY'),
                    'stripe_status' : subscriptions[0].stripe_status
                };
            }

            if (subscriptions[0].stripe_status == 'canceled') {
                return {
                    'date' : moment(subscriptions[0].ends_at).format('MM/DD/YYYY'),
                    'stripe_status' : subscriptions[0].stripe_status
                };
            }
        }

        return { 'date' : null, 'stripe_status' : null};
    }
    

    function closeItModal(){
        itModal.value = false
    }

    function closeEnglishModal(){
        englishModal.value = false
    }

    function closeProfileModal(){
        profileModal.value = false
    }

    function closePointsInfoModal(){
        pointsInfoModal.value = false
    }

    function selectTab(item){
        if(selectedTab.value) 
            selectedTab.value.selected = false
        else
            tabs.value.find(x => x.selected === true).selected = false

        selectedTab.value = item
        item.selected = true
    }

    async function savePrivate(){
        showSpinner.value = true
        await axios.post('/v2/students/user-profile', {
            data: JSON.stringify(form.value.private),
            is_public: 0 
        }).then((response) => {            
            disableFields.value = true            
        })        
        showSpinner.value = false
    }

    async function getPrivateProfile(){
        let param = { is_public: 0, user_id: user.value.id }
        showSpinner.value = true
        await axios.get('/v2/students/user-profile',{
            params: param
        }).then((response) => {
            if(response.data.user_profile){
                const data = JSON.parse(response.data.user_profile.data)
                const privateForm = form.value.private

                privateForm.medium_long_term = data.medium_long_term
                privateForm.occupation = data.occupation
                privateForm.place = data.place
                privateForm.it_skills = data.it_skills
                privateForm.english_skills = data.english_skills
                privateForm.business_skills = data.business_skills
                privateForm.others = data.others
                privateForm.current_challenges = data.current_challenges
            }
        })
        showSpinner.value = false
    }    

    async function loadUser(){
        let result = null
        if(route.params.uuid){
            await axios.get('/v2/account/'+ route.params.uuid).then((response) => {
                result = response.data
            })
        }else
            result = store.state.global.user
        
        user.value = result
    }

    onMounted(async () => {
        await loadUser()
        selectedTab.value = tabs.value.find(x => x.selected === true)
        if(user.value.skill_ratings){
            currentLevels.value.english = user.value.skill_ratings.skill_users.find(x => x.skill_id === English).rating
            currentLevels.value.it = user.value.skill_ratings.skill_users.find(x => x.skill_id === IT).rating
        }
        await getPrivateProfile()
        setPointsInfoMessage()

        applicationEvents(user.value.id, '.account-type-updated', (events = {lists:[]}) => {
            user.value.account_type = events.new_account_type;
        });
    })

</script>

<style>
    .bg-custom-green {
        background-color: #20C98C;
    }
    .bg-goals{
        background-color: #ECF1F4;
    }
</style>