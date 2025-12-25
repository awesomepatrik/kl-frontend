<template>
    <ModalContainer :is-open="showModal" :close-click="closeModalUserExperience" >
        <div v-for="question in questions" :key="question.id"  class="flex flex-col w-full gap-2">
            <h1 class="control-label-bold text-center px-5 text-modal-header">{{ question.name_ja }}</h1>

            <RateUserExperience v-model="selected_answer"/>
        </div>

        <div class="flex flex-col lg:flex-row mb-3 gap-4 px-10">
            <ButtonOuterBlue @click="closeModalUserExperience" add-class="w-full">今はしない</ButtonOuterBlue>
            <ButtonInnerBlue @click="submitUserExperience" :show-spinner="showSpinner" add-class="w-full"> 送信</ButtonInnerBlue>
        </div>
        <div class="flex flex-col lg:flex-row px-24 mb-7 text-center">
            <label for="remember-me" class="flex-1 text-sm font-medium text-gray-900 block mb-2">
                <input class="mr-1 rounded leading-tight" type="checkbox" id="remember-me"  v-model="dontShowModalAgain">
                <span class="text-sm">
                    Don’t show this again
                </span>
            </label>
        </div>
    </ModalContainer>
</template>

<script setup>
    import ModalContainer from '@/components/common/ModalContainer.vue'
    import RateUserExperience from '@/components/common/ratings/RateUserExperience.vue'
    import ButtonInnerBlue from '@/components/common/ButtonInnerBlue.vue'
    import ButtonOuterBlue from '@/components/common/ButtonOuterBlue.vue'
    import moment from 'moment'

	import { hasFeature } from '../../helpers/feature-flag'
	// import { setCookie, getCookie, checkBeforeTriggerUserExpModal } from '../../helpers/user-experience-modal'
    import { computed, ref, watch, onMounted } from 'vue'
    import { useStore } from 'vuex'

    const emit = defineEmits()
    const store = useStore()
	const user = computed(() => store.state.global.user)

    const showModal = ref(false)
    const showSpinner = ref(false)
    const questions = ref([])
    const dontShowModalAgain = ref(false)
    const question_answer = ref({
        'category_name' : 'overall_user_experience',
    })
    const selected_answer = ref(null)

    async function submitUserExperience(){
        let answers = []

        questions.value.forEach( (question) =>{
            question.answers.forEach((answer) => {
                if (answer.name_en == selected_answer.value) {
                    answers.push({
                        question_id: answer.question_id,
                        answer_id: answer.id
                    })
                }
            })
        })

        question_answer.value['answers'] = answers;
        
        showSpinner.value = true
        await axios.post('/v2/questionnaire/answer', question_answer.value).then((response) => {
            showSpinner.value = false
            closeModalUserExperience()
            localStorage.setItem('overall_user_experience', JSON.stringify({ date: moment(new Date).add('weeks', 2).format('YYYY-MM-DD'), dont_show_again: dontShowModalAgain.value }))
        }).catch(error => {
            
            store.dispatch('showToaster',{
                open:true,
                type:'error',
                message:"Kindly select an answer before clicking 'Submit'"
            })
            showSpinner.value = false
        })
       
    }

    function closeModalUserExperience(){
        showModal.value = false
        localStorage.setItem('overall_user_experience', JSON.stringify({ date: moment(new Date).add('weeks', 2).format('YYYY-MM-DD'), dont_show_again: dontShowModalAgain.value }))
    }

    onMounted( async () => {

        if(!localStorage.getItem('overall_user_experience')){
            localStorage.setItem('overall_user_experience', JSON.stringify({date: moment(new Date).add('days', 1).format('YYYY-MM-DD'), dont_show_again: false}))
        }

        const overall_user_experience = JSON.parse(localStorage.getItem('overall_user_experience'))

        if(!import.meta.env.PROD || hasFeature('MODAL_OVERALL_USER_EXPERIENCE') ){

            const showDate = new Date(overall_user_experience.date)
            const currentDate = new Date()

            if(showDate <= currentDate &&  !overall_user_experience.dont_show_again ){
                showModal.value = true
                showSpinner.value = true
                await getQuestionnaire()
            }
        }
    })

    async function getQuestionnaire() {
        await axios.get('/v2/questionnaire?category_name=overall_user_experience').then((response) => {
            questions.value = response.data.questions;
            showSpinner.value = false;
        })
    }
</script>

<style scoped>
.text-modal-header {
    font-size: 20px;
    font-weight: 600;
    line-height: 27.24px;
}

</style>