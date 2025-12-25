<template>
    <div class="flex flex-col w-full">
        <div class="flex flex-col lg:flex-row w-full justify-between items-center mb-5">
            <h2 class="header-title mb-3 lg:mb-0">Online Camp Account Restrictions</h2>
            <ButtonInnerBlue add-class="h-[40px] w-full lg:w-[240px]">Add KOC Account Restriction</ButtonInnerBlue>
        </div>

        <div class="content-container">
            <div class="overflow-x-auto table-responsive mb-5">
                <table class="border-separate lesson-table w-full" cellspacing="0">
                    <thead>
                    <tr class="font-semibold">
                        <td class="control-label-bold p-2">ID</td>
                        <td class="control-label-bold p-2">Course Name</td>
                        <td class="control-label-bold p-2">
                            <div class="flex w-full justify-end pr-6">
                                Action
                            </div>
                        </td>
                    </tr>
                    </thead>

                    <tbody>
                    <tr class="shadow-sm" v-for="restrictionName in onlineCampRestrictionsArray" :key="restrictionName.id">
                        <td class="control-label h-[50px] p-2 border-t border-l border-b border-default-border">
                            {{restrictionName.id}}
                        </td>

                        <td class="control-label h-[50px] p-2 border-t  border-b border-default-border">
                            {{restrictionName.course_name}}
                        </td>

                        <td class="control-label h-[50px] p-2  border-t border-r border-b border-default-border">
                            <div class="flex w-full justify-end">
                                <ButtonOuterBlue @click="showRestrictionModal(restrictionName.id)"
                                                 add-class=" h-[30px] w-[70px]">Edit
                                </ButtonOuterBlue>
                            </div>

                        </td>
                    </tr>
                    </tbody>

                </table>
            </div>

            <!-- Pagination -->
            <div class="flex items-center justify-center pt-10 lg:px-0 sm:px-6 px-4">
                <div class="w-full flex items-center justify-between border-gray-200">
                    <div class="flex mx-auto">
                        <div class="flex items-center pb-3 text-gray-600 hover:text-indigo-700 cursor-pointer mr-3" @click="paginateAction('prev')">
                            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7" />
                            </svg>
                            <p class="text-sm ml-1 font-medium leading-none">prev</p>
                        </div>

                        <p class="text-sm font-medium leading-none cursor-pointer border-b pb-3 mr-4 px-2" :class="pageNumber == 1 ? 'text-indigo-700 border-indigo-400' : 'border-transparent hover:border-indigo-400 text-gray-600 hover:text-indigo-700 ' " @click="paginate(1)">1</p>
                        <p class="text-sm font-medium leading-none cursor-pointer border-b pb-3 mr-4 px-2" :class="pageNumber == 2 ? 'text-indigo-700 border-indigo-400' : 'border-transparent hover:border-indigo-400 text-gray-600 hover:text-indigo-700 ' " @click="paginate(2)">2</p>

                        <div class="flex items-center pb-3 text-gray-600 hover:text-indigo-700 cursor-pointer" @click="paginateAction('next')">
                            <p class="text-sm font-medium leading-none mr-1">next</p>
                            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7" />
                            </svg>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <ModalContainer :is-open="restrictionModal" :close-click="closeRestrictionModal" wrapper-class="w-full md:w-3/6 lg:w-2/6">

        <form>
             <div class="flex flex-col items-center justify-center w-full mb-5">
                <h2 class="header-title mb-5">Edit Restrictions</h2>

                <!--Upper Tab-->
                <div class="flex items-center cursor-pointer h-[50px] w-full lg:w-auto rounded-full bg-white shadow-xl py-2 px-5 mx-5 lg:mx-0">
                    <template v-if="selectedRestriction">
                        <a class="flex items-center w-auto h-[30px] px-5 py-2 text-center"
                            :class="[{'control-label-bold text-blue-600 rounded-full bg-control-blue': selectedRestriction.checked} , {'control-label' : !selectedRestriction.checked}]"
                            @click="upperTabClick(selectedRestriction)"
                        >
                            Course Type
                        </a>
                        <a  class="flex items-center cursor-pointer w-auto h-[30px] px-5  py-2 text-center"
                            v-for="restriction in selectedRestriction.restrictions" :key="restriction.id"
                            :class="[{'control-label-bold text-blue-600 rounded-full bg-control-blue': restriction.checked} , {'control-label' : !restriction.checked}]"
                            @click="upperTabClick(restriction)"
                        >
                            {{restriction.name}}
                        </a>
                    </template>
                </div>
                <!--End Upper Tab-->
            </div>

            <template v-if="selectedRestriction">
                <!--Upper Tab Content-->
                <div v-if="!selectedRestriction.checked" class="flex flex-col w-full ">
                    <div class="flex w-full border-b border-gray-300 mb-3 px-7">
                        <!--Lower Tab-->
                        <a v-for="item in selectedRestrictionUpperTab.items" :key="item.id"
                            class="control-label p-3 cursor-pointer"
                            :class="item.checked ? 'border-b-2 border-blue-600 text-blue-600' : ''"
                            @click="lowerTabClick(item)"
                        >
                            {{item.student_type}}
                        </a>
                        <!--End Lower Tab-->
                    </div>

                    <!--Lower Tab Content-->
                    <div class="flex flex-col w-full gap-2 mb-5 px-7">
                        <vue-collapsible-panel :expanded="false"
                                            v-for="course in selectedRestrictionLowerTab.courses"
                                            :key="course.id"
                                            class="rounded-lg bg-white shadow-sm border border-default-border"

                        >
                            <template #title>
                                <div class="flex w-full items-center control-label items-center">
                                    <input type="checkbox" class="rounded-lg mr-1"/>
                                    <span class="flex items-center mb-1 control-label">
                                        {{course.course_name}}
                                    </span>
                                </div>
                            </template>
                            <template #content>
                                <div class="flex flex-col w-full gap-1">
                                    <div v-for="item in course.course_items" :key="item.id" class="flex ml-4">
                                        <input type="checkbox" class="rounded-lg mr-1"/>
                                        <span class="flex items-center mb-1 control-label">
                                            {{item.sub_course_item}}
                                        </span>
                                    </div>

                                </div>
                            </template>
                        </vue-collapsible-panel>
                    </div>
                    <!--End Lower Tab Content-->
                </div>
                <!--End Upper Tab Content-->
                 <div v-show="selectedRestriction.checked" class="flex w-full mb-5 px-7">
                    <InputField v-model="form.courseName" label="Course Name" id="courseName" type="text"/>
                </div>

            </template>

            <div class="flex flex-col lg:flex-row gap-3 px-7 mb-5">
                <ButtonOuterBlue add-class="w-full" :handle-click="closeRestrictionModal">Cancel</ButtonOuterBlue>
                <ButtonInnerBlue add-class="w-full" type="submit">Update</ButtonInnerBlue>
            </div>
        </form>
    </ModalContainer>
