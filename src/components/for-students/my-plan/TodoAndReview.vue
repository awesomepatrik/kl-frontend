<template>
    <div class="flex flex-col w-full items-center gap-7">
        <DatePickerInterval
            v-model="range"
            :type="2"
            @onChange="onChangeRange"
        />

        <TagLinks :links="links" @onSelect="onSelectTag"/>

        <div v-if="showSpinner" class="flex w-full justify-center items-center min-h-[550px]">
            <Spinner spinner-color="#1F70D2"/>
        </div>

        <div v-else class="flex flex-col lg:flex-row w-full gap-5 ">
            <div class="w-full lg:w-1/2 flex flex-col gap-4">
                <div class="flex justify-between w-full">
                    <label class="font-[600] text-[13px] md:text-[15px]">To do</label>

                    <div v-if="isEditTodo" class="flex gap-4">
                        <a @click="cancelTodo" class="font-[400] text-[11px] md:text-[13px] text-btn-blue cursor-pointer">キャンセル</a>
                        <a @click="saveTodo" class="font-[400] text-[11px] md:text-[13px] text-btn-blue cursor-pointer">更新</a>
                    </div>
                    <svg v-else-if="!props.user" @click="isEditTodo = true" class="cursor-pointer" width="15" height="14" viewBox="0 0 15 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M8.6549 2.33984L0.943756 10.0515C0.904961 10.0905 0.876949 10.1396 0.86361 10.1924L0.00890266 13.623C-0.0166641 13.7263 0.0136825 13.8361 0.0890488 13.9115C0.146074 13.9685 0.223774 14.0001 0.303254 14.0001C0.327598 14.0001 0.352497 13.9971 0.37673 13.9909L3.80734 13.1361C3.86081 13.1228 3.90939 13.0949 3.94818 13.0561L11.66 5.34494L8.6549 2.33984Z" fill="#1F70D2"/>
                        <path d="M13.5701 1.28844L12.7117 0.430063C12.138 -0.143632 11.1382 -0.143076 10.5651 0.430063L9.51367 1.48152L12.5187 4.4865L13.5701 3.43504C13.8567 3.14858 14.0145 2.76731 14.0145 2.3618C14.0145 1.95629 13.8567 1.57501 13.5701 1.28844Z" fill="#1F70D2"/>
                    </svg>
                </div>
                
                <div v-for="items in todo" class="flex flex-col lg:flex-row w-full gap-4">
                    <div v-for="item in items" :key="item.id" class="w-full justify-between">
                        <div class="w-full bg-gray-100 rounded-lg">
                            <div class="flex items-center border-b border-gray-200">
                                <label class="control-label-bold p-4">{{getTitle(item.category)}}</label>
                            </div>
                            <div class="p-3">
                                <TextArea
                                    v-if="isEditTodo"
                                    v-model="item.body"
                                    :rows="3" 
                                    input-class="bg-white"
                                />

                                <div v-else class="control-label h-[80px] whitespace-pre-line text-justify overflow-y-auto">
                                    {{ item.body }}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

            </div>

            <div class="w-full lg:w-1/2 flex flex-col gap-4">
                <div class="flex justify-between w-full">
                    <label class="font-[600] text-[13px] md:text-[15px]">振り返り</label>

                    <div v-if="isEditReflection" class="flex gap-4">
                        <a @click="cancelReflection" class="font-[400] text-[11px] md:text-[13px] text-btn-blue cursor-pointer">キャンセル</a>
                        <a @click="saveReflection" class="font-[400] text-[11px] md:text-[13px] text-btn-blue cursor-pointer">更新</a>
                    </div>
                    <svg v-else-if="!props.user" @click="isEditReflection = true" width="15" height="14" viewBox="0 0 15 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M8.6549 2.33984L0.943756 10.0515C0.904961 10.0905 0.876949 10.1396 0.86361 10.1924L0.00890266 13.623C-0.0166641 13.7263 0.0136825 13.8361 0.0890488 13.9115C0.146074 13.9685 0.223774 14.0001 0.303254 14.0001C0.327598 14.0001 0.352497 13.9971 0.37673 13.9909L3.80734 13.1361C3.86081 13.1228 3.90939 13.0949 3.94818 13.0561L11.66 5.34494L8.6549 2.33984Z" fill="#1F70D2"/>
                        <path d="M13.5701 1.28844L12.7117 0.430063C12.138 -0.143632 11.1382 -0.143076 10.5651 0.430063L9.51367 1.48152L12.5187 4.4865L13.5701 3.43504C13.8567 3.14858 14.0145 2.76731 14.0145 2.3618C14.0145 1.95629 13.8567 1.57501 13.5701 1.28844Z" fill="#1F70D2"/>
                    </svg>
                </div>
                
                <div v-for="items in reflection" class="flex flex-col lg:flex-row w-full gap-4">
                    <div v-for="item in items" :key="item.id" class="w-full justify-between">
                        <div class="w-full bg-gray-100 rounded-lg">
                            <div class="flex items-center border-b border-gray-300">
                                <label class="control-label-bold p-4">{{getTitle(item.category)}}</label>
                            </div>
                            <div class="p-3">
                                <TextArea 
                                    v-if="isEditReflection"
                                    v-model="item.body"
                                    :rows="3" 
                                    input-class="bg-white"
                                />
                                <div v-else class="control-label h-[80px] whitespace-pre-line text-justify overflow-y-auto">
                                    {{ item.body }}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                
            </div>
        </div>
    </div>
