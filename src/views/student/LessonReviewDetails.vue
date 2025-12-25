<template>
     <div v-if="videoDetails" class="flex flex-col">
        <h2 class="header-title leading-[27.24px] font-[600] w-full mb-5">レッスン復習 - {{videoDetails.course}}</h2>
        <div class="content-container gap-5">
            
            <div class="flex flex-col lg:flex-row w-full gap-4 shadow-lg">
                <div class="w-full lg:w-8/12 bg-black border border-default-border h-fit">
                    <VideoPlayer 
                        v-if="renderComponent"
                        :video="videoDetails.url"
                        id="video-player-1"
                        :addTimeStampTrigger="triggerAddTimeStamp"
                        @returnTimeStamp="retrieveTimeStamp"
                        :setTimeStamp="videoTimeStamp"
                    />
                </div>
                
                <div class="w-full lg:w-4/12 border border-default-border rounded-t-lg pb-5 min-h-[500px]">
                    <div class="flex w-full justify-center pt-3 border-b border-default-border gap-2">
                        <button v-for="(tab, index) in Object.keys(tabs)" :key="index" 
                            class="font-semibold py-2 text-xs w-[120px] text-black" 
                            :class="tabs[tab].open ? 'border-b-2 border-btn-blue': ''"
                            @click="clickTab(tab)"
                        >
                            {{tabs[tab].text}}
                        </button>
                    </div>

                    <!--Lesson Information-->
                    <div v-if="tabs.lesson_information.open" class="flex flex-col w-full px-3 pt-5 rounded-lg">
                        <div class="flex w-full even:bg-white odd:bg-gray-100 p-3 items-center">
                            <span class="font-semibold text-xs text-black w-48 tracking-wide">Course Content</span>
                            <div class="flex flex-wrap w-full">
                                <span v-for="(tag, index) in videoDetails.tags" :key="index" class="text-xs text-black rounded-lg border border-default-border p-1 bg-btn-control tracking-wide">{{tag}}</span>
                            </div>
                        </div>

                        <div class="flex w-full even:bg-white odd:bg-gray-100 p-3 items-center">
                            <span class="font-semibold text-xs text-black w-48 tracking-wide">Attendance Status</span>
                            <span class="text-xs text-black w-full tracking-wide">{{videoDetails.attended === 1 ? 'Attended': 'Absent'}}</span>
                        </div>

                        <div class="flex w-full even:bg-white odd:bg-gray-100 p-3 items-center">
                            <span class="font-semibold text-xs text-black w-48 tracking-wide">Teacher</span>
                            <span class="text-xs text-black w-full tracking-wide">{{videoDetails.teacher}}</span>
                        </div>

                        <div class="flex w-full even:bg-white odd:bg-gray-100 p-3 items-center">
                            <span class="font-semibold text-xs text-black w-48 tracking-wide">Date</span>
                            <span class="text-xs text-black w-full tracking-wide">{{videoDetails.date}}</span>
                        </div>
                    </div>

                    <!--Note -->
                    <div 
                        v-if="tabs.note.open"
                        class="flex flex-col w-full h-full pt-2 pl-3 pr-3"
                        style="max-height: 504px;"
                    >
                        <div 
                            class="flex flex-col w-full h-4/5 overflow-auto"
                        >
                            <!-- Each Note List -->
                            <div v-for="note in notes" :key="note.id">
                                <div class="flex w-full">
                                    <div class="flex flex-col lg:w-1/2">
                                        <div v-if="note.video_timestamp != null">
                                            <span 
                                                class="tracking-wide text-blue-600 pl-1 pr-1"
                                                style="background-color: #1F70D21A; font-size: 11px;"
                                            >
                                                <a
                                                    href="#"
                                                    @click.prevent="setTimeStamp(note.video_timestamp)"
                                                >
                                                    {{ formatTimeStamp(note.video_timestamp) }}
                                                </a>
                                            </span>
                                        </div>
                                        <div>
                                            <span 
                                                class="tracking-wide"
                                                style="color: #051222; opacity: 0.5; font-size: 11px;"
                                            >
                                                {{ formatNoteDateTime(note.created_at) }}
                                            </span>
                                        </div>
                                    </div>
                                    <div class="flex w-full lg:w-1/2">
                                        <div
                                            class="w-full text-right"
                                        >
                                            <span 
                                                class="text-sm tracking-wide w-full pr-2"
                                                style="color: #D24B46;"
                                                :disabled="true"
                                            >
                                                <a 
                                                    href="#"
                                                    @click.prevent="openDeleteNote(note)"
                                                    
                                                >
                                                    Delete
                                                </a>
                                            </span>
                                            <span 
                                                class="text-sm tracking-wide w-full text-blue-600 pr-1"
                                            >
                                                <a 
                                                    href="#"
                                                    @click.prevent="openEditNote(note)"
                                                >
                                                    Edit
                                                </a>
                                            </span>
                                        </div>
                                    </div>
                                </div>
                                <div class="flex w-full">
                                    <span class="text-sm pt-1">
                                        {{ note.body }}
                                    </span>
                                </div>
                                <hr 
                                    class="mt-2 mb-2"
                                    style="height:1px; border:none; background-color:#E1E4EA;" 
                                />
                            </div>
                            <!-- Each Note List End -->
                        </div>
                        <div class="flex w-full">
                            <div class="flex w-full text-left pb-1">
                                <span 
                                    class="tracking-wide text-blue-600 pl-1 pr-1"
                                    style="background-color: #1F70D21A; font-size: 11px;"
                                    v-if="noteContent.timestamp"
                                >
                                    <a
                                        href="#"
                                        @click.prevent="setTimeStamp(noteContent.timestamp)"
                                    >
                                        {{ formatTimeStamp(noteContent.timestamp) }}
                                    </a>
                                </span>
                            </div>
                            <div class="flex w-full text-right pb-1">
                                <span class="text-xs w-full tracking-wide text-blue-600">
                                    <a 
                                        href="#"
                                        @click.prevent="getTimeStamp()"
                                    >
                                        Add timestamp
                                    </a>
                                </span>
                            </div>
                        </div>
                        <div class="flex w-full">
                            <div class="flex w-full pt-1 pr-2 lg:w-3/4">
                                <textarea
                                    class="notes_input h-[40px] w-full items-center"
                                    placeholder="Enter notes here"
                                    style="border-width: 0 0 1px; border-color: #A6BBC7;"
                                    v-model="noteContent.body"
                                ></textarea>
                            </div>
                            <div class="flex w-full pt-1 lg:w-1/4">
                                <ButtonInnerBlue 
                                    add-class="h-[40px] w-full px-3 items-center"
                                    @click.prevent="addNote()"
                                    :show-spinner="showSpinner"
                                    :class="(showSpinner == true) ? 'button_loading' : ''"
                                >
                                    <span class="w-full text-center">Submit</span>
                                </ButtonInnerBlue>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div class="flex w-full justify-end">
                <ButtonOuterBlue @click="router.back()" add-class="w-[150px]">Back</ButtonOuterBlue>
            </div>
            
        </div>
    </div>

    <LessonReviewEditNoteModal
        :note="editNoteContent"
        :open="editNoteMode"
        wrapper-class="w-full md:w-3/4 lg:w-2/5"
        @close="toggleNoteModal"
        @saved="getNotes"
        @addTimeStamp="getTimeStamp"
    />

    <LessonReviewDeleteNoteModal
        :note="deleteNoteContent"
        :open="deleteNoteMode"
        wrapper-class="w-full md:w-3/4 lg:w-2/5"
        @close="toggleDeleteNoteModal"
        @saved="getNotes"
    />
