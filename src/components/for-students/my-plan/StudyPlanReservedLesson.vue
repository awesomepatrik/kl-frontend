<template>
    <div :class="wrapper">
        <h2 class="header-title mb-6">レッスン受講履歴・進捗</h2>

        <div class="flex flex-wrap w-full lg:w-auto justify-center lg:justify-end items-center gap-4 sm:justify-center md:justify-center lg:justify-center mb-3 lg:mb-0">
            
            <div class="flex items-center gap-1 control-label whitespace-nowrap">
                <div class="rounded-full bg-green-600 w-3 h-3"></div>
                <span>出席済み</span>
            </div>
            <div class="flex items-center gap-1 control-label whitespace-nowrap">
                <div class="rounded-full bg-yellow-500 w-3 h-3"></div>
                <span>フィードバック待ち/欠席</span>
            </div>
        </div>

        <div class="flex w-full justify-between items-center">
            <DatePicker
                v-model="refs.date"
                @onChange="dateChange"
                :range="true"
                :multi-calendars="true"
                wrapper-class="w-full lg:w-[270px]"
                input-class="h-[40px]"
                label="日付: 開始 - 終了"
            />
            <!-- <div class="flex items-center gap-2 pt-7">
                <svg width="21" height="15" viewBox="0 0 21 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M5.875 1.8125H20.5M5.875 7.5H20.5M5.875 13.1875H20.5" stroke="#030B15" stroke-linecap="round" stroke-linejoin="round"/>
                    <path d="M1.8125 2.625C2.26123 2.625 2.625 2.26123 2.625 1.8125C2.625 1.36377 2.26123 1 1.8125 1C1.36377 1 1 1.36377 1 1.8125C1 2.26123 1.36377 2.625 1.8125 2.625Z" stroke="#030B15" stroke-linecap="round" stroke-linejoin="round"/>
                    <path d="M1.8125 8.3125C2.26123 8.3125 2.625 7.94873 2.625 7.5C2.625 7.05127 2.26123 6.6875 1.8125 6.6875C1.36377 6.6875 1 7.05127 1 7.5C1 7.94873 1.36377 8.3125 1.8125 8.3125Z" stroke="#030B15" stroke-linecap="round" stroke-linejoin="round"/>
                    <path d="M1.8125 14C2.26123 14 2.625 13.6362 2.625 13.1875C2.625 12.7388 2.26123 12.375 1.8125 12.375C1.36377 12.375 1 12.7388 1 13.1875C1 13.6362 1.36377 14 1.8125 14Z" stroke="#030B15" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
            </div> -->
        </div>

        <div class="overflow-auto rounded-lg max-h-[400px]">
            <TableLayout :show-spinner="refs.showSpinner" :columns="columns" :sort="sort" @onSort="sortChange">
            
                <template #rows>
                    <tr class="shadow-sm" v-for="lesson in refs.reservationList" :key="lesson.id">
                        <td class="control-label h-[50px] border-t px-2 border-t-default-border border-b border-b-default-border rounded-l-[10px] lg:h-[48px] border-l-[6px] py-4 whitespace-nowrap" :class="getBorderCorlor(lesson)" >
                            <div class="md:w-64">
                                {{lesson.course}} 
                            </div>
                        </td>
                        <td class="control-label h-[50px] border-t px-2 border-b border-default-border whitespace-nowrap">
                            <div class="md:w-60">
                                {{lesson.date}} 
                            </div>
                        </td>
                        <td class="control-label-bold h-[50px] px-2 border-t border-b border-default-border whitespace-nowrap">
                            {{lesson.subject}}
                        </td>
                        <td class="control-label-bold h-[50px] px-2 border-t border-b border-default-border whitespace-nowrap">
                            <div class="flex items-center gap-2">
                                <div class="flex justify-center items-center w-7 h-7 bg-fuchsia-600 rounded-full text-white uppercase font-[400] text-[11px]">{{ lesson.teacher.substring(0,2) }}</div>
                                {{lesson.teacher}}
                            </div>
                        </td>
                        <td class="control-label h-[50px] border-t px-2 border-b border-r border-default-border rounded-r-[10px] whitespace-nowrap">
                            <div class="flex gap-2">
                                <ButtonOuterBlue 
                                    @click="notes(lesson)"
                                    add-class="h-[30px] w-[120px] font-normal"
                                >
                                    レッスンメモ
                                </ButtonOuterBlue>

                                <ButtonInnerBlue 
                                    add-class="h-[30px] w-[120px] font-normal hidden"
                                >
                                    復習
                                </ButtonInnerBlue>
                            </div>
                            
                        </td>
                    </tr>
                </template>
            </TableLayout>

            <div v-if="!refs.showSpinner && refs.reservationList.length == 0"  class="flex w-full items-center justify-center control-label-bold h-[200px]">
                - No Results -
            </div>
        </div>               
    </div>

    <LessonStudentNoteModal
        :lesson="refs.reservation"
        :open="refs.listeningNoteModal"
        wrapper-class="w-full md:w-3/4 lg:w-2/4"
        @close="toggleNoteModal"
        @saved="loadDataForNotes"
    />

</template>

