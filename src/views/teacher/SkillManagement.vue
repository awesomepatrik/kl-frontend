<template>
    <div class="relative w-full flex flex-col gap-6">
        <div class="flex flex-col lg:flex-row w-full lg:items-center lg:justify-between gap-2">
            <h2 class="header-title">Skill Level Management</h2>
            <div class="flex items-center gap-2 w-full lg:w-auto">
                <div class="w-full lg:w-[220px] flex items-center bg-control-blue rounded-lg px-2 border border-default-border">
                    <input @keyup.enter="searchName" v-model="filters.name" type="text" class="w-full h-[40px] bg-control-blue focus:outline-none control-label" placeholder="Search By Name">                    
                    <svg class="" width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M6.51375 12.0135C9.45931 12.0135 11.8472 9.62566 11.8472 6.6801C11.8472 3.73453 9.45931 1.34668 6.51375 1.34668C3.56818 1.34668 1.18033 3.73453 1.18033 6.6801C1.18033 9.62566 3.56818 12.0135 6.51375 12.0135Z" stroke="#6A7996" stroke-linecap="round" stroke-linejoin="round"/>
                        <path d="M13.1805 13.3463L10.2805 10.4463" stroke="#6A7996" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                </div>
                <DropDown
                    v-model="filters.sort_dir"
                    @onChange="sortChange"
                    :options="dropDownSortOptions"
                    wrapper-class="h-[40px] w-full lg:w-[220px]"
                />
            </div>
        </div>

        <div v-if="students.length > 0" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 p-0 lg:p-8 lg:border border-default-border lg:rounded-lg gap-4 lg:bg-white min-h-[calc(100vh-178px)]"> 
            <!--Student Card-->
            <div 
                v-for="(item, index) in students" :key="index"
                @click="goToMyPage(item)"
                class="relative flex flex-col p-4 gap-5 justify-between items-center border border-default-border hover:border-btn-blue rounded-lg bg-white h-[300px] cursor-pointer" 
            >
                <div @click.stop="openRatingModal(item)" class="absolute right-1 top-1 w-10 h-10 bg-gray-100 rounded-full flex justify-center items-center cursor-pointer shadow-sm">
                    <svg width="17" height="16" viewBox="0 0 17 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M9.89132 2.67383L1.07858 11.4872C1.03424 11.5317 1.00223 11.5878 0.986982 11.6482L0.0101745 15.5689C-0.0190447 15.6869 0.0156372 15.8124 0.10177 15.8985C0.166941 15.9637 0.255742 15.9998 0.346575 15.9998C0.374397 15.9998 0.402854 15.9964 0.430549 15.9894L4.35125 15.0124C4.41235 14.9972 4.46787 14.9653 4.51221 14.921L13.3257 6.10822L9.89132 2.67383Z" fill="#1F70D2"/>
                        <path d="M15.5091 1.4725L14.5281 0.491501C13.8725 -0.164151 12.7297 -0.163516 12.0749 0.491501L10.8732 1.69317L14.3074 5.12743L15.5091 3.92576C15.8366 3.59838 16.017 3.16264 16.017 2.6992C16.017 2.23576 15.8366 1.80001 15.5091 1.4725Z" fill="#1F70D2"/>
                    </svg>
                </div>
                <div class="flex flex-col gap-3 justify-center items-center">
                    <div v-html="resizeAvatar(item.avatar, 85)"></div>
                    <label class="font-[600] text-[13px] md:text-[16px] text-center">{{ item.name_en }}</label>
                </div>
                
                <div class="flex flex-col w-full gap-3 justify-center items-center">
                    <template v-if="item.skill_ratings">
                        <div v-for="(itemSkill, index) in item.skill_ratings.skill_users" :key="index" class="flex flex-col w-full items-center justify-center bg-gray-100 rounded-lg gap-1 p-2">
                            <label class="control-label">{{ itemSkill.skill.name }}</label>
                            <RateStar v-model="itemSkill.rating" :total-rate="7" :disabled="true"/>
                        </div>
                    </template>

                    <template v-else>
                        <div v-for="(itemSkill, index) in skills" :key="index" class="flex flex-col w-full items-center justify-center bg-gray-100 rounded-lg gap-1 p-2">
                            <label class="control-label">{{ itemSkill.name }}</label>
                            <RateStar :total-rate="7" :disabled="true"/>
                        </div>
                    </template>
                </div>
            </div>
            <!--End Student Card-->
        </div>

        <div v-else-if="loading" class="flex items-center justify-center min-h-[calc(100vh-178px)] w-full bg-white border border-default-border rounded-lg">
            <Spinner spinner-color="#1F70D2"/>
        </div>

        <div v-else class="flex items-center justify-center min-h-[calc(100vh-178px)] w-full bg-white border border-default-border rounded-lg control-label-bold">
            - No items found -
        </div>
    </div>

    <ModalContainer :is-open="modals.ratingModal" :close-click="closeRatingModal">
        <div v-if="selectedStudent" class="flex flex-col w-full gap-6 px-4 lg:px-8 mb-4 lg:mb-8">
            <div class="flex flex-col w-full gap-4 justify-center items-center">
                <div v-html="resizeAvatar(selectedStudent.avatar, 85)"></div>
                <label class="font-[600] text-[13px] md:text-[16px]">{{ selectedStudent.name_en }}</label>
            </div>

            <div class="grid grid-cols-1 lg:grid-cols-2 w-full gap-2">
                <div v-for="(skill, index) in form.skills" :key="index" class="flex flex-col w-full gap-2 p-2 bg-gray-100 justify-center items-center rounded-lg">
                    <div class="flex w-full gap-2 justify-center items-center">
                        <label class="control-label">{{ skills.find(x => x.id === skill.id).name }}</label>
                        <svg @click="openLevelModals(skill.id)" class="cursor-pointer" width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M7 0C3.1402 0 0 3.1402 0 7C0 10.8598 3.1402 14 7 14C10.8598 14 14 10.8598 14 7C14 3.1402 10.8598 0 7 0ZM7 2.87C7.17998 2.87 7.35592 2.92337 7.50557 3.02336C7.65522 3.12335 7.77185 3.26548 7.84073 3.43176C7.90961 3.59804 7.92763 3.78101 7.89252 3.95753C7.8574 4.13405 7.77073 4.2962 7.64347 4.42347C7.5162 4.55073 7.35406 4.6374 7.17753 4.67251C7.00101 4.70763 6.81804 4.68961 6.65176 4.62073C6.48548 4.55185 6.34336 4.43522 6.24336 4.28557C6.14337 4.13592 6.09 3.95998 6.09 3.78C6.09 3.53865 6.18587 3.30719 6.35653 3.13653C6.52719 2.96587 6.75865 2.87 7 2.87ZM8.68 10.78H5.6C5.45148 10.78 5.30904 10.721 5.20402 10.616C5.099 10.511 5.04 10.3685 5.04 10.22C5.04 10.0715 5.099 9.92904 5.20402 9.82402C5.30904 9.719 5.45148 9.66 5.6 9.66H6.58V6.58H6.02C5.87148 6.58 5.72904 6.521 5.62402 6.41598C5.519 6.31096 5.46 6.16852 5.46 6.02C5.46 5.87148 5.519 5.72904 5.62402 5.62402C5.72904 5.519 5.87148 5.46 6.02 5.46H7.14C7.28852 5.46 7.43096 5.519 7.53598 5.62402C7.641 5.72904 7.7 5.87148 7.7 6.02V9.66H8.68C8.82852 9.66 8.97096 9.719 9.07598 9.82402C9.181 9.92904 9.24 10.0715 9.24 10.22C9.24 10.3685 9.181 10.511 9.07598 10.616C8.97096 10.721 8.82852 10.78 8.68 10.78Z" fill="#1F70D2"/>
                        </svg>
                    </div>
                    <RateStar v-model="skill.rating" :total-rate="7"/>
                </div>
            </div>

            <TextArea v-model="form.comment" label="Enter Comment to support the changes" :rows="4"/>

            <div class="flex flex-col w-full lg:flex-row gap-4">
                <ButtonInnerBlue @click="rateSkill" :show-spinner="saveSpinner" add-class="w-full">Update</ButtonInnerBlue>
                <ButtonOuterBlue @click="modals.ratingModal = false" add-class="w-full">Cancel</ButtonOuterBlue>
            </div>
        </div>
    </ModalContainer>

    <ITRatingsModal :open="modals.itModal" @closedModal="closeLevelModals(IT)"/>
    <EnglishRatingsModal :open="modals.englishModal" @closedModal="closeLevelModals(English)"/>