</template>

<script setup>
    import DatePickerInterval from '@/components/common/DatePickerInterval.vue'
    import TagLinks from '@/components/common/TagLinks.vue'
    import TextArea from '@/components/common/TextArea.vue'
    import Spinner from '@/components/Spinner.vue'
    import { onMounted, ref, computed } from 'vue'
    import moment from 'moment-timezone'
    import { useStore } from 'vuex'
    import { Types, Categories, Titles } from '../../../enums/study-plan-todo'

    const props = defineProps({
        user: {
			type: Object,
			default: null
		}
    })

    const store = useStore()
    
    const user = computed(() => {
        return props.user ? props.user : store.state.global.user
    })

    const range = ref(null)
    const links = ref([])
    const todo = ref([])
    const reflection = ref([])
    const isEditTodo = ref(false)
    const isEditReflection = ref(false)
    const form = ref({
        start_date: null,
        end_date: null
    })
    const showSpinner = ref(false)

    async function generateWeekAndTodos(from, to){
        const dateDiff = moment(to).diff(moment(from), 'days')
        const weekLinks = []
        let weekCount = 0

        for(let i = 1; i <= dateDiff; i++){
            if(moment(from).add(i, 'days').format('ddd') === 'Mon'){
                weekCount = weekCount + 1
                weekLinks.push({
                    value: moment(from).add(i, 'days').format('YYYY-MM-DD') + '/' + moment(from).add(i + 6, 'days').format('YYYY-MM-DD'),
                    text : weekCount + '週目',
                    selected: weekCount === 1 ? true : false
                })
            }
        }
        form.value.start_date = weekLinks.find(x => x.selected === true).value.split('/')[0]
        form.value.end_date = weekLinks.find(x => x.selected === true).value.split('/')[1]
        links.value = weekLinks

        await getTodos()
    }

    function onChangeRange(e){
        isEditTodo.value = false
        isEditReflection.value = false
        generateWeekAndTodos(e.from, e.to)
    }

    async function onSelectTag(e){
        isEditTodo.value = false
        isEditReflection.value = false
        form.value.start_date = e.value.split('/')[0]
        form.value.end_date = e.value.split('/')[1]
        await getTodos()
    }

    function getTitle(category){
        switch(category){
            case Categories.StudyVideoIt :
                return Titles.StudyVideoIt
            case Categories.StudyVideo :
                return Titles.StudyVideo
            case Categories.OnlineLessonIt :
                return Titles.OnlineLessonIt
            case Categories.OnlineLesson :
                return Titles.OnlineLesson
            case Categories.OtherIt :
                return Titles.OtherIt
            case Categories.Other :
                return Titles.Other
        }
    }

    function refreshTodos(){
        todo.value = [
            [
                {id:1, type: Types.Todo, category: Categories.StudyVideoIt, body: ''},
                {id:2, type: Types.Todo, category: Categories.StudyVideo, body: ''}
            ],
            [
                {id:1, type: Types.Todo, category: Categories.OnlineLessonIt, body: ''},
                {id:2, type: Types.Todo, category: Categories.OnlineLesson, body: ''}
            ],
            [
                {id:1, type: Types.Todo, category: Categories.OtherIt, body: ''},
                {id:2, type: Types.Todo, category: Categories.Other, body: ''}
            ]
        ]

        reflection.value = [
            [
                {id:1, type: Types.Reflection, category: Categories.StudyVideoIt, body: ''},
                {id:2, type: Types.Reflection, category: Categories.StudyVideo, body: ''}
            ],
            [
                {id:1, type: Types.Reflection, category: Categories.OnlineLessonIt, body: ''},
                {id:2, type: Types.Reflection, category: Categories.OnlineLesson, body: ''}
            ],
            [
                {id:1, type: Types.Reflection, category: Categories.OtherIt, body: ''},
                {id:2, type: Types.Reflection, category: Categories.Other, body: ''}
            ]
        ]
    }

    async function getTodos(){
        refreshTodos()

        showSpinner.value = true

        await axios.get('/v2/students/'+ user.value.uuid + '/todos', {params: form.value}).then(response => {
            response.data.todos.forEach((item) => {
                switch(item.type){
                    case Types.Todo :
                        todo.value.forEach(async (items) => {
                            const todoObj = items.find(x => x.category === item.category)
                            if(todoObj) {
                                todoObj.id = item.id
                                todoObj.type = item.type
                                todoObj.category = item.category
                                todoObj.body = item.body
                                todoObj.error = null
                            }
                        })
                        break
                    case Types.Reflection :
                        reflection.value.forEach(async (items) => {
                            const reflectionObj = items.find(x => x.category === item.category)
                            if(reflectionObj) {
                                reflectionObj.id = item.id
                                reflectionObj.type = item.type
                                reflectionObj.category = item.category
                                reflectionObj.body = item.body
                                reflectionObj.error = null
                            }
                        })
                        break
                }
            })
        })

        showSpinner.value = false
    }

    async function saveTodo(){
        todo.value.forEach(async (items) => {
            items.forEach(async (item, index) => {
                const payload = {
                    body: item.body,
                    category: item.category,
                    type: item.type,
                    start_date: form.value.start_date,
                    end_date: form.value.end_date
                }

                await axios.post('/v2/students/'+ user.value.uuid +'/todos', payload).then(async(response) => {
                    isEditTodo.value = false
                    await getTodos()
                })
            })
        })
    }

    function cancelTodo(){
        isEditTodo.value = false
        getTodos()
    }

    async function saveReflection(){
        reflection.value.forEach(async (items) => {
            items.forEach(async (item, index) => {            
                const payload = {
                    body: item.body,
                    category: item.category,
                    type: item.type,
                    start_date: form.value.start_date,
                    end_date: form.value.end_date
                }

                await axios.post('/v2/students/'+ user.value.uuid +'/todos', payload).then(async(response) => {
                    isEditReflection.value = false
                    await getTodos()
                })
            })
        })
    }

    function cancelReflection(){
        isEditReflection.value = false
        getTodos()
    }

    function copyMainArray(mainArray) {
        return JSON.parse(JSON.stringify(mainArray))
    }

    onMounted(async () => {
        const start = moment().startOf('month').format('YYYY-MM-DD')
        const end = moment().endOf('month').format('YYYY-MM-DD')

        generateWeekAndTodos(start, end)
    })

</script>