<template>
  <div class="flex flex-col w-full">
    <h2 class="header-title leading-[27.24px] mb-5">Feedback</h2>
    <div class="content-container items-center">

      <div class="content lg:w-3/4 sm:w-full mb-6">
        <img class="w-[100%]" src="/src/assets/images/feedback-header.png" alt="">
      </div>
          
      <div class="content-section lg:w-3/4 sm:w-full w-[100%] mt-6">
        <div class="header-title">
          <h1 class="text-[30px] mb-5">アンケート</h1>
          <div class="">※必ず本日のご受講に関する情報のご記入をお願いいたします。</div>
          <h1 class="mt-6 mb-6">Please be sure to fill in the information regarding today's lesson.</h1>
        </div>
        <hr class="h-2 bg-[#56a49b] border-red-100 rounded-sm">
        <h1 class="mt-6 text-red-600 font-semibold">* Indicates required question</h1>        
      </div>
      
      <div class="content-section lg:w-3/4 sm:w-full w-[100%] mt-6">
        <div class="">先生は誰が担当しましたか？（Who was your teacher today?）<span class="text-red-600 font-bold">*</span></div>
          <div class="grid grid-cols-3 gap-5 mt-4">
            <DropDown 
              label="Teacher"
              v-model="refs.form.teacher_id"
              wrapper-class="mb-3" 
              input-class=" h-[40px] lg:h-[50px]"
              :options="refs.teacherOptions" 
            />
        </div>          
      </div>
      
      <div class="content-section lg:w-3/4 sm:w-full w-[100%] mt-6">
        <div class="">レッスン日をご記入ください（Lesson day）<span class="text-red-600 font-bold">*</span></div>
        <div class="grid grid-cols-3 gap-5 mt-4">
          <DatePicker 
            label="Date"
            id="date-schedule"
            wrapper-class="w-full" 
            v-model="refs.form.lesson_date"
          />
        </div>                  
      </div>

      <div class="content-section lg:w-3/4 sm:w-full w-[100%] mt-6">
        <div class="">レッスンの時間をご記入下さい（Lesson hour ）</div>
        <div class="grid grid-cols-3 gap-5 mt-4">
          <DropDown 
            label="Time"
            v-model="refs.form.lesson_time"
            :options="refs.timePeriodOptions"
            wrapper-class="w-full"
            id="ddlTime"
          />
        </div>                  
      </div>

      <div class="content-section lg:w-3/4 sm:w-full w-[100%] mt-6">
        <div class="">本日ご受講いただいたコースは下記のどれでしょうか？ （Which of the following courses did you take today?）<span class="text-red-600 font-bold">*</span></div>
        <div class="grid grid-cols-3 gap-5 w-full mt-4">
          <DropDown 
            label="Course"
            v-model="refs.form.course_id"
            :options="refs.courseOptions"
            placeholder="Course"
            wrapper-class="col-span-3 lg:col-span-1"
            id="ddlCourse"
          />
        </div>                
      </div>

      <div class="content-section lg:w-3/4 sm:w-full w-[100%] mt-6">
        <div class="mb-10">本日のレッスンはどうでしたか？１～５で評価をお願いします。５大変良い、４良い、３普通、２やや良くない、１良くない　満足だった場合は４以上つけていただけると嬉しいです。 （How was today's lesson? Please rate it on a scale of 1 to 5. If you were satisfied, I would appreciate it if you could rate it 4 or above.）<span class="text-red-600 font-bold">*</span></div>

        <div class="flex w-full gap-10">
            <div class="form-check" v-for="lesson in rateLesson" :key="lesson.value">
              <input class="form-check-input appearance-none rounded-full h-5 w-5 border border-gray-300 bg-white checked:bg-green-600 checked:border-green-600 focus:outline-none transition duration-200 mt-1 align-top bg-no-repeat bg-center bg-contain float-left mr-1 cursor-pointer" type="radio" :value="lesson.value" name="flexRadioLesson" :id="lesson.name" v-model="refs.form.lesson_ratings">
              <label class="ml-1 control-label-bold inline-block " for="flexRadioLesson">
                  {{ lesson.text }}
              </label>
            </div>
        </div>        

      </div>

      <div class="content-section lg:w-3/4 sm:w-full mt-6">
        <div class="">レッスンに関して何かコメントがございましたらお願いします。（If you have any comments regarding the lesson, please let us know）</div>
        <div class="grid grid-cols-3 gap-5 w-full mt-4">
          <TextArea
            v-model="refs.form.lesson_comments"
            :input-class="'border border-default-border bg-white'"
            placeholder="Your answer"
            wrapper-class="col-span-3"
            label-class="control-label-bold"
          />
        </div>
      </div>    

      <div class="content-section lg:w-3/4 sm:w-full w-[100%] mt-6">
        <div class="mb-10">本日受講されたカリキュラムの満足度を教えてください。    ５大変良い、４良い、３普通、２やや良くない、１良くない  （ Please let us know your satisfaction with the curriculum）<span class="text-red-600 font-bold">*</span></div>

        <div class="flex w-full gap-10">
          <div class="form-check" v-for="curriculum in rateCurriculum" :key="curriculum.value">
            <input class="form-check-input appearance-none rounded-full h-5 w-5 border border-gray-300 bg-white checked:bg-green-600 checked:border-green-600 focus:outline-none transition duration-200 mt-1 align-top bg-no-repeat bg-center bg-contain float-left mr-1 cursor-pointer" type="radio" :value="curriculum.value" name="flexRadioCurriculum" :id="curriculum.name" v-model="refs.form.curriculum_ratings">
            <label class="ml-1 control-label-bold inline-block " for="flexRadioCurriculum">
              {{ curriculum.text }}
            </label>
          </div>
        </div>        

    </div>
      
      <div class="content-section lg:w-3/4 sm:w-full w-[100%] mt-6">
        <div class="">カリキュラムに関して何かコメントがございましたらお願いします。 （If you have any comments regarding the curriculum, please let us know）</div>
        <div class="grid grid-cols-3 gap-5 w-full mt-4">
          <TextArea
            v-model="refs.form.curriculum_comments"
            :input-class="'border border-default-border bg-white'"
            placeholder="Your answer"
            wrapper-class="col-span-3"
            label-class="control-label-bold"
          />
        </div>        
      </div>

      <div class="flex flex-col lg:flex-row lg:w-3/4 sm:w-full justify-between mt-6">
        
        <div class="flex flex-row sm:w-full md:w-full lg:items-start">
          <ButtonInnerBlue @click="submitForm" :disabled="processing" add-class="lg:w-1/2 md:3/4 w-full">Submit</ButtonInnerBlue>
        </div>
        
        <div class="flex flex-row sm:w-full lg:justify-end">
          <ButtonInnerBlue @click="clearForm" add-class="lg:w-1/2 md:3/4 w-full sm:mt-2">Clear Form</ButtonInnerBlue>
        </div>

      </div>      
      
    </div>
  </div>