</template>

<script setup>
    import DropDown from '@/components/common/DropDown.vue'
    import RateStar from '@/components/common/ratings/RateStar.vue'
    import ModalContainer from '@/components/common/ModalContainer.vue'
    import TextArea from '@/components/common/TextArea.vue'
    import ButtonInnerBlue from '@/components/common/ButtonInnerBlue.vue'
    import ButtonOuterBlue from '@/components/common/ButtonOuterBlue.vue'
    import ITRatingsModal from '@/components/modals/ITRatingsModal.vue'
    import EnglishRatingsModal from '@/components/modals/EnglishRatingsModal.vue'
    import Spinner from '@/components/Spinner.vue'
    import { onMounted, ref, watch } from 'vue'
    import { useRoute, useRouter } from 'vue-router'
    import { useStore } from 'vuex'
    import { resizeAvatar} from '@/helpers/formats'
    import { English, IT} from '@/enums/skills'

    const route = useRoute()
    const router = useRouter()
    const store = useStore()

    const appends = ['skill_ratings', 'points_balance']
    const relations = ['accountType']

    const filters = ref({
        appends: appends,
        with: relations,
        name: null,
        sort_by: 'name_en',
        sort_dir: 'desc'
    })
    const dropDownSortOptions = ref([
        {value: 'desc', text: 'Highest to Lowest'},
        {value: 'asc', text: 'Lowest to Highest'}
    ])
    const skills = ref([])
    const students = ref([])
    const selectedStudent = ref(null)
    const form = ref({
        feedback_id: null,
        rateable_id: null,
        skills: [],
        comment: null
    })
    const modals = ref({
        ratingModal: false,
        itModal: false,
        englishModal: false
    })
    const loading = ref(false)
    const saveSpinner = ref(false)

    function resetForm(){
        Object.keys(form.value).forEach((key) => {
            if(Array.isArray(form.value[key]))
                form.value[key] = []
            else
                form.value[key] = null
        })

        form.value.skills = skills.value.map((item) => {
            return {
                id: item.id,
                rating: null
            }
        })
    }

    function openRatingModal(item){
        resetForm()
        selectedStudent.value = item
        form.value.rateable_id = item.id

        if(item.skill_ratings){
            form.value.skills = item.skill_ratings.skill_users.map((skillItem) => {
                return {
                    id: skillItem.skill_id,
                    rating: skillItem.rating
                }
            })
            form.value.feedback_id = item.skill_ratings.id
            form.value.comment = item.skill_ratings.comment
        }

        modals.value.ratingModal = true
    }

    function closeRatingModal(){
        modals.value.ratingModal = false
    }

    function openLevelModals(type){
        switch(type){
            case IT :
                modals.value.itModal = true
                break
            case English :
                modals.value.englishModal = true
        }
    }

    function closeLevelModals(type){
        switch(type){
            case IT :
                modals.value.itModal = false
                break
            case English :
                modals.value.englishModal = false
        }
    }

    function getQueryParams(){
        let params = {}
        Object.keys(filters.value).forEach((key) => {
            if(filters.value[key] && key !== 'appends')
                params[key] = filters.value[key]
            
        })

        return params
    }

    function sortChange(e){
        filters.value.sort_dir = e
        const queryParams = getQueryParams()
        router.push({
            name: 'teacher_skill_management',
            query: queryParams
        })
    }

    function searchName(e){
        filters.value.name = e.target.value
        const queryParams = getQueryParams()
        router.push({
            name: 'teacher_skill_management',
            query: queryParams
        })
    }

    function goToMyPage(item){
        router.push({
            name: 'teacher_my_page',
            params:{
                uuid: item.uuid
            }
        })
    }

    async function getSkills(){
        await axios.get('/v2/skills').then((response) => {
            skills.value = response.data.skills
        })
    }

    async function getStudents(){
        loading.value = true
        students.value = []
        await axios.get('/v2/students', {params: filters.value}).then((response) => {
            students.value = response.data
        })
        loading.value = false
    }

    async function rateSkill(){
        saveSpinner.value = true
        await axios.post('/v2/skills/rate', form.value).then((response) => {

            saveSpinner.value = false
            modals.value.ratingModal = false
            getStudents()
        }).catch((e) => {
            saveSpinner.value = false
        })
    }

    async function initialize(params){
        if(Object.keys(params).length > 0){
            filters.value = params
            filters.value.appends = appends
            filters.value.with = relations
        } 
        await getStudents()
    }

    onMounted(async () => {
        await getSkills()
        initialize(route.query)
        form.value.skills = skills.value.map((item) => {
            return {
                id: item.id,
                rating: null
            }
        })
    })

    watch(() => route.query, async(newVal, oldVal) => {
        initialize(newVal)
    })

</script>