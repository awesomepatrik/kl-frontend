<template>
    <ModalContainer :is-open="openServiceFeedBackConfirm" :close-click="closeModal" >
        <h2 class="control-label-bold text-center px-5">Kredoラーニングをもっともっとよくしていくために、</h2>
        <h2 class="control-label-bold text-center px-5 mb-7">みなさまのフィードバックをお願い致します！</h2>

        <div class="flex gap-3 flex-col lg:flex-row w-full px-10 mb-7">
            <ButtonOuterBlue @click="closeModal" add-class="w-full">今はしない</ButtonOuterBlue>
            <ButtonInnerBlue @click="openFeedback" add-class="w-full">フィードバックを送る</ButtonInnerBlue>
        </div>
    </ModalContainer>

    <ModalContainer :is-open="openServiceFeedBack" :close-click="cancelFeedback" wrapper-class="w-full lg:w-[600px]">
        <h2 class="header-title mb-4 text-center">Service Feedback</h2>
        
        <div class="flex w-full flex-col gap-6 px-5 lg:px-10 pb-10">
            <div v-for="item in questionaire" :key="item.id" class="flex flex-col w-full gap-2">
                <span class="control-label-bold">{{ item.name}}</span>
                
                <div class="flex flex-col gap-2 w-full">
                    <template v-for="question in item.questions" :key="question.id">

                        <template v-if="question.type === 'rate'">
                            <span class="control-label flex items-center gap-2">{{ question.name }} <RateStar v-model="question.answer"/></span>
                        </template>

                        <template v-else-if="question.type === 'text'">
                            <span class="control-label">{{ question.name }}</span>
                            <TextArea v-model="question.answer" :rows="3" placeholder="ご記入ください"/>
                        </template>

                        <template v-else-if="question.type === 'radio'">
                             <div class="flex w-full gap-4 items-center ">
                                <div v-for="(radio, index) in question.answers" :key="index" class="flex gap-1 control-label">
                                    <input v-model="question.answer" type="radio" name="radYesNo" :value="radio.id"/> {{ radio.name_ja }}
                                </div>
                            </div>
                        </template>
                    </template>
                </div>
                
            </div>
        </div>

        <div class="flex flex-col lg:flex-row w-full gap-3 px-5 lg:px-10 mb-10 sticky bottom-0 pb-8 bg-white">
            <ButtonOuterBlue @click="cancelFeedback" add-class="w-full">Cancel</ButtonOuterBlue>
            <ButtonInnerBlue :show-spinner="feedbackSpinner" @click="submitFeedback" add-class="w-full">Submit</ButtonInnerBlue>
        </div>
    </ModalContainer>
</template>