<script setup>
    import TableLayout from '@/components/common/TableLayout.vue'
    import DatePicker from '@/components/common/DatePicker.vue'
    import ButtonInnerBlue from '@/components/common/ButtonInnerBlue.vue'
    import ButtonOuterBlue from '@/components/common/ButtonOuterBlue.vue'
    import LessonStudentNoteModal from '@/components/modals/LessonStudentNoteModal.vue'
    import { ref, computed, reactive, onMounted, watch } from 'vue'
    import { useStore } from 'vuex'
    import moment from 'moment-timezone'
    import { columnHeaders } from '@/helpers/table-columns'


    const props = defineProps({
		class: {
			type: String,
			default: null
		},
        user: {
			type: Object,
			default: null
		}
	})

    const store = useStore()

    const wrapper = computed(() => {
		return [
			'flex flex-col gap-4',
			props.class
		]
	})

    const columns = ref(columnHeaders().study_plan_online_lesson)
    const sort = ref({})
    const refs = ref({
        reservation:{},
        reservations: [],
        reservationList: [],
        date: [],
        pagination: {},
        form: {
            from: null,
            to: null,
            page:1,
            sort_by: null,
            sort_dir: null
        },
        cancelReservationPayload:{
            reservation_uuid: null,
            should_refund: null,
            cancelled_by_teacher: null
        },
        formSchedule: {
            start: null,
            end: null,
            subject_uuid: null,
            title: null
        },
        showSpinner: false,
        listeningNoteModal: false,
        changeModal: false,
        comments: ref({
            entries: [],
            filtered_by_reservation_id: []
        })
    })

    const computedProps = reactive({
        user: computed(() => {
            return props.user ? props.user : store.state.global.user
        }),
        notifications: computed(() => store.state.global.privateNotifications)
    })

    function sortChange(e){
        refs.value.form.sort_by = e.sort_by
        refs.value.form.sort_dir = e.sort_dir
        reservationList()
    }

    function dateChange(dates){
        var date = new Date(), y = date.getFullYear(), m = date.getMonth(); 
        if(dates){
            refs.value.form.from = moment(dates[0]).format('YYYY-MM-DD')
            refs.value.form.to = moment(dates[1]).format('YYYY-MM-DD')
        }else{
            refs.value.form.from = moment(new Date(y, m - 1, 1)).format('YYYY-MM-DD')        
            refs.value.form.to = moment(new Date(y, m + 1, 0)).format('YYYY-MM-DD')
        }

        reservationList()
    }

    function toggleNoteModal(){
        refs.value.listeningNoteModal =! refs.value.listeningNoteModal
    }

    function getBorderCorlor(item){
        if(item.status === 'cancelled')
            return 'border-pink-600'
        else if(item.status === 'attended' || item.attendance_status_id === 2 ||  item.attendance_status_id === 3 ||  item.attendance_status_id === 4)
            return 'border-green-600 '
        else if(item.status === 'no show' || item.attendance_status_id === 1)
            return 'border-yellow-500'
        else if(item.status === 'confirmed')
            return 'border-blue-600 '
    }

    function notes(lesson){
        refs.value.reservation = refs.value.reservations.find(x => x.id === lesson.id)
        refs.value.listeningNoteModal = true
    }

    async function reservationList(){ 
        refs.value.showSpinner = true
        refs.value.reservations = []
        refs.value.reservationList = []
        await axios.get('/v2/students/'+ computedProps.user.uuid + '/reservations', {params: refs.value.form}).then((response) =>{
            refs.value.reservationList = []                      
            refs.value.reservations = response.data.reservations

            refs.value.reservations.filter(x => x.attendance_status_id === 2 || (x.status === 'no show' || x.attendance_status_id === 1)).forEach((item, index) => {
               
                const time_from = moment(item.schedule.start).tz(import.meta.env.VITE_MOMENT_STUDENT_TIME_ZONE).format('HH:mm')
                const time_to = moment(item.schedule.end).tz(import.meta.env.VITE_MOMENT_STUDENT_TIME_ZONE).format('HH:mm')
                
                refs.value.reservationList.push({
                    id: item.id,
                    course: item.subject.course.name,
                    date: moment(item.schedule.start).tz(import.meta.env.VITE_MOMENT_STUDENT_TIME_ZONE).format('YYYY-MM-DD') + ' | ' + time_from + '~' + time_to + '(JST)',
                    subject: item.subject.name,
                    teacher: item.schedule.teacher.name_en,
                    attendance_status_id: item.attendance_status_id,
                    status: item.status

                })
            })
        }).catch((error =>{            
            refs.value.showSpinner = false
        }))
        refs.value.showSpinner = false
    }

    async function loadDataForNotes(lesson){
        if(refs.value.reservations.find(x => x.id === lesson.id).student_notes.length > 0)
            refs.value.reservations.find(x => x.id === lesson.id).student_notes.find(x => x.id === lesson.comment.id).body = lesson.comment.body 
        else{
            await reservationList()
            refs.value.reservation = refs.value.reservations.find(x => x.id === lesson.id)
        }
    }

    onMounted(async() => {
        var date = new Date(), y = date.getFullYear(), m = date.getMonth(); 
        refs.value.form.from = moment(new Date(y, m - 1, 1)).format('YYYY-MM-DD')        
        refs.value.form.to = moment(new Date(y, m + 1, 0)).format('YYYY-MM-DD')
        await reservationList()
    })
</script>