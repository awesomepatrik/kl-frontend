<template>
    <div class="flex flex-col w-full min-h-[430px]">
        <div class="flex flex-col lg:flex-row justify-between items-center mb-5 gap-3">
            <div class="flex flex-col lg:flex-row w-full lg:items-center gap-4">
                <h2 class="header-title ">Student Management</h2>
                <!-- <div class="relative w-full lg:w-[220px] z-0 flex justify-end">
                    <input class="bg-control-blue font-[400] text-[13px] h-[40px] w-full  tracking-[0.1em] pl-2 pb-2 pt-2 pr-8 rounded-md shadow-sm border border-default-border focus:outline-none"
                           placeholder="Search here.."

                    />
                    <svg class="absolute top-3 mr-4 cursor-pointer" width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <g opacity="0.5">
                            <path d="M6.72718 1C5.59444 1 4.48714 1.3359 3.5453 1.96521C2.60346 2.59453 1.86938 3.489 1.4359 4.53552C1.00242 5.58204 0.889002 6.73359 1.10999 7.84457C1.33098 8.95554 1.87644 9.97604 2.67741 10.777C3.47838 11.578 4.49888 12.1234 5.60985 12.3444C6.72083 12.5654 7.87238 12.452 8.9189 12.0185C9.96542 11.585 10.8599 10.851 11.4892 9.90912C12.1185 8.96728 12.4544 7.85998 12.4544 6.72724C12.4543 5.20831 11.8509 3.75162 10.7768 2.67758C9.7028 1.60353 8.24611 1.0001 6.72718 1V1Z" stroke="#051222" stroke-miterlimit="10"/>
                            <path d="M11.0001 11.0002L15 15.0001" stroke="#051222" stroke-miterlimit="10" stroke-linecap="round"/>
                        </g>
                    </svg>
                </div> -->
            </div>
            <AdminStudentFilter v-model="filters" @onChange="filterChange" />
        </div>

        <div class="content-container">
            <div v-if="showListSpinner" class="flex w-full h-32 items-center justify-center">
                <Spinner spinner-color="#1F70D2"/>
            </div>

            <TableLayout v-else-if="!showListSpinner && studentManagementList.length > 0">
                <template #columns>
                    <td class="control-label-bold p-2">ID</td>
                    <td class="control-label-bold p-2">Student ID & Email</td>
                    <td class="control-label-bold p-2">Japanese Name</td>
                    <td class="control-label-bold p-2">English Name</td>
                    <td class="control-label-bold p-2">Account Type</td>
                    <td class="control-label-bold p-2">Total Points</td>
                    <td class="control-label-bold p-2">Date Created</td>
                    <td class="control-label-bold p-2">Start Date</td>
                    <td class="control-label-bold p-2 text-center">Actions</td>
                </template>
                
                <template #rows>
                    <tr class="shadow-sm" v-for="item in studentManagementList" :key="item.id">
                        <td class="control-label h-[50px] p-2 border-t border-l border-b border-default-border">
                            {{item.id}}
                        </td>
                        <td class="h-[50px] p-2 border-t  border-b border-default-border">
                            <div class="flex flex-col">
                                <span class="control-label">{{item.code}}</span>
                                <span class="control-label">{{item.email}}</span>
                            </div>
                        </td>
                        <td class="control-label h-[50px] p-2 border-t border-b border-default-border">
                            {{item.name_ja}}
                        </td>
                        <td class="control-label h-[50px] p-2 border-t border-b border-default-border">
                            {{item.name_en}}
                        </td>
                        <td class="control-label h-[50px] p-2 border-t border-b border-default-border">
                            {{item.account_type ? item.account_type.name : null}}
                        </td>
                        <td class="control-label h-[50px] p-2 border-t border-b border-default-border">
                            <a :href="'/admin/transactions/' +  item.id + '?name=' + item.name_en" target="_blank" class="text-blue-600 underline">{{item.points_balance}}</a>
                        </td>
                        <td class="control-label h-[50px] p-2 border-t border-b border-default-border">
                            {{item.date}} | {{item.time}}
                        </td>
                        <td class="control-label h-[50px] p-2 border-t border-b border-default-border">
                            {{item.start_date}}
                        </td>
                        <td class="control-label h-[50px] p-2 border-t border-r border-b border-default-border">
                            <div class="flex flex-row">
                                <ButtonOuterBlue @click="editStudent(item)" add-class=" h-[30px] w-[60px] mr-1">Edit</ButtonOuterBlue>
                                <ButtonOuterBlue @click="toggleAndGetBannedTeachers(item)" add-class=" lg:text-[10px] md:text-[10px] h-[30px] w-[70px] mr-1">Banned Teachers</ButtonOuterBlue>
                                <ButtonOuterBlue @click="showConfirmationModal(item)" add-class=" lg:text-[10px] md:text-[10px] h-[30px] w-[70px] mr-1">Deactivate</ButtonOuterBlue>
                                <ButtonOuterBlue @click="toggleBanUserModal(item)" add-class=" lg:text-[10px] md:text-[10px] h-[30px] w-[50px]">Ban User</ButtonOuterBlue>
                                <ButtonOuterBlue v-if="showDevButtons" :disabled="loginAsButtonSpinner" @click="loginAs(item)" add-class=" lg:text-[10px] md:text-[10px] h-[30px] w-[50px] ml-1">Login As</ButtonOuterBlue>
                            </div>
                        </td>
                    </tr>
                </template>
            </TableLayout>

            <div v-else class="flex w-full h-32 items-center justify-center control-label-bold">
                - No Results Found -
            </div>

            <!-- Pagination -->
            <Pagination :pagination="pagination" @paginate="paginate"/>
        </div>
    </div>

    <ModalContainer :is-open="showEditModal" :close-click="toggleEditModal">
        <h2 class="header-title text-center">Edit Student</h2>
        <div class="flex flex-col w-full p-10 gap-7">
            
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <InputField
                    label="Name (Japanese)"
                    type="text"
                    id="student-name-jp"
                    v-model="formEdit.name_ja"
                />

                <InputField
                    label="Name (English)"
                    type="text"
                    id="student-name-en"
                    v-model="formEdit.name_en"
                />

                <InputField
                    label="Student Points"
                    type="text"
                    id="student-points"
                    v-model="formEdit.points"
                />

                <DatePicker
                    label="Enrollment Date"
                    id="enrollment-date"
                    :disabled="true"
                />

                <DatePicker
                    label="Graduation Date"
                    id="graduation-date"
                    v-model="formEdit.graduation_date"

                />

                <DatePicker
                    label="IT Class Start Day"
                    id="it-class-start-date"
                    :disabled="true"
                />

            </div>
            <div class="flex flex-col lg:flex-row w-full gap-4">
                <ButtonOuterBlue @click="toggleEditModal" add-class="w-full">Cancel</ButtonOuterBlue>
                <ButtonInnerBlue @click="updateStudent" :show-spinner="showButtonSpinner" add-class="w-full">Update Student</ButtonInnerBlue>
            </div>

        </div>

    </ModalContainer>

    <ModalContainer wrapper-class="w-full md:w-3/6 lg:w-2/6" :is-open="showBannedTeachersModal" :close-click="toggleBannedTeachers">
        <h2 class="header-title text-center">Banned Teachers</h2>
        <div class="flex flex-col w-full p-10 gap-7">
            
            <div>
                <div class="mb-3">
                    <DropDown label="Teacher"
                        v-model="banPayload.teacher_id"
                        wrapper-class="mb-3" 
                        :options="teacherListAll"
                    />
                    <ButtonInnerBlue add-class="w-full" @click="toggleBanTeacherAreYouSureModal">Ban Teacher</ButtonInnerBlue>
                </div>
                <div>
                    <div v-if="showBannedListSpinner" class="flex w-full h-32 items-center justify-center">
                        <Spinner spinner-color="#1F70D2"/>
                    </div>

                    <TableLayout v-else-if="!showBannedListSpinner && bannedTeachersList.length > 0">
                        <template #columns>
                            <td class="control-label-bold p-2">Banned Teachers for this student</td>
                        </template>
                        <template #rows>
                            <tr class="shadow-sm"  v-for="item in bannedTeachersList">
                                <td class="control-label h-[50px] p-2 border border-default-border">
                                    {{ item.teacher.name_en }}
                                    <ButtonOuterBlue add-class=" lg:text-[10px] md:text-[10px] h-[30px] w-[70px] float-right" :disabled="unBanButtonSpinner" @click="unBanTeacher(item)">Unban</ButtonOuterBlue>
                                </td>
                            </tr>
                        </template>
                    </TableLayout>
                </div>
            </div>

        </div>

    </ModalContainer>

    <ModalContainer :is-open="banTeacherAreYouSureModal" wrapper-class="w-full md:w-3/6 lg:w-2/6" :close-click="toggleBanTeacherAreYouSureModal">
        <div class="flex flex-col w-full items-center">
            <h2 class="text-center text-xl font-semibold tracking-wide mb-5 text-black">Teacher will be banned for this student. Are you sure?</h2>

            <div class="flex flex-col lg:flex-row w-full justify-center items-center p-6 gap-3">
                <ButtonOuterBlue add-class="w-full" :show-spinner="bannedModalSpinner" :handle-click="banTeacher">Yes</ButtonOuterBlue>
                <!-- <ButtonInnerBlue :show-spinner="spinnerConfirmReservation" add-class="w-full" :handle-click="saveReservation">No</ButtonInnerBlue> -->
                <ButtonInnerBlue add-class="w-full"  :handle-click="toggleBanTeacherAreYouSureModal">No</ButtonInnerBlue>
            </div>
        </div>
    </ModalContainer>

    <ModalContainer :is-open="showDeactivationModal" :close-click="toggleDeactivationModal">
        <h2 class="header-title text-center">Sure to Deactivate</h2>
        <div class="flex flex-col w-full p-10 gap-7">
            
            <div class="flex flex-col lg:flex-row w-full gap-4">
                <ButtonOuterBlue @click="toggleDeactivationModal" add-class="w-full">Cancel</ButtonOuterBlue>
                <ButtonInnerBlue @click="deactivateStudent" :show-spinner="showButtonSpinner" add-class="w-full">Yes</ButtonInnerBlue>
            </div>

        </div>
    </ModalContainer>

    <ModalContainer :is-open="banUserModal" :close-click="toggleBanUserModal">
        <h2 class="header-title text-center">Ban this user?</h2>
        <div class="flex flex-col w-full p-10 pt-7 gap-7">
            <div class="flex flex-col gap-2">
                <div><span class="font-bold">Name:</span> <span class="text-sm">{{ banUserPayload.name }}</span></div>
                <div><span class="font-bold">Email:</span> <span class="text-sm">{{ banUserPayload.email }}</span></div>
            </div>
            <InputField
                label="Banned by:"
                type="text"
                id="banned-by-name"
                class="mb-3"
                v-model="banUserPayload.banned_by"
            />
            <div class="flex flex-col lg:flex-row w-full gap-4">
                <ButtonOuterBlue @click="toggleBanUserModal" add-class="w-full">Cancel</ButtonOuterBlue>
                <ButtonInnerBlue @click="banUser" :show-spinner="banButtonSpinner" add-class="w-full">Yes</ButtonInnerBlue>
            </div>

        </div>
    </ModalContainer>