</template>
<script setup>
    import { ref, computed, reactive, onMounted, nextTick } from 'vue'
    import { useRoute, useRouter } from 'vue-router'
    import { useStore } from 'vuex'
    import momentTimezone from 'moment-timezone'
    import ButtonInnerBlue from '@/components/common/ButtonInnerBlue.vue'
    import ButtonOuterBlue from '@/components/common/ButtonOuterBlue.vue'
    import LessonReviewEditNoteModal from '../../components/modals/LessonReviewEditNoteModal.vue'
    import LessonReviewDeleteNoteModal from '../../components/modals/LessonReviewDeleteNoteModal.vue'
    import VideoPlayer from '@/components/common/VideoPlayer.vue'

    const store = useStore()
    const route = useRoute()
    const router = useRouter()
    
    const user = computed(() => store.state.global.user)

    const videoDetails = ref(null)
    const videoTimeStamp = ref(0)
    const renderComponent = ref(true)
    const tabs = ref({
        lesson_information: {
            open: true,
            text: 'Lesson Information'
        },
        note: {
            open: false,
            text: 'Note'
        },
    })
    const previousSelectedTab = ref(null)

    const notes = ref([]);
    const noteContent = ref({
        body: null,
        timestamp: null,
        video_uuid: null,
    })

    const editNoteMode = ref(false);
    const editNoteContent = ref({
        body: null,
        timestamp: null,
        video_uuid: null,
        note_id: null    
    })

    const deleteNoteMode = ref(false);
    const deleteNoteContent = ref({
        note_id: null
    })

    const triggerAddTimeStamp = ref(false);

    const showSpinner = ref(false);

    const formatNoteDateTime = (noteCreatedAt) => {
        return momentTimezone(noteCreatedAt).tz(import.meta.env.VITE_MOMENT_STUDENT_TIME_ZONE).fromNow();
    }

    const formatTimeStamp = (seconds) => {
        return new Date(seconds * 1000).toISOString().slice(11, 19);
    }

    const clearNote = () => {
        noteContent.value.body = null;
        noteContent.value.timestamp = null;
    }

    const toggleNoteModal = () => {
        editNoteMode.value = false;
    }

    const toggleDeleteNoteModal = () => {
        deleteNoteMode.value = false;
    }

    async function getVideoDetails(){
        await store.dispatch('toggleLoader')
        await axios.get('/v2/videos/' + route.params.uuid).then((response) =>{
            videoDetails.value = {
                course: response.data.video.videoable.name,
                url: response.data.video.url,
                tags: response.data.video.tags.map((item) => item.name.en || item.name.ja),
                attended: response.data.video.students ? response.data.video.students.find((item) => item.id === user.value.id).pivot.attended : null,
                teacher: response.data.video.assigned_teacher ? response.data.video.assigned_teacher.name_en : null,
                date: response.data.video.date,
                comment: null
            }

            // set noteContent video_uuid
            noteContent.value.video_uuid = response.data.video.uuid;
        })
        await store.dispatch('toggleLoader')
    }

    async function forceRerenderComponent(){
        renderComponent.value = false
        await nextTick()
        renderComponent.value = true
    }

    function clickTab(tabKey){
        previousSelectedTab.value.open = false
        tabs.value[tabKey].open =! tabs.value[tabKey].open
        previousSelectedTab.value = tabs.value[tabKey]
    }

    const getNotes = async () => {
        await axios.get('/v2/notes?video_uuid=' + noteContent.value.video_uuid, noteContent.value).then((response) =>{
            notes.value = response.data;
        }).catch((error =>{
        }))
    }

    const addNote = async () => {
        showSpinner.value = true;
        await axios.post('/v2/notes', noteContent.value).then((response) =>{
            clearNote();
            getNotes();
            showSpinner.value = false;
        }).catch((error =>{
            showSpinner.value = false;
        }))
    }

    const openEditNote = (note) => {
        editNoteMode.value = true;
        editNoteContent.value.note_id = note.id;
        editNoteContent.value.body = note.body;
        editNoteContent.value.timestamp = note.video_timestamp;
        editNoteContent.value.video_uuid = noteContent.value.video_uuid;
    }

    const openDeleteNote = async (note) => {
        deleteNoteMode.value = true;
        deleteNoteContent.value.note_id = note.id
    }

    const getTimeStamp = () => {
        triggerAddTimeStamp.value = !triggerAddTimeStamp.value;
    }

    const retrieveTimeStamp = (timestamp) => {
        noteContent.value.timestamp = timestamp.seconds;
        editNoteContent.value.timestamp = timestamp.seconds;
    }

    const setTimeStamp = (seconds) => {
        videoTimeStamp.value = seconds;
    }

    onMounted(async () =>{
        await forceRerenderComponent()
        await getVideoDetails()
        await getNotes()
        previousSelectedTab.value = tabs.value.lesson_information
       
    })

    
</script>
<style scoped>
    .notes_input:focus {
        outline: 0px;
    }

    .button_loading {
        font-size: 7px;
    }
</style>