<script setup>
    import ModalContainer from '@/components/common/ModalContainer.vue'
    import RateStar from '@/components/common/ratings/RateStar.vue'
    import ButtonInnerBlue from '@/components/common/ButtonInnerBlue.vue'
    import ButtonOuterBlue from '@/components/common/ButtonOuterBlue.vue'
    import TextArea from '@/components/common/TextArea.vue'
    import moment from 'moment'
    import { hasFeature } from '../../helpers/feature-flag'
    import { computed, ref, watch, onMounted } from 'vue'
    import { useStore } from 'vuex'

   
    const store = useStore()

    const user = computed(() => store.state.global.user)

    const openServiceFeedBackConfirm = ref(false)
    const openServiceFeedBack = ref(false)
    const questionaire = ref([])
    const feedbackSpinner = ref(false)

    function checkType(answers){
        if (answers.length <= 0)
            return 'text'

        if (answers.every(item => !isNaN(parseInt(item.name_en))))
            return 'rate'
        else if(answers.every(item => (item.name_en === 'yes' || item.name_ja === 'no')))
            return 'radio'
        else
            return 'text'
    }

  
    function openFeedback(){
        openServiceFeedBackConfirm.value = false
        openServiceFeedBack.value = true
    }

    function cancelFeedback(){
        openServiceFeedBackConfirm.value = true
        openServiceFeedBack.value = false
    }

    async function submitFeedback(){
        let answers = []
        
        feedbackSpinner.value = true
        questionaire.value.forEach( (item) => {
            item.questions.forEach((question) => {
                let answer = null
                let answerSet = new Set(question.answers)
                let answerArray = [...answerSet]

                if(answers.find(x => x.question_id === question.id)){
                    if(answerArray.length > 0)
                        answers.find(x => x.question_id === question.id).answer_id =  answerArray.find(x => parseInt(x.name_ja) === question.answer).id
                    else
                        answers.find(x => x.question_id === question.id).other_answer = question.answer

                }else if(answerArray.length > 0){
                    let answerObj = null

                    if(checkType(question.answers) === 'radio')
                        answerObj = answerArray.find(x => x.id === question.answer)
                    else
                        answerObj = answerArray.find(x => parseInt(x.name_ja) === question.answer)
                    
                    answer = {
                        question_id: question.id,
                        answer_id: answerObj ? answerObj.id : null
                    }
                }else{
                    answer = {
                        question_id: question.id,
                        other_answer: question.answer
                    }
                }

                if(answer) answers.push(answer)
            })
        })

        const payload = {
            category_name: 'monthly_survey',
            answers: answers
        }

        await axios.post('/v2/questionnaire/answer', payload).then((response) => {
            store.dispatch('showToaster',{
                open:true,
                type:'success',
                message:'Your feedback has been sent. Thank you.'
            })
            feedbackSpinner.value = false
            openServiceFeedBack.value = false
            openServiceFeedBackConfirm.value = false

            localStorage.setItem('monthly_service_feedback', JSON.stringify({ date: moment(new Date).add('month', 1).format('YYYY-MM-DD'), dont_show_again: false }))
        }).catch((error) => {
            store.dispatch('showToaster',{
                open:true,
                type:'error',
                message:"Kindly select an answer before clicking 'Submit'"
            })
            feedbackSpinner.value = false
        })
    }

    function closeModal(){
        openServiceFeedBackConfirm.value = false
        localStorage.setItem('monthly_service_feedback', JSON.stringify({ date: moment(new Date).add('month', 1).format('YYYY-MM-DD'), dont_show_again: false }))
    }

    async function getQuestionaires(){
        await axios.get('/v2/questionnaire?category_name=monthly_survey').then((response) => {

            response.data.questions.forEach((category, index) => {

                let questions = []

                if(category.answers.length > 0) {
                    questions = [{
                        id: category.id,
                        name: '',
                        name_en: '',
                        type: checkType(category.answers),
                        answer: null,
                        answers: category.answers
                    }]

                    if(index === 2){
                        questions.push({
                            id: category.id,
                            name: '',
                            name_en: '',
                            type: 'text',
                            answer: null,
                            answers: null
                        })
                    }

                } else if(category.child_questions.length > 0) {
                    questions = category.child_questions.map((question) => {
                        return {
                            id: question.id,
                            name: question.name_ja,
                            name_en: question.name_en,
                            type: checkType(question.answers),
                            answer: null,
                            answers: question.answers
                        }
                    })
                } else{
                    questions = [{
                        id: category.id,
                        name: '',
                        name_en: '',
                        type: 'text',
                        answer: null,
                        answers: null
                    }]
                }

                questionaire.value.push({
                    id: category.id,
                    name: category.name_ja,
                    questions: questions,
                }) 
            })
        })
    }

    onMounted(() => {
        if(!localStorage.getItem('monthly_service_feedback')){
            localStorage.setItem('monthly_service_feedback', JSON.stringify({date: moment(new Date).format('YYYY-MM-DD'), dont_show_again: false}))
        }

        const monthly_service_feedback = JSON.parse(localStorage.getItem('monthly_service_feedback'))

        if(!import.meta.env.PROD || hasFeature('MODAL_SERVICE_FEEDBACK')){
            const showDate = new Date(monthly_service_feedback.date)
            const currentDate = new Date()

            if(showDate <= currentDate ){
                getQuestionaires()
                openServiceFeedBackConfirm.value = true
            }
		}
    })
</script>

<style scoped>

</style>