</template>

<script setup>
    import ButtonInnerBlue from '@/components/common/ButtonInnerBlue.vue'
    import ButtonOuterBlue from '@/components/common/ButtonOuterBlue.vue'
    import DatePicker from '@/components/common/DatePicker.vue'
    import DropDown from '@/components/common/DropDown.vue'
    import ModalContainer from '@/components/common/ModalContainer.vue'
    import InputField from '@/components/common/InputField.vue'
    import Warning from '@/components/common/svg/Warning.vue'
    import AdminStudentFilter from '@/components/common/filters/AdminStudentFilter.vue'
    import TableLayout from '@/components/common/TableLayout.vue'
    import Pagination from '@/components/common/Pagination.vue'
    import Spinner from '@/components/Spinner.vue'
    import { teacherIdOptions } from '../../helpers/dropdown'
    import {ref, onMounted, watch} from 'vue'
    import {useStore} from 'vuex'
    import { useRoute, useRouter } from 'vue-router'
    import moment from 'moment'
import { error } from 'jquery'

    const store = useStore()
    const router = useRouter()
    const route = useRoute()
    const studentManagementList = ref([])
    const pagination = ref({})
    const filters = ref({
        paginate: 1
    })
    const showEditModal = ref(false)
    const showBannedTeachersModal = ref(false)
    const banTeacherAreYouSureModal = ref(false)
    const showDeactivationModal = ref(false)
    const bannedTeachersList = ref([])
    const teacherListAll = ref([])
    const bannedModalSpinner = ref(false)
    const unBanButtonSpinner = ref(false)
    const showListSpinner = ref(false)
    const showBannedListSpinner = ref(false)
    const showButtonSpinner = ref(false)
    const selectedItemUuid = ref(null)
    const formEdit = ref({
        name_ja: null,
        name_en: null,
        points: null,
        // enrollment_date: null,
        graduation_date: null,
        // it_class_start_day: null
    })

    const banPayload = ref({
        student_uuid: null,
        teacher_id: null,
        item: null
    })

    const banUserModal = ref(false)
    const banButtonSpinner = ref(false)
    const banUserPayload = ref({
        user_uuid: null,
        name: null,
        email: null,
        banned_by: null
    })
    
    const deactivationUuid = ref(null)
    const showDevButtons = ref(false)
    const loginAsButtonSpinner = ref(false)

    function showConfirmationModal(item)
    {
        showDeactivationModal.value =! showDeactivationModal.value
        deactivationUuid.value = item.uuid
    }

    function toggleEditModal(){
        showEditModal.value =! showEditModal.value
    }

    function toggleAndGetBannedTeachers(item) {
        toggleBannedTeachers()
        getBannedTeachers(item)
    }

    function toggleBannedTeachers(item){
        showBannedTeachersModal.value =! showBannedTeachersModal.value
        if(showBannedTeachersModal.value == false) {
            banPayload.value.student_uuid = null
            banPayload.value.teacher_id = null
            banPayload.value.item = null
        }
    }

    function toggleDeactivationModal() {
        showDeactivationModal.value =! showDeactivationModal.value
        showButtonSpinner.value = false
        deactivationUuid.value = null
    }

    function toggleBanTeacherAreYouSureModal() {
        banTeacherAreYouSureModal.value =! banTeacherAreYouSureModal.value
    }

    function toggleBanUserModal(item) {
        if(item) {
            if(item.uuid) {
                banUserPayload.value.user_uuid = item.uuid
                banUserPayload.value.name = item.name_en
                banUserPayload.value.email = item.email
            } else {
                clearBanUserPayload()
            }
        } else {
            clearBanUserPayload()
        }
        banUserModal.value =! banUserModal.value
    }

    function clearBanUserPayload() {
        banUserPayload.value.user_uuid = null
        banUserPayload.value.banned_by = null
        banUserPayload.value.name = null
        banUserPayload.value.email = null
    }

    async function banUser() {
        banButtonSpinner.value = true
        if(banUserPayload.value.banned_by == null) {
            store.dispatch('showToaster',{
                open: true,
                type: 'error',
                message: "Banned By field cannot be empty"
            });
            banButtonSpinner.value = false
            return false
        }

        await axios.post('/v2/account/'+ banUserPayload.value.user_uuid + '/ban', banUserPayload.value).then(async (response) => {
            if(response.data.error) {
                banButtonSpinner.value = false
            } else {
                await store.dispatch('showToaster', {
                    open: true,
                    type: 'success',
                    message: 'User Banned'
                })
                .then(async () =>  {
                    toggleBanUserModal()
                    banButtonSpinner.value = false
                    await getStudentManagementList()
                })
            }
        }).catch((error) => {
            banButtonSpinner.value = false
        })
    }

    async function deactivateStudent() {
        showButtonSpinner.value = true
        await axios.post('/v2/students/'+ deactivationUuid.value + '/deactivate',{user: deactivationUuid.value}).then( async (response) => {
            toggleDeactivationModal()
            if(!!response.data) {
                await store.dispatch('showToaster', {
                    open: true,
                    type: 'success',
                    message: 'Student deactivated successfully'
                })
                .then(async () =>  await getStudentManagementList())
            }
        })
        .catch((error) => toggleDeactivationModal())
    }

    async function getBannedTeachers(item) {
        showBannedListSpinner.value = true
        await axios.get('/v2/students/'+ item.uuid +'/banned-teachers').then((response) =>{
            if(response.data) {
                bannedTeachersList.value = response.data
                banPayload.value.student_uuid = item.uuid
                banPayload.value.item = item
            }
            showBannedListSpinner.value = false
        }).catch((error =>{
            refs.value.showSpinner = false
            showBannedListSpinner.value = false
        }));
    }

    async function getStudentManagementList(url = null) {
        showListSpinner.value = true
        filters.value.paginate = 1;
        filters.value.sortByColumn = 'id';
        filters.value.per_page = 100;
        await axios.get(url ?? '/v2/students', {params: filters.value}).then((response) => {
            pagination.value = response.data
            studentManagementList.value = response.data.data
        })
        showListSpinner.value = false
    }

    async function updateStudent(){
        showButtonSpinner.value = true
        await axios.put('/v2/students/'+ selectedItemUuid.value, formEdit.value).then(async (response) =>{

            await store.dispatch('showToaster', {
                open: true,
                type: 'success',
                message: 'Student updated successfully'
            })

            showButtonSpinner.value = false
            showEditModal.value = false
            await getStudentManagementList()

        }).catch((error) => {
            showButtonSpinner.value = false
        })
    }

    async function paginate(e){
        await getStudentManagementList(e.url)
    }

    async function filterChange(e){
        await router.push({
            name: 'admin_student_management',
            query: e
        })
    }

    function editStudent(item){
        formEdit.value.name_ja = item.name_ja
        formEdit.value.name_en = item.name_en
        formEdit.value.points = item.points_balance
        formEdit.value.graduation_date = item.enrollment ? moment(item.enrollment.graduation_date).format('YYYY-MM-DD') : null
        selectedItemUuid.value = item.uuid
        showEditModal.value  = true
    }

    async function banTeacher() {
        bannedModalSpinner.value = true
        await axios.post('/v2/students/'+ banPayload.value.student_uuid + '/ban-teacher',{teacher_id: banPayload.value.teacher_id}).then((response) =>{
            if(response.data.teacher_id !== undefined) {
                store.dispatch('showToaster',{
                    open: true,
                    type: 'success',
                    message: "Teacher added to banned list for this student."
                });
                bannedModalSpinner.value = false
                toggleBanTeacherAreYouSureModal()
                getBannedTeachers(banPayload.value.item)
            } else {
                store.dispatch('showToaster',{
                    open: true,
                    type: 'error',
                    message: "Something went wrong. Please contact the administrator."
                });
                bannedModalSpinner.value = false
            }
        }).catch((error =>{
            bannedModalSpinner.value = false
        }))
    }

    async function unBanTeacher(item) {
        unBanButtonSpinner.value = true
        await axios.post('/v2/students/'+ banPayload.value.student_uuid + '/unban-teacher',{teacher_id: item.teacher.id}).then((response) =>{
            if(response.data !== undefined) {
                store.dispatch('showToaster',{
                    open: true,
                    type: 'success',
                    message: "Teacher was removed form the banned list for this student."
                });
                getBannedTeachers(banPayload.value.item)
                unBanButtonSpinner.value = false
            } else {
                store.dispatch('showToaster',{
                    open: true,
                    type: 'error',
                    message: "Something went wrong. Please contact the administrator."
                });
                bannedModalSpinner.value = false
                unBanButtonSpinner.value = false
            }
        }).catch((error =>{
            unBanButtonSpinner.value = false
        }))
    }

    async function loginAs(item) {
        loginAsButtonSpinner.value = true
        await axios.post('/v2/login-as', {user_uuid: item.uuid}).then(async (response) =>{
            if(response.data.success) {
                localStorage.setItem('orig_kl_access_token', localStorage.getItem('kl_access_token'))
                localStorage.setItem('kl_access_token', response.data.token)
                await store.dispatch('getUser').then((response) => {
                    location.href= '/'
                })
            } else {
                store.dispatch('showToaster',{
                    open: true,
                    type: 'error',
                    message: response.data.message
                });
                loginAsButtonSpinner.value = false
            }
        }).catch((error) => {
            loginAsButtonSpinner.value = false
        })
    }

    onMounted(async () => { 
        if(Object.keys(route.query).length > 0){
            filters.value = route.query
        }

        if(route.query.dev) {
            if(route.query.dev == 'true') {
                showDevButtons.value = true
            }
        }

        teacherListAll.value = await teacherIdOptions()
        await getStudentManagementList()
    })


    watch(() => route.query, async (newVal, oldVal) => {
        if(Object.keys(newVal).length > 0){
            filters.value = newVal
            await getStudentManagementList()
        }
    })

</script>

<style scoped>
    .lesson-table {
        border-collapse: separate;
        border-spacing: 0 8px;
    }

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

    .scrollbar::-webkit-scrollbar {
        width: 5px;
        height: 5px;
    }

    .scrollbar::-webkit-scrollbar-track {
        /* background: #f7f4ed; */
        background-color: #fff;
    }

    .scrollbar::-webkit-scrollbar-thumb {
        @apply bg-blue-500;
        border-radius: 10px;
    }

    .scrollbar::-webkit-scrollbar-thumb:hover {
        /* background: #c0a0b9; */
    }
</style>