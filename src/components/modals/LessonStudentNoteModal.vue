<template>
    <ModalContainer :is-open="modalOpen" :close-click="toggleModal">
        <div class="flex flex-col w-full px-10 items-center">
            <h2 class="text-black text-[20px] font-[600] text-center tracking-[0.1em] mb-5">レッスンメモ</h2>

            <template v-if="(lesson.student_notes && lesson.student_notes.length) || (lesson.teacher_notes && lesson.teacher_notes.length > 0)">

                <!--Student -->
                <div v-if="lesson.student_notes && lesson.student_notes.length > 0 && !isEdit" class="flex flex-col w-full rounded-lg border border-default-border mb-5 relative">
                    <div v-if="lesson.status === 'confirmed' && role !== 'admin'" class="absolute right-0 p-2 z-10">
                        <svg @click="isEdit =! isEdit" class="text-btn-blue w-5 h-5 cursor-pointer" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 576 512">
                            <path d="M402.6 83.2l90.2 90.2c3.8 3.8 3.8 10 0 13.8L274.4 405.6l-92.8 10.3c-12.4 1.4-22.9-9.1-21.5-21.5l10.3-92.8L388.8 83.2c3.8-3.8 10-3.8 13.8 0zm162-22.9l-48.8-48.8c-15.2-15.2-39.9-15.2-55.2 0l-35.4 35.4c-3.8 3.8-3.8 10 0 13.8l90.2 90.2c3.8 3.8 10 3.8 13.8 0l35.4-35.4c15.2-15.3 15.2-40 0-55.2zM384 346.2V448H64V128h229.8c3.2 0 6.2-1.3 8.5-3.5l40-40c7.6-7.6 2.2-20.5-8.5-20.5H48C21.5 64 0 85.5 0 112v352c0 26.5 21.5 48 48 48h352c26.5 0 48-21.5 48-48V306.2c0-10.7-12.9-16-20.5-8.5l-40 40c-2.2 2.3-3.5 5.3-3.5 8.5z"/>
                        </svg>
                    </div>
                
                    <div class="flex item-start w-full pb-3 pt-5">
                        <div v-if="lesson.student_notes[0].user.avatar && lesson.student_notes[0].user.avatar != null" v-html="lesson.student_notes[0].user.avatar" class="-ml-5 -mt-8 flex items-center justify-center">
                        </div>
                        <div v-else class="-ml-5 w-9 h-9 flex items-center justify-center bg-blue-100 rounded-full border-2 border-blue-500">
                            <svg class="w-5 text-white" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" fill="currentColor" ><path d="M272 304h-96C78.8 304 0 382.8 0 480c0 17.67 14.33 32 32 32h384c17.67 0 32-14.33 32-32C448 382.8 369.2 304 272 304zM48.99 464C56.89 400.9 110.8 352 176 352h96c65.16 0 119.1 48.95 127 112H48.99zM224 256c70.69 0 128-57.31 128-128c0-70.69-57.31-128-128-128S96 57.31 96 128C96 198.7 153.3 256 224 256zM224 48c44.11 0 80 35.89 80 80c0 44.11-35.89 80-80 80S144 172.1 144 128C144 83.89 179.9 48 224 48z" ></path>
                            </svg>
                        </div>
                        <div class="flex flex-col gap-3 w-full px-3">
                            <div class="flex flex-col w-full">
                                <h2 class="font-[700] text-[13px]">{{ lesson.student_notes[0].user.name_en }}</h2>
                                <label class="font-[400] text-[13px]">Student</label>
                            </div>

                            <RichTextEditor
                                v-if="renderComponent"
                                wrapper-class="mb-5 opacity-80 control-label preview-rich-text-box" 
                                v-model="bodyPreview"
                                :editable="false"
                                id="editor1"
                            />

                            <div class="text-[11px] font-[400] opacity-50">
                                {{ timeElapsed.student }}
                            </div>
                        </div>
                    </div>
                </div>

                <div v-else-if="lesson.student_notes && lesson.student_notes.length > 0 && isEdit" class="flex flex-col w-full mb-5 ">
                    <RichTextEditor
                        v-if="renderComponent"
                        id="editor2"
                        wrapper-class="mb-5 h-64"
                        v-model="form.body" 
                        placeholder="【記入例】
                        英語 : I want to know my English level.
                        IT : I want to learn about object oriented code.
                        esports : I want to improve English skills with Fortnight"
                    />

                    <div class="flex justify-end w-full gap-3">
                        <ButtonOuterBlue
                            @click="isEdit = false"
                            add-class="w-full lg:w-[150px] mb-7"
                        >
                            キャンセル
                        </ButtonOuterBlue>

                        <ButtonInnerBlue
                            @click="saveNote"
                            add-class="w-full lg:w-[150px] mb-7"
                            :show-spinner="showSpinner"
                        >
                            保存する
                        </ButtonInnerBlue>
                    </div>
                </div>
                <!--End Student -->
                
                <!--Teacher -->
                <div v-if="lesson.teacher_notes && lesson.teacher_notes.length > 0" class="flex w-full items-start rounded-lg border border-default-border pb-3 pt-5 mb-5">
                    <div v-if="lesson.teacher_notes[lesson.teacher_notes.length -1].user.avatar && lesson.teacher_notes[lesson.teacher_notes.length -1].user.avatar != null" v-html="lesson.teacher_notes[lesson.teacher_notes.length -1].user.avatar" class="-ml-5 flex items-center justify-center">
                    </div>                    
                    <div v-else class="-ml-5 w-9 h-9 flex items-center justify-center bg-blue-100 rounded-full border-2 border-blue-500">
                        <svg class="w-5 text-white" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" fill="currentColor" data-v-ad4fba0e=""><path d="M272 304h-96C78.8 304 0 382.8 0 480c0 17.67 14.33 32 32 32h384c17.67 0 32-14.33 32-32C448 382.8 369.2 304 272 304zM48.99 464C56.89 400.9 110.8 352 176 352h96c65.16 0 119.1 48.95 127 112H48.99zM224 256c70.69 0 128-57.31 128-128c0-70.69-57.31-128-128-128S96 57.31 96 128C96 198.7 153.3 256 224 256zM224 48c44.11 0 80 35.89 80 80c0 44.11-35.89 80-80 80S144 172.1 144 128C144 83.89 179.9 48 224 48z" ></path>
                        </svg>
                    </div>
                    <div class="flex flex-col gap-3 w-full px-3">
                        <div class="flex flex-col w-full">
                            <h2 class="font-[700] text-[13px]">{{ lesson.teacher_notes[lesson.teacher_notes.length -1].user.name_en }}</h2>
                            <label class="font-[400] text-[13px]">Teacher</label>
                        </div>

                        <RichTextEditor
                            v-if="renderComponent"
                            id="editor3"
                            wrapper-class="mb-5 opacity-80 control-label preview-rich-text-box" 
                            v-model="lesson.teacher_notes[lesson.teacher_notes.length -1].body"
                            :editable="false"
                        />

                        <div class="text-[11px] font-[400] opacity-50">
                            {{ timeElapsed.teacher }}
                        </div>
                    </div>
                </div>
                <!--End Teacher-->
            </template>

            <template v-else-if="lesson.status === 'confirmed' && role !== 'admin'" >
                <div class="flex flex-col w-full items-center">
                    <RichTextEditor
                        v-if="renderComponent"
                        id="editor4"
                        wrapper-class="mb-5 h-48" 
                        v-model="form.body" 
                        placeholder="【記入例】
                        英語 : I want to know my English level.
                        IT : I want to learn about object oriented code.
                        esports : I want to improve English skills with Fortnight"
                    />

                    <ButtonInnerBlue
                        @click="saveNote"
                        add-class="w-full lg:w-[250px] mb-7"
                        :show-spinner="showSpinner"
                    >
                        保存する
                    </ButtonInnerBlue>
                </div>
            </template>

            <template v-else>
                <div class="flex w-full justify-center items-center h-64 control-label-bold">
                    No notes/feedback posted.
                </div>
            </template>
        </div>
    </ModalContainer>
