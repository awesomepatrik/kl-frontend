<template>
    <ModalContainer :is-open="props.open" :close-click="closeModal" wrapper-class="fixed top-0 md:w-3/9 lg:w-3/9">
        <div class="flex w-full flex-col px-10 pb-10">
            <h2 class="header-title mb-5 self-center">本当にキャンセルしますか</h2>

            <template v-for="question in questionaire" :key="question.id">
                <div class="mb-4">
                    <div class="control-label-bold mb-2 mt-3">{{ question.name_ja }}</div>

                    <template v-if="question.type === 'radio'">
                        <div v-for="(radio, index) in question.answers" :key="index">
                            <div class="flex gap-1">
                                <div class="basis-2">
                                    <input type="radio" :value="radio.id" v-model="question.answer">
                                </div>
                                <div class="w-full control-label"> {{ radio.name_ja }} </div>
                            </div>
                            <div class="flex gap-1" v-if="radio.type == 'text'">
                                <div class="basis-3">&nbsp;</div>
                                <TextArea v-if="!disableTextareaIfNotSelected(question.answer, radio.id)" 
                                    :disabled="disableTextareaIfNotSelected(question.answer, radio.id)" 
                                    v-model="radio.other_answer" 
                                    :rows="3" 
                                    placeholder="Please specify your reasons here..."
                                />
                            </div>
                        </div>
                    </template>

                    <template v-else-if="question.type === 'text'">
                        <div class="flex gap-1">
                            <TextArea v-model="question.other_answer" :rows="3" placeholder="Please specify your reasons here..."/>
                        </div>
                    </template>
                </div>
            </template>
        </div>
        <div class="flex flex-col lg:flex-row w-full gap-3 px-5 lg:px-10 mb-10">
            <ButtonOuterBlue @click="closeModal" add-class="w-full">いいえ</ButtonOuterBlue>
            <ButtonInnerBlue :show-spinner="feedbackSpinner" @click="submitFeedback" add-class="w-full">はい</ButtonInnerBlue>
        </div>
    </ModalContainer>
</template>

<script setup>
    import { computed, ref, watch, onMounted } from 'vue'
    import TextArea from '@/components/common/TextArea.vue'
    import ButtonInnerBlue from '@/components/common/ButtonInnerBlue.vue'
    import ButtonOuterBlue from '@/components/common/ButtonOuterBlue.vue'
    import ModalContainer from '@/components/common/ModalContainer.vue'
    import { useStore } from 'vuex'
   
    const store = useStore()
    const props = defineProps({
        open: {
            type: Boolean,
            default: false
        }
    })

    const emit = defineEmits(['closeModal']);
    const choicesWithFreetext = ref([11,15,19])
    const questionaire = ref([]);
    const feedbackSpinner = ref(false);
    const payload = ref({
            category_name: 'subscription_cancellation',
            answers: []
        })

    function closeModal(){
        emit('closeModal')
    }

    function disableTextareaIfNotSelected(answer, radio_selected) {
        return !(answer == radio_selected && choicesWithFreetext.value.includes(answer))
    }

    onMounted(async() => {
        try {
            feedbackSpinner.value = true
            await getQuestionnaire();
            feedbackSpinner.value = false
        } catch(e) {
            console.log('Questionnaire - Subscription Cancellation Error : ',e)
        }
    })
    
    async function getQuestionnaire() {
        await axios.get('/v2/questionnaire?category_name=subscription_cancellation').then((response) => {
            questionaire.value = [];
            response.data.questions.forEach((category, index) => {
                let question = []

                question = {
                    id: category.id,
                    name_ja: category.name_ja,
                    name_en: category.name_en,
                    type: category.answers.length == 0 ? 'text' : 'radio',
                    answer: null,
                }

                category.answers.forEach((answer) => {
                    answer['type'] = checkType(answer);
                    answer['other_answer'] = null;
                })

                question['answers'] = category.answers;
                if (question.type == 'text') question['other_answer'] = null;      

                questionaire.value.push(question) 
            })
        }).catch(e => {

        })
    }

    function checkType(answer){
       return !choicesWithFreetext.value.includes(answer.id) ? 'radio' : 'text';
    }

    async function submitFeedback(){

        let answers = []
        
        feedbackSpinner.value = true

        questionaire.value.forEach((question) => {
            let answer = null
            let answerSet = new Set(question.answers)
            let answerArray = [...answerSet]
            if (answerArray.length > 0){
                let answerObj = answerArray.find(x => parseInt(x.id) === question.answer)
                
                answer = {
                    question_id: question.id,
                    answer_id: answerObj ? answerObj.id : null
                }
                if (choicesWithFreetext.value.includes(answer.answer_id)) answer['other_answer'] = answerObj ? answerObj.other_answer : null
            } else {
                answer = {
                    question_id: question.id,
                    other_answer: question.other_answer
                }
            }
            
            if(answer) answers.push(answer)
        })

        payload.value.answers = answers

        await axios.post('/v2/questionnaire/answer', payload.value).then(async (response) => {
            await cancellation()
            feedbackSpinner.value = false
            closeModal()
        }).catch(e => {
            store.dispatch('showToaster',{
                open:true,
                type:'error',
                message:"Kindly select an answer before clicking 'Submit'"
            })
            feedbackSpinner.value = false
        })

        
    }

    async function cancellation(){
        await axios.post(`/v2/subscriptions/cancel-subscription`,{}).then(async(result)=>{
            await store.dispatch('getUser')
            store.dispatch('showToaster',{
                open:true,
                type:'success',
                message:'Subscription successfully cancelled!'
            })
        }).catch(error => {
            console.log('Subscription Cancellation: Failed');
        })
    }
</script>

<style>

</style>