</template>

<script setup>
    import ButtonInnerBlue from '@/components/common/ButtonInnerBlue.vue'
    import ButtonOuterBlue from '@/components/common/ButtonOuterBlue.vue'
    import ModalContainer from '@/components/common/ModalContainer.vue'
    import InputField from '@/components/common/InputField.vue'

    import {ref ,onMounted, computed, watch} from 'vue'
    import {useStore} from 'vuex'

    const restrictionModal = ref(false)
    const selectedRestriction = ref()
    const selectedRestrictionUpperTab = ref()
    const selectedRestrictionLowerTab = ref()

    // Static pagination
    const paginationLimit = ref(10)
    const pageNumber = ref(1)

    const store = useStore()
    const onlineCampRestrictions = computed(() => store.state.admin.onlineCampRestrictions)
    const onlineCampRestrictionsArray = ref([])

    const form = ref({
        courseName:''
    })
    
    const formSchema = {
        courseName: 'required'
    }

    onMounted(async () =>{
        await store.dispatch('getOnlineCampRestrictions').then(() =>{
            showRestrictionList()
        })
    })

    watch(pageNumber, () => {
        showRestrictionList()
    })

    function showRestrictionList() {
        let array = []

        for (let index = (pageNumber.value - 1); index < paginationLimit.value; index++) {
            array.push(onlineCampRestrictions.value[index])
        }

        onlineCampRestrictionsArray.value = array
    }

    function paginate(page) {
        pageNumber.value = page
    }

    function paginateAction(action) {
        switch(action) {
            case 'prev':
                if((pageNumber.value - 1) !== 0) {
                    pageNumber.value--
                }
                break;
            default:
                if((pageNumber.value + 1) <= 2) {
                    pageNumber.value++
                }
        }
    }

    function showRestrictionModal(id) {
        selectedRestriction.value = onlineCampRestrictions.value.find(x => x.id === id)
        restrictionModal.value = true
    }

    function closeRestrictionModal() {
        restrictionModal.value = false
    }

    function upperTabClick(item) {
        selectedRestriction.value.checked = false
        selectedRestriction.value.restrictions.forEach(function (item) {
            item.checked = false
        })
        item.checked = true
        selectedRestrictionUpperTab.value = item
        if (item.items) {
            selectedRestrictionLowerTab.value = item.items.find(x => x.id === 1)
        }
    }

    function lowerTabClick(item) {
        selectedRestrictionUpperTab.value.items.forEach(function (item) {
            item.checked = false
        })
        selectedRestrictionLowerTab.value = item
        item.checked = true
    }

    function submitForm(e){
        console.log(e)
    }

</script>

<style lang="scss" scoped>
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
</style>