</template>

<script setup>
    import ModalContainer from '@/components/common/ModalContainer.vue'
    import ButtonInnerBlue from '@/components/common/ButtonInnerBlue.vue'
    import ButtonOuterBlue from '@/components/common/ButtonOuterBlue.vue'
    import TextArea from '@/components/common/TextArea.vue'
    import RichTextEditor from '@/components/common/RichTextEditor.vue'
    import moment from 'moment'
    import momentTimezone from 'moment-timezone'
    import { ref, watch, nextTick, computed } from 'vue'
    import { useStore } from 'vuex'


    const props = defineProps({
        lesson:{
            type: Object,
            default :{}
        },
        open: {
            type: Boolean,
            default: false
        },
        reservation: {
            type: Object,
            default: {}
        }
    })

    const emit = defineEmits(['close','saved', 'hasNewComment'])

    const store = useStore()

    const modalOpen = ref(false)
    const form = ref({
        body: props.lesson.student_notes && props.lesson.student_notes.length > 0 ? props.lesson.student_notes[0].body : '',
        comment_id: null
    })
    const bodyPreview = ref(props.lesson.student_notes && props.lesson.student_notes.length > 0 ? props.lesson.student_notes[0].body: '')
    const showSpinner = ref(false)
    const isEdit = ref(false)
    const renderComponent = ref(true)
    const timeElapsed = ref({
        studentInterval: null,
        teacherInterval: null,
        student: null,
        teacher: null
    })
    const role = computed(() => store.state.global.role)
    
    async function forceRerender(){
        renderComponent.value = false
        await nextTick()
        renderComponent.value = true
    }

    function toggleModal(){
        modalOpen.value =! modalOpen.value
        if(modalOpen.value === false){
            Object.keys(form.value).forEach((key) => form.value[key] = null)
            isEdit.value = false
            emit('close')
        }
    }

    async function saveNote(){
        showSpinner.value = true
        await axios.patch('/v2/reservations/' + props.lesson.uuid + '/comments', form.value ).then((response) => {
     
            bodyPreview.value = form.value.body
            showSpinner.value = false
            isEdit.value = false

            store.dispatch('showToaster', {
                open: true,
                message: 'Notes saved',
                type: 'success'
            })

            emit('saved', {
                id: props.lesson.id,
                comment:{
                    id: form.value.comment_id,
                    body: form.value.body
                }
                
            })

        }).catch((error) => {
            showSpinner.value = false
        })
    }

    watch(() => props.open, (newVal, oldVal) => {
        modalOpen.value = newVal
        if(!form.value.body){
            form.value.body = props.lesson.student_notes && props.lesson.student_notes.length > 0 ? props.lesson.student_notes[0].body : ''
            form.value.comment_id = props.lesson.student_notes && props.lesson.student_notes.length > 0 ? props.lesson.student_notes[0].id : null
        }
    })

    watch(() => props.lesson, (newVal, oldVal) => {
        isEdit.value = false
        bodyPreview.value = newVal.student_notes && newVal.student_notes.length > 0 ? newVal.student_notes[0].body : ''
        form.value.body = newVal.student_notes && newVal.student_notes.length > 0 ? newVal.student_notes[0].body : ''
        form.value.comment_id = newVal.student_notes && newVal.student_notes.length > 0 ? newVal.student_notes[0].id : null

        clearInterval(timeElapsed.value.studentInterval)
        clearInterval(timeElapsed.value.teacherInterval)
        
        if(newVal.student_notes.length > 0){
            timeElapsed.value.student = moment(newVal.student_notes[0].updated_at ? newVal.student_notes[0].updated_at : newVal.student_notes[0].created_at).fromNow(true) + ' ago' 
            timeElapsed.value.studentInterval = setInterval(() => {
                timeElapsed.value.student = moment(newVal.student_notes[0].updated_at ? newVal.student_notes[0].updated_at : newVal.student_notes[0].created_at).fromNow(true) + ' ago' 
            }, 60000)
        }
        
        if(newVal.teacher_notes.length > 0){
            timeElapsed.value.teacher = moment(newVal.teacher_notes[0].updated_at ? newVal.teacher_notes[0].updated_at : newVal.teacher_notes[0].created_at).fromNow(true) + ' ago' 
            timeElapsed.value.teacherInterval = setInterval(() => {
                timeElapsed.value.teacher = moment(newVal.teacher_notes[0].updated_at ? newVal.teacher_notes[0].updated_at : newVal.teacher_notes[0].created_at).fromNow(true) + ' ago' 
            }, 60000)
        }

        forceRerender()
        if (modalOpen.value) emit('hasNewComment', [props.lesson.id], false, true)
       
    },{deep:true})
</script>