</template>

<script setup>
    import { ref, onMounted } from 'vue'
    import DropDown from '@/components/common/DropDown.vue'
    import DatePicker from '@/components/common/DatePicker.vue'
    import ButtonInnerBlue from '@/components/common/ButtonInnerBlue.vue'
    import TextArea from '@/components/common/TextArea.vue'
    import { useRouter, useRoute } from 'vue-router'
    import { teacherIdOptions, courseIdNonStudyAbroadOptions, getTimePeriodListJapan } from '../../helpers/dropdown'

    import { useStore } from 'vuex'
    import moment from 'moment-timezone'

    const router = useRouter()
    const route = useRoute()
    const store = useStore()

    const rateLesson = [
      {value: 1, text: '1'},
      {value: 2, text: '2'},
      {value: 3, text: '3'},
      {value: 4, text: '4'},
      {value: 5, text: '5'}
    ]    

    const rateCurriculum = [
      {value: 1, text: '1'},
      {value: 2, text: '2'},
      {value: 3, text: '3'},
      {value: 4, text: '4'},
      {value: 5, text: '5'}
    ]    
    
    const refs = ref({
      form:{
        lesson_date: null,
        lesson_time: null,
        student_id: store.state.global.user.id,
        teacher_id: null,
        course_id: null,
        lesson_ratings: null,
        lesson_comments: null,
        curriculum_ratings: null,
        curriculum_comments: null,
      },
      teacherOptions: [],
      courseOptions: [],
      timePeriodOptions: [],
      showSpinner: false
    })

    const processing = ref(false)

    function clearForm() {

      refs.value.form.lesson_date = null
      refs.value.form.lesson_time = null
      refs.value.form.student_id = store.state.global.user.id
      refs.value.form.teacher_id = null
      refs.value.form.course_id = null
      refs.value.form.lesson_ratings = null
      refs.value.form.lesson_comments = null
      refs.value.form.curriculum_ratings = null
      refs.value.form.curriculum_comments = null

    }

    async function submitForm() {

      const endpoint = '/v2/survey-feedback-rating/'
      const axiosConfig = {
        url: endpoint,
        method: 'post',
        data: refs.value.form
      }

      processing.value = true
      refs.value.showSpinner = true
      await axios(axiosConfig).then((response) =>{
        const action =  'created' 
        
        store.dispatch('showToaster',{
            open: true,
            type: 'success',
            message: 'Feedback Survey '+ action +' successfully'
        })

        processing.value = false
        refs.value.showSpinner = false

        clearForm()                    
      }).catch((e) => {
        processing.value = false
        refs.value.showSpinner = false
      })
      processing.value = false
      refs.value.showSpinner = false
    }    

    onMounted(async () =>{
      await store.dispatch('toggleLoader')

      refs.value.teacherOptions = await teacherIdOptions()
      refs.value.courseOptions = await courseIdNonStudyAbroadOptions()
      refs.value.timePeriodOptions = getTimePeriodListJapan()
      
      await store.dispatch('toggleLoader')
    })

</script>