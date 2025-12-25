<template>
    <div class="flex flex-col w-full min-h-[650px]">

        <div class="flex flex-col lg:flex-row justify-between items-center mb-5 gap-3">
            <div class="flex w-full lg:flex-row gap-4">
                <div class="flex flex-col lg:flex-row lg:items-start gap-4">
                    <h2 class="header-title whitespace-nowrap">Schedule Management</h2>
                </div>
                
            </div>

            <div class="flex w-full justify-between lg:justify-end gap-3">
                <div class="items-center gap-1 flex">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M16 3.42853C16 2.82232 15.7592 2.24094 15.3305 1.81228C14.9019 1.38363 14.3205 1.14281 13.7143 1.14281H13.1429V0.58745C13.1429 0.279949 12.9064 0.0160193 12.5989 0.000662138C12.5217 -0.00306045 12.4445 0.0089422 12.372 0.0359429C12.2995 0.0629436 12.2332 0.10438 12.1772 0.157742C12.1212 0.211103 12.0766 0.275279 12.0462 0.346379C12.0157 0.41748 12 0.494026 12 0.571378V1.14281H4V0.58745C4 0.279949 3.76357 0.0160193 3.45607 0.000662138C3.37881 -0.00306045 3.30159 0.0089422 3.22911 0.0359429C3.15662 0.0629436 3.09037 0.10438 3.03437 0.157742C2.97837 0.211103 2.93379 0.275279 2.90333 0.346379C2.87286 0.41748 2.85715 0.494026 2.85714 0.571378V1.14281H2.28571C1.67951 1.14281 1.09812 1.38363 0.66947 1.81228C0.240816 2.24094 0 2.82232 0 3.42853V3.8571C0 3.89499 0.015051 3.93133 0.0418419 3.95812C0.0686328 3.98491 0.104969 3.99996 0.142857 3.99996H15.8571C15.895 3.99996 15.9314 3.98491 15.9582 3.95812C15.9849 3.93133 16 3.89499 16 3.8571V3.42853ZM0 13.7143C0 14.3205 0.240816 14.9019 0.66947 15.3305C1.09812 15.7592 1.67951 16 2.28571 16H13.7143C14.3205 16 14.9019 15.7592 15.3305 15.3305C15.7592 14.9019 16 14.3205 16 13.7143V5.24996C16 5.22155 15.9887 5.1943 15.9686 5.1742C15.9485 5.15411 15.9213 5.14282 15.8929 5.14282H0.107143C0.0787268 5.14282 0.0514747 5.15411 0.0313815 5.1742C0.0112883 5.1943 0 5.22155 0 5.24996V13.7143ZM12.2857 6.28568C12.4552 6.28568 12.621 6.33595 12.7619 6.43014C12.9029 6.52432 13.0127 6.65819 13.0776 6.81481C13.1425 6.97144 13.1595 7.14378 13.1264 7.31005C13.0933 7.47632 13.0117 7.62905 12.8918 7.74892C12.7719 7.8688 12.6192 7.95043 12.4529 7.9835C12.2867 8.01658 12.1143 7.9996 11.9577 7.93473C11.8011 7.86985 11.6672 7.75999 11.573 7.61903C11.4788 7.47808 11.4286 7.31236 11.4286 7.14283C11.4286 6.9155 11.5189 6.69748 11.6796 6.53673C11.8404 6.37599 12.0584 6.28568 12.2857 6.28568ZM12.2857 9.14283C12.4552 9.14283 12.621 9.19311 12.7619 9.28729C12.9029 9.38147 13.0127 9.51534 13.0776 9.67197C13.1425 9.82859 13.1595 10.0009 13.1264 10.1672C13.0933 10.3335 13.0117 10.4862 12.8918 10.6061C12.7719 10.7259 12.6192 10.8076 12.4529 10.8407C12.2867 10.8737 12.1143 10.8568 11.9577 10.7919C11.8011 10.727 11.6672 10.6171 11.573 10.4762C11.4788 10.3352 11.4286 10.1695 11.4286 9.99998C11.4286 9.77265 11.5189 9.55463 11.6796 9.39389C11.8404 9.23314 12.0584 9.14283 12.2857 9.14283ZM9.42857 6.28568C9.5981 6.28568 9.76382 6.33595 9.90477 6.43014C10.0457 6.52432 10.1556 6.65819 10.2205 6.81481C10.2853 6.97144 10.3023 7.14378 10.2692 7.31005C10.2362 7.47632 10.1545 7.62905 10.0347 7.74892C9.91479 7.8688 9.76206 7.95043 9.59579 7.9835C9.42952 8.01658 9.25718 7.9996 9.10056 7.93473C8.94394 7.86985 8.81007 7.75999 8.71588 7.61903C8.6217 7.47808 8.57143 7.31236 8.57143 7.14283C8.57143 6.9155 8.66174 6.69748 8.82248 6.53673C8.98323 6.37599 9.20124 6.28568 9.42857 6.28568ZM9.42857 9.14283C9.5981 9.14283 9.76382 9.19311 9.90477 9.28729C10.0457 9.38147 10.1556 9.51534 10.2205 9.67197C10.2853 9.82859 10.3023 10.0009 10.2692 10.1672C10.2362 10.3335 10.1545 10.4862 10.0347 10.6061C9.91479 10.7259 9.76206 10.8076 9.59579 10.8407C9.42952 10.8737 9.25718 10.8568 9.10056 10.7919C8.94394 10.727 8.81007 10.6171 8.71588 10.4762C8.6217 10.3352 8.57143 10.1695 8.57143 9.99998C8.57143 9.77265 8.66174 9.55463 8.82248 9.39389C8.98323 9.23314 9.20124 9.14283 9.42857 9.14283ZM9.42857 12C9.5981 12 9.76382 12.0503 9.90477 12.1444C10.0457 12.2386 10.1556 12.3725 10.2205 12.5291C10.2853 12.6857 10.3023 12.8581 10.2692 13.0244C10.2362 13.1906 10.1545 13.3434 10.0347 13.4632C9.91479 13.5831 9.76206 13.6647 9.59579 13.6978C9.42952 13.7309 9.25718 13.7139 9.10056 13.649C8.94394 13.5842 8.81007 13.4743 8.71588 13.3333C8.6217 13.1924 8.57143 13.0267 8.57143 12.8571C8.57143 12.6298 8.66174 12.4118 8.82248 12.251C8.98323 12.0903 9.20124 12 9.42857 12ZM6.57143 9.14283C6.74096 9.14283 6.90668 9.19311 7.04763 9.28729C7.18859 9.38147 7.29845 9.51534 7.36333 9.67197C7.4282 9.82859 7.44518 10.0009 7.4121 10.1672C7.37903 10.3335 7.29739 10.4862 7.17752 10.6061C7.05765 10.7259 6.90492 10.8076 6.73865 10.8407C6.57238 10.8737 6.40004 10.8568 6.24341 10.7919C6.08679 10.727 5.95292 10.6171 5.85874 10.4762C5.76456 10.3352 5.71429 10.1695 5.71429 9.99998C5.71429 9.77265 5.80459 9.55463 5.96534 9.39389C6.12608 9.23314 6.3441 9.14283 6.57143 9.14283ZM6.57143 12C6.74096 12 6.90668 12.0503 7.04763 12.1444C7.18859 12.2386 7.29845 12.3725 7.36333 12.5291C7.4282 12.6857 7.44518 12.8581 7.4121 13.0244C7.37903 13.1906 7.29739 13.3434 7.17752 13.4632C7.05765 13.5831 6.90492 13.6647 6.73865 13.6978C6.57238 13.7309 6.40004 13.7139 6.24341 13.649C6.08679 13.5842 5.95292 13.4743 5.85874 13.3333C5.76456 13.1924 5.71429 13.0267 5.71429 12.8571C5.71429 12.6298 5.80459 12.4118 5.96534 12.251C6.12608 12.0903 6.3441 12 6.57143 12ZM3.71429 9.14283C3.88381 9.14283 4.04953 9.19311 4.19049 9.28729C4.33145 9.38147 4.44131 9.51534 4.50618 9.67197C4.57106 9.82859 4.58803 10.0009 4.55496 10.1672C4.52189 10.3335 4.44025 10.4862 4.32038 10.6061C4.2005 10.7259 4.04778 10.8076 3.88151 10.8407C3.71524 10.8737 3.54289 10.8568 3.38627 10.7919C3.22965 10.727 3.09578 10.6171 3.0016 10.4762C2.90741 10.3352 2.85714 10.1695 2.85714 9.99998C2.85714 9.77265 2.94745 9.55463 3.10819 9.39389C3.26894 9.23314 3.48696 9.14283 3.71429 9.14283ZM3.71429 12C3.88381 12 4.04953 12.0503 4.19049 12.1444C4.33145 12.2386 4.44131 12.3725 4.50618 12.5291C4.57106 12.6857 4.58803 12.8581 4.55496 13.0244C4.52189 13.1906 4.44025 13.3434 4.32038 13.4632C4.2005 13.5831 4.04778 13.6647 3.88151 13.6978C3.71524 13.7309 3.54289 13.7139 3.38627 13.649C3.22965 13.5842 3.09578 13.4743 3.0016 13.3333C2.90741 13.1924 2.85714 13.0267 2.85714 12.8571C2.85714 12.6298 2.94745 12.4118 3.10819 12.251C3.26894 12.0903 3.48696 12 3.71429 12Z" fill="#051222"/>
                    </svg>
                    <select v-model="selectedView" @change="changeView" class="bg-gray-100 cursor-pointer">
                        <option class="control-label" v-for="(option, index) in displayView" :key="index" :value="option.value">{{ option.text }}</option>
                    </select>
                </div>
               
                <div class="flex items-center bg-control-blue justify-center rounded-lg border border-default-border  w-[95px] h-[40px] control-label gap-1 cursor-default">
                    <AdminTeacherScheduleFilter 
                        v-model="filters" 
                        @onChange="filterChange" 
                        :selected-view="selectedView"
                    />
                </div>
            </div>
        </div>

        <div class="content-container min-h-[calc(100vh-172px)]">
            <div v-if="selectedView == 1" class="items-center gap-1 pr-3 flex">
                <select v-model="selectedPerPageValue" @change="changePerPageValue" class="cursor-pointer">
                    <option v-for="(option, index) in perPageValue" :key="index" :value="option.value" class="control-label">{{ option.text }}</option>
                </select>
            </div>
            <div class="flex w-full justify-end">
                <ButtonInnerBlue :handle-click="createSchedule" add-class="flex py-1 lg:py-2 px-2 lg:px-3 h-auto items-center" :class="selectedView === 2 ? 'hidden' : ''">
                    <span class="w-full text-center hidden lg:flex text-[12px]">Create Schedule</span>
                    <span class="w-full text-center flex lg:hidden text-[12px]">+</span>
                </ButtonInnerBlue>
            </div>
            <template v-if="!selectedView || selectedView === 1" >
                <TableLayout :show-spinner="showListSpinner" :columns="columns" :sort="sort" @onSort="sortChange">

                    <template #rows v-if="!showListSpinner && schedulesArray.length > 0" >
                        <tr class="shadow-sm" v-for="item in schedulesArray" :key="item.id">
                            <td class="control-label h-[50px] p-2 border-t border-l border-b border-default-border">
                                {{item.code}} 
                            </td>
                            <td class="control-label h-[50px] p-2 border-t border-b border-default-border">
                                {{item.id}} 
                            </td>
                            <td class="control-label h-[50px] p-2 border-t  border-b border-default-border">
                                {{item.teacher_name}}
                            </td>
                            <td class="control-label h-[50px] p-2 border-t  border-b border-default-border">
                                {{item.teacher_email}}
                            </td>
                            <td class="control-label h-[50px] p-2 border-t  border-b border-default-border">
                                {{item.student}}
                            </td>
                            <td class="control-label h-[50px] p-2 border-t  border-b border-default-border">
                                {{item.reservation?.reservee?.account_type?.name}}
                            </td>
                            <td class="control-label h-[50px] p-2 border-t  border-b border-default-border">
                                {{item.course_category}}
                            </td>
                            <td class="control-label h-[50px] p-2 border-t  border-b border-default-border">
                                {{item.course}}
                            </td>
                            <td class="control-label h-[50px] p-2 border-t  border-b border-default-border">
                                {{item.subject}}
                            </td>
                            <td class="control-label h-[50px] p-2 border-t  border-b border-default-border">
                                <div class="flex flex-col w-40">
                                    {{moment(item.start).format('YYYY-MM-DD')}}
                                    <div class="flex w-full">
                                        {{item.start_time_ph}} / {{item.start_time_jp}}
                                    </div>
                                </div>
                                
                            </td>
                            <td class="control-label h-[50px] p-2 border-t  border-b border-default-border">
                                {{ item.created_at ? momentTimezone(item.created_at).tz('Asia/Manila').format('YYYY-MM-DD HH:mm') : null }}
                            </td>
                            <td class="control-label h-[50px] p-2  border-t border-b border-default-border">
                                <button v-if="!item.available" class="h-[30px] w-auto lg:w-[120px] bg-control-blue text-blue-600 rounded-lg font-[600] text-[13px] px-2 lg:px-0">Reserved</button>
                                <button v-else-if="item.available" class="h-[30px] w-auto lg:w-[120px] bg-gray-200 text-black rounded-lg control-label px-2 lg:px-0 ">Not Reserved</button>
                            </td>
                            <td class="control-label h-[50px] p-2  border-t border-r border-b border-default-border">
                                <div class="flex w-full items-center justify-center gap-3 z-0">
                                    <ButtonOuterBlue @click="editSchedule(item)" add-class="h-[30px] px-3"> Edit </ButtonOuterBlue>
                                    <ButtonOuterRed @click="selectDelete(item)" add-class="h-[30px] px-3" :disabled="!item.available"> Delete </ButtonOuterRed>
                                </div>
                            </td>
                        </tr>
                    </template>
                </TableLayout>

                <div v-if="!showListSpinner && schedulesArray.length == 0"  class="flex w-full items-center justify-center control-label-bold">
                    - No Results -
                </div>
                
                <Pagination :pagination="scheduleLinks" @paginate="paginate"/>
            </template>
            
            <EventCalendar 
                :class="selectedView === 2 ? '' : 'hidden'"
                @getDateRange="getDailySchedules"
                @onClickEmptyCell="onClickCreateEvent"
                @onClick="onClickEvent"
                :initial-date="filters.start_date"
                :show-spinner="spinnerSchedule"
                :resources="resources"
                :events="events"
                :view="calendarViewValue"
                display-timezone="PST"                
            />    
        </div>
    </div>

    <ModalContainer :is-open="createScheduleModal" :close-click="closeScheduleModal" wrapper-class="w-full md:w-3/6 lg:w-2/6">
        <div class="flex flex-col w-full items-center">
            <h2 class="header-title text-center mb-5">{{ editSchedulePayload.id ? 'Edit Schedule' : 'Create Schedule'}}</h2>

            <div class="flex flex-col w-full px-4 lg:px-10 lg:pb-10">
                <DropDown label="Teacher"
                    v-model="payload.user_id"
                    wrapper-class="mb-3" 
                    input-class=" h-[40px] lg:h-[50px]"
                    :options="teacherLists" 
                    :disabled="ddlTeacherDisabled"
                    :error-message="payload.errors.user_id ? payload.errors.user_id[0] : null"
                />

                <div class="flex flex-col lg:flex-row gap-3 mb-8 relative">
                    <DatePicker 
                        label="Date (PH)"  
                        v-model="scheduleDate"
                        wrapper-class="w-full"
                        input-class=" h-[40px] lg:h-[50px]" 
                        :centered="true"
                        @onChange="changeDate"
                        :disabled="editScheduleDisabled"                          
                        :disabled-dates="disableDates"
                    />
                    <DatePicker 
                        v-if="selectedSchedule || createNewSchedule"
                        label="Time (PH)"  
                        wrapper-class="w-full"
                        input-class=" h-[40px] lg:h-[50px]"
                        v-model="scheduleTime" 
                        :centered="true" 
                        :is-time-picker="true" 
                        :range="true"
                        @onChange="changeTime"
                        :disabled="editScheduleDisabled"
                    />
                    <TeacherTimeDropdown
                        v-else
                        wrapper-class="w-full"
                        label="Time"
                        v-model="createSchedulePayload.times"
                    />
                </div>

                <div class="flex flex-col-reverse lg:flex-col gap-3 mb-5 lg:flex-row w-full">
                    <ButtonOuterBlue add-class="w-full h-[40px] lg:h-[50px]" :handle-click="closeScheduleModal">Cancel</ButtonOuterBlue>
                    <ButtonInnerBlue :show-spinner="showButtonSpinner" add-class="w-full h-[40px] lg:h-[50px]" :handle-click="saveSchedule">{{ editSchedulePayload.id ? 'Update' : 'Create' }}</ButtonInnerBlue>
                </div>

                <div v-if="editSchedulePayload.id && hasReservation()" class="flex flex-col gap-3 lg:flex-row w-full">
                    <ButtonInnerRed :handle-click="()=>{ cancelReservationModal = true }" add-class="w-full px-0 items-center h-[40px] lg:h-[50px]">
                        <span class="w-full text-center">Cancel Reservation</span>
                    </ButtonInnerRed>                    
                </div>
            </div>
        </div>
    </ModalContainer>

    <ModalContainer :is-open="conflictModal" :close-click="closeConflictModal" wrapper-class="w-full md:w-3/6 lg:w-2/6">
        <div class="flex flex-col w-full justify-center items-center">
            <Warning/>
            <h2 class="header-title my-3">Schedule Conflict</h2>

            <div class="flex flex-col w-full  divide-y divide-gray-300 divide-bg-gray-300 border-b border-gray-300 mb-7">
                <div class="flex justify-between items-center py-3 px-8">
                    <span class="label">Date (PH)</span>
                    <span class="label-bold">{{editSchedulePayload.selectedDate}}</span>
                </div>
                <div class="flex justify-between items-center py-3 px-8">
                    <span class="label">Time (PH)</span>
                    <span class="label-bold">{{editSchedulePayload.selectedTime}}</span>
                </div>
            </div>

            <div class="flex flex-col lg:flex-row px-8 w-full gap-3 mb-5">
                <ButtonOuterBlue add-class="w-full" :handle-click="closeConflictCreatScheduleModal">Cancel</ButtonOuterBlue>
                <ButtonInnerBlue add-class="w-full" :handle-click="closeConflictModal">Update Schedule</ButtonInnerBlue>
            </div>
        </div>
    </ModalContainer>

    <ModalContainer :is-open="deleteModal" :close-click="toggleDeleteModal" wrapper-class="w-full lg:w-2/6">
        <div class="flex flex-col w-full items-center justify-center">
            <Warning/>

            <span class="font-[600] text-[20px] leading-[27px] mb-5">
                Are you sure you want to delete it?
            </span>

            <div class="flex lg:flex-row flex-col w-full p-6 lg:space-x-3 gap-2">
                <ButtonOuterBlue @click="toggleDeleteModal" add-class="w-full">Cancel</ButtonOuterBlue>
                <ButtonInnerBlue @click="deleteSchedule" add-class="w-full" :show-spinner="showDeleteSpinner">Yes, Delete it</ButtonInnerBlue>
            </div>
        </div>
    </ModalContainer>

    <ModalContainer :is-open="cancelReservationModal" :close-click="closeCancelReservationModal" wrapper-class="w-full md:w-3/6 lg:w-2/6">
        <div class="flex flex-col w-full items-center">
            <h2 class="header-title text-center mb-5">Cancel Reservation</h2>

            <div class="flex flex-col w-full px-10 pb-10 item-center">
                <InputField label="Name" id="contactBy" type="text" wrapper-class="w-full mb-7" v-model="cancelReservationName"/>
                <ButtonInnerBlue type="button" add-class="w-full h-[50px]" :show-spinner="showCancelSpinner" :handle-click="cancelReservation"> Submit </ButtonInnerBlue>
            </div>
        </div>
    </ModalContainer>
</template>

<script setup>
    import ButtonInnerBlue from '@/components/common/ButtonInnerBlue.vue'
    import ButtonOuterBlue from '@/components/common/ButtonOuterBlue.vue'
    import ButtonOuterRed from '@/components/common/ButtonOuterRed.vue'
    import ButtonInnerRed from '@/components/common/ButtonInnerRed.vue'
    import InputField from '@/components/common/InputField.vue'
    import DropDown from '@/components/common/DropDown.vue'
    import DatePicker from '@/components/common/DatePicker.vue'
    import ModalContainer from '@/components/common/ModalContainer.vue'
    import Warning from '@/components/common/svg/Warning.vue'
    import TableLayout from '@/components/common/TableLayout.vue'
    import Pagination from '@/components/common/Pagination.vue'
    import AdminTeacherScheduleFilter from '@/components/common/filters/AdminTeacherScheduleFilter.vue'
    import TeacherTimeDropdown from '@/components/common/TeacherTimeDropdown.vue'
    import EventCalendar from '@/components/common/EventCalendar.vue'
    import {ref, onMounted, watch} from 'vue'
    import moment from 'moment'
    import momentTimezone from 'moment-timezone'
    import {useStore} from 'vuex'
    import { teacherIdBySubjectsOptions, teacherIdOptions, holidays } from '../../helpers/dropdown'
    import { setToDefaultUnNestedObject } from '../../helpers/formats'
    import { columnHeaders } from '../../helpers/table-columns'
    import { useRoute, useRouter } from 'vue-router'


    const store = useStore()
    const router = useRouter()
    const route = useRoute()

    const createScheduleModal = ref(false)
    const conflictModal = ref(false)
    const schedulesArray = ref([])
    const teacherLists = ref([])
    const teacherListAll = ref([])
    const scheduleDate = ref(null)
    const scheduleTime = ref([
        {hours: moment().format('HH'), minutes: moment().format('mm')},
        {hours: moment().format('HH'), minutes: moment().format('mm')}
    ])
    const scheduleLinks = ref([])
    const editSchedulePayload = ref({
        id: null,
        user_id: null,
        start: null,
        end: null,
        errors:{}
    })
    const createSchedulePayload = ref({
        multiple: 1,
        times: [],
        date: null,
        user_id: null
    })
    const payload = ref({
        user_id: null,
        errors: {}
    })
    const filters = ref({
        paginate: 1,
        page: null,
        start_date: null,
        end_date: null,
        sort_by: null,
        sort_dir: null,
        view: 1,
        calendar_view: 4,
        teacher_uuid: null,
        student_uuid: null,
        available: 1,
        category_id: null,
        course_uuid: null,
        subject_uuid: null,
        per_page: 50
    })
    const sort = ref(null)
    const columns = ref(columnHeaders().admin_teacher_schedules)
    const ddlTeacherDisabled = ref(false)
    const editScheduleDisabled = ref(false)
    const showListSpinner = ref(false)
    const showButtonSpinner = ref(false)
    const selectedSchedule = ref(null)
    const deleteModal = ref(false)
    const selectDeleteId = ref(null)
    const showDeleteSpinner = ref(false)
    const displayView = ref([
        { value: 1, text: 'List View'},
        { value: 2, text: 'Calendar View'}
    ])
    const selectedView = ref(null)
    const perPageValue = ref([
        { value: 50, text: '50'},
        { value: 100, text: '100'},
        { value: 500, text: '500'}
    ])
    const selectedPerPageValue = ref(50)
    const spinnerSchedule = ref(false)
    const resources = ref([])
    const events = ref([])
    const selectedLesson = ref(null)
    const createNewSchedule = ref(false)
    const cancelReservationModal = ref(false)
    const showCancelSpinner = ref(false)
    const cancelReservationName = ref(null)
    const disableDates = ref([])
    const calendarViewValue = ref(4)

    function closeCancelReservationModal(){
        cancelReservationModal.value = false;
        cancelReservationName.value = null;
    }

    function hasReservation() {
        if (selectedSchedule.value) {
            let schedule = schedulesArray.value.find((sched) => 
                { return sched.id == editSchedulePayload?.value.id; });
            return schedule.reservation ? true : false;
        }

        return false;
    }

    async function cancelReservation() {
        try {
            if (selectedSchedule.value) {
                let schedule_id = editSchedulePayload.value.id;
                let schedule = schedulesArray.value.find((sched) => { return sched.id == schedule_id; });

                const payload = {
                    reservation_uuid: schedule.reservation.uuid,
                    should_refund: true,
                    cancelled_by_admin: true,
                    cancelled_by: cancelReservationName.value
                }

                showCancelSpinner.value = true
                await axios.post('/v2/reservations/cancel', payload).then(async(response) =>{

                    store.dispatch('showToaster', {
                        open: true,
                        type: 'success',
                        message: 'Reservation cancelled successfully'
                    })

                    cancelReservationName.value = null;
                    showCancelSpinner.value = false;
                    closeCancelReservationModal()
                    closeScheduleModal()
                    await getSchedules()
                }).catch((error) =>{
                    showCancelSpinner.value = false
                })
            }
        } catch(e) {
            console.log(e)
        }
    }

    function onClickCreateEvent(e) {
        payload.value.user_id = e.user_id
        scheduleDate.value = e.date
        createSchedulePayload.value.user_id = e.user_id
        createSchedulePayload.value.date = e.date
        createSchedulePayload.value.multiple = 1
        createSchedulePayload.value.times = e.times
        teacherLists.value = teacherListAll.value
        scheduleTime.value = [
            {hours: e.start ? moment(e.start).format('HH') : 0, minutes: e.start ? moment(e.start).format('mm') : 0},
            {hours: e.end ? moment(e.end).format('HH') : 0, minutes: e.end ? moment(e.end).format('mm') : 0 }
        ]   
        ddlTeacherDisabled.value = e.user_id ? true : false
        editScheduleDisabled.value = e.start ? true : false     
        createNewSchedule.value = true
        createScheduleModal.value = true
    }    

    function onClickEvent(e) {
        let sked = schedulesArray.value.find(x => x.id === parseInt(e.id))

        if(sked.available){
            selectedLesson.value = e
            selectDeleteId.value = selectedLesson.value.id
            deleteModal.value =! deleteModal.value
        }else
            editSchedule(sked)
    }

    
    function showConflictModal(){
        createScheduleModal.value = false
        conflictModal.value = true
    }

    function closeConflictModal(){
        conflictModal.value = false
        createScheduleModal.value = true
    }

    function closeConflictCreatScheduleModal(){
        conflictModal.value = false;
    }

    function bindValuesDateTime(){
        editSchedulePayload.value.start = null
        editSchedulePayload.value.end = null
        
        if(scheduleTime.value){
            editSchedulePayload.value.start = scheduleDate.value + ' ' + scheduleTime.value[0].hours + ':' + scheduleTime.value[0].minutes
            editSchedulePayload.value.end = scheduleDate.value + ' ' + scheduleTime.value[1].hours + ':' + scheduleTime.value[1].minutes
        }
       
        editSchedulePayload.value.start = moment(editSchedulePayload.value.start).format('YYYY-MM-DD HH:mm')
        editSchedulePayload.value.end = moment(editSchedulePayload.value.end).format('YYYY-MM-DD HH:mm')
    }

    function changeDate(){
        bindValuesDateTime()
    }

    function changeTime(){
        bindValuesDateTime()
    }

    function resetFilters(){
        return {
            page: null,
            sort_by: null,
            sort_dir: null,
            teacher_uuid: null,
            student_uuid: null,
            available: null,
            category_id: null,
            course_uuid: null,
            per_page: 50
        }
    }

    function getQueryParams(){
        let queryParams = {}

        filters.value.view = selectedView.value
        Object.keys(filters.value).forEach(key => {
            if(filters.value[key])
            queryParams[key] = filters.value[key]
        })

        return queryParams
    }

    function filterChange(e){
        if(route.query.sort_by) e.sort_by = route.query.sort_by
        if(route.query.sort_dir) e.sort_dir = route.query.sort_dir

        e.view = selectedView.value
        e.calendar_view = calendarViewValue.value
        e.per_page = selectedPerPageValue.value
        
        router.push({
            name: 'admin_teacher_schedule',
            query: e
        })
    }

    function sortChange(e){
        let queryParams = getQueryParams()
        queryParams.sort_by = e.sort_by
        queryParams.sort_dir = e.sort_dir

        router.push({
            name: 'admin_teacher_schedule',
            query: queryParams
        })
    }

    function changePerPageValue(e) {
        let queryParams = getQueryParams()
        queryParams.per_page = selectedPerPageValue.value

        router.push({
            name: 'admin_teacher_schedule',
            query: queryParams
        })
    }

    function changeView(e){
        let filter = resetFilters()

        if(selectedView.value === 2){
            filter.view = 2
            filter.calendar_view = 4
            filter.start_date = moment(new Date()).format('YYYY-MM-DD')
            filter.end_date = moment(new Date()).format('YYYY-MM-DD')
        }else{
            filter.view = 1
            filter.start_date = null
            filter.end_date = null
            filter.paginate = 1
            filter.per_page = 50
            selectedPerPageValue.value = 50
        }

        // pass the updated filters one time
        filters.value = filter

        router.push({
            name: 'admin_teacher_schedule',
            query: getQueryParams()
        })
    }

    function getDailySchedules(e) {
        filters.value.start_date = e.start
        filters.value.end_date = e.end
        filters.value.calendar_view = parseInt(e.calendar_view)
        calendarViewValue.value = parseInt(e.calendar_view)

        router.push({
            name: 'admin_teacher_schedule',
            query: {
                view: 2,
                calendar_view: parseInt(filters.value.calendar_view),
                start_date: filters.value.start_date,
                end_date: filters.value.end_date,
                teacher_uuid: filters.value.teacher_uuid,
                student_uuid: filters.value.student_uuid,                
                available: filters.value.available,
                category_id: filters.value.category_id,
                course_uuid: filters.value.course_uuid                                
            }
        })
    }    

    async function paginate(e){
        let queryParams = getQueryParams()
        queryParams.page = e.current_page

        router.push({
            name: 'admin_teacher_schedule',
            query: queryParams
        })
    }

    function createSchedule(){
        teacherLists.value = teacherListAll.value
        createScheduleModal.value = true
        ddlTeacherDisabled.value = false
        editScheduleDisabled.value = false
        payload.value.user_id = null
        scheduleDate.value = null
        selectedSchedule.value = null
        createSchedulePayload.value.times = []
        createNewSchedule.value = false
    }

    async function editSchedule(item){
        await store.dispatch('toggleLoader')

        if(!item.available){
            const queryParams = {
                subject_uuids: [item.subject_uuid]
            }

            ddlTeacherDisabled.value = false
            editScheduleDisabled.value = true
            teacherLists.value = await teacherIdBySubjectsOptions(queryParams)

        }else{
            ddlTeacherDisabled.value = true
            editScheduleDisabled.value = false
            teacherLists.value = teacherListAll.value
        }

        payload.value.user_id = item.teacher.id
        editSchedulePayload.value.id = item.id
        editSchedulePayload.value.start = momentTimezone(item.start).tz('Asia/Manila').format('YYYY-MM-DD HH:mm')
        editSchedulePayload.value.end = momentTimezone(item.end).tz('Asia/Manila').format('YYYY-MM-DD HH:mm')
        scheduleDate.value = momentTimezone(item.start).tz('Asia/Manila').format('YYYY-MM-DD')
        scheduleTime.value = [
            {hours: momentTimezone(item.start).tz('Asia/Manila').format('HH'), minutes: moment(item.start).format('mm')},
            {hours: momentTimezone(item.end).tz('Asia/Manila').format('HH'), minutes: moment(item.end).format('mm')}
        ]
        selectedSchedule.value = item
        editSchedulePayload.value.errors = {}
        createScheduleModal.value = true

        await store.dispatch('toggleLoader')
    }

    function closeScheduleModal(){
        initRefValues()
        createScheduleModal.value = false
    }

    function toggleDeleteModal(){
        deleteModal.value =! deleteModal.value
    }   

    function selectDelete(item){
        selectDeleteId.value = item.id
        deleteModal.value = true
    }

    async function saveSchedule(){
        let axiosConfig = {}
        let message = null
        
        if(selectedSchedule.value) {
            editSchedulePayload.value.user_id = payload.value.user_id
            if(!selectedSchedule.value.available){
                axiosConfig = {
                    url: '/v2/reservations/'+ selectedSchedule.value.reservation.uuid + '/re-assign-teacher',
                    method: 'patch',
                    data: editSchedulePayload.value
                }
                message = 'Schedule successfuly re-assigned'
            }else{
                axiosConfig = {
                    url: '/v2/schedules/'+ editSchedulePayload.value.id ,
                    method: 'put',
                    data: editSchedulePayload.value
                }
                message = 'Schedule updated successfully'
            }

        }else{
            createSchedulePayload.value.user_id = payload.value.user_id
            createSchedulePayload.value.date = scheduleDate.value

            if (selectedView.value != 1) {
                createSchedulePayload.value.times = [scheduleTime.value[0].hours + ':' + scheduleTime.value[0].minutes + ' - '  + scheduleTime.value[1].hours + ':' + scheduleTime.value[1].minutes ]
            }

            axiosConfig = {
                url: '/v2/schedules',
                method: 'post',
                data: createSchedulePayload.value
            }
            message = 'New schedule created'
        }
       
        showButtonSpinner.value = true
        await axios(axiosConfig).then(async (response) =>{
            await store.dispatch('showToaster',{
                open:true,
                type: 'success',
                message: message
            })

            initRefValues()
            closeConflictCreatScheduleModal();
            createNewSchedule.value = false
            createScheduleModal.value= false
            showButtonSpinner.value = false
            await getSchedules()

        }).catch((error) =>{
            payload.value.errors = error.response.data.errors
            showButtonSpinner.value = false
        })  
    }

    function initRefValues() {
        editSchedulePayload.value.id = null
        editSchedulePayload.value.user_id = null
        editSchedulePayload.value.start = null
        editSchedulePayload.value.end = null
        editSchedulePayload.value.errors = {}
        selectedSchedule.value = null
    }

    async function deleteSchedule(){
        showDeleteSpinner.value = true
        await axios.delete('/v2/schedules/'+ selectDeleteId.value).then(async (response) =>{
            
            await store.dispatch('showToaster',{
                open:true,
                type:'success',
                message: 'Schedule deleted successfully'
            })
            showDeleteSpinner.value = false
            deleteModal.value = false

            await getSchedules()
        }).catch(async (error) =>{
            showDeleteSpinner.value = false
        })  
    }

    async function getSchedules(next = null){
        if(selectedView.value === 2) {
            events.value = [] 
            resources.value = []
            filters.value.paginate = 1
            filters.value.per_page = 5000
            spinnerSchedule.value = true
        }else{
            scheduleLinks.value = {}
            showListSpinner.value = true
            filters.value.sort_by = filters.value.sort_by ?? 'start';
            filters.value.sort_dir = filters.value.sort_dir ?? 'ASC';
        }

        await axios.get(next ? next : '/v2/schedules', {params: filters.value} ).then(async({data:{schedules}})=>{

            // added checking just incase the returned schedules has no data
            if(schedules.data) {

                schedulesArray.value = [...schedules.data].map(each => {
                    each.teacher_name = each.teacher_name
                    each.teacher_email = each.teacher_email
                    each.student = each.student_name
                    each.course_category = each.category_name
                    each.course = each.course_name
                    each.subject = each.subject_name
                    each.start_time_ph = momentTimezone(each.start).tz('Asia/Manila').format('HH:mm') + ' (PH)'
                    each.start_time_jp = momentTimezone(each.start).tz('Asia/Tokyo').format('HH:mm')  + ' (JP)'

                    return each
                })

                if(selectedView.value === 1 ){
                    scheduleLinks.value = schedules 
                }else{
                    let resource = []
                    let event = []
                    
                    schedules.data.forEach((item) => {                
                        let fondId = resource.find(x => x.id === parseInt(item.teacher_id))
                        if(!fondId){
                            let name = item.teacher_name.split(' ')
                            resource.push({
                                id: item.teacher_id,
                                title: name[0].toUpperCase() == "TEACHER" ? name[1] : name[0],
                                name: item.teacher_name,
                                avatar: item.teacher ? item.teacher.avatar : null
                            })                    
                        }              

                        event.push({
                            id: item.id,
                            resourceId: item.teacher_id,
                            title: item.subject_name ? item.subject_name : "",
                            start: item.start,                    
                            end: item.end,
                            color: item.available ? "#ebf3dc" : "#ddebf9",                    
                            available: item.available,
                            teacher_id: item.teacher_id,
                            teacher_uuid: item.teacher_uuid,
                            student_id: item.available === 0 ? item.reservation.reservee?.id : null,
                            student_uuid: item.available === 0 ? item.reservation.reservee?.uuid : null,
                            student_avatar: item.available === 0 ? item.reservation.reservee?.avatar : null,
                            student_name: item.student_name ? item.student_name : null,
                            teacher_avatar: item.teacher.avatar,
                            teacher_name: item.teacher.name_en
                        })
                    })            

                    if(resource) resources.value =  resource
                    if(event) events.value = event
                }
            }
        })

        spinnerSchedule.value = false
        showListSpinner.value = false
    }

    onMounted(async () => {
        if(route.query.view)
            selectedView.value = parseInt(route.query.view)
        else
            selectedView.value = 1

        if(route.query.calendar_view){
            calendarViewValue.value = parseInt(route.query.calendar_view)
        }else{
            calendarViewValue.value= 4
        }

        if(route.query.per_page){
            selectedPerPageValue.value = parseInt(route.query.per_page)
        }else{
            selectedPerPageValue.value= 50
        }

        if(Object.keys(route.query).length > 0){
            filters.value = route.query
        }

        if(route.query.sort_by && route.query.sort_dir){
            sort.value = {
                sort_by: route.query.sort_by,
                sort_dir: route.query.sort_dir
            }
        }
        await getSchedules()
        teacherListAll.value = await teacherIdOptions()
        disableDates.value = await holidays()
    })
    
    watch(() => route.query, async (newVal, oldVal) => {
        if(Object.keys(newVal).length > 0){
            filters.value = newVal
            filters.value.view  = parseInt(newVal.view )
            filters.value.calendar_view = parseInt(newVal.calendar_view)
            filters.value.per_page = parseInt(newVal.per_page)
            await getSchedules()
        }
    })

</script>

<style scoped>
    td:first-child,
    th:first-child {
        border-radius: 10px 0 0 10px;
    }
    td:last-child,
    th:last-child {
        border-radius: 0 10px 10px 0;

    }
    .label{
        @apply font-[400] text-[13px] leading-[20px];
        color:#051222;
    }
    .label-bold{
        @apply font-[500] text-[13px] leading-[20px];
    }

</style>