<template>
    <div class="flex flex-col gap-4">
        <h2 class="header-title">Account Restrictions</h2>

        <div class="flex flex-col lg:flex-row w-full gap-4 lg:h-[calc(100vh-230px)] ">
            
            <div class="flex flex-col gap-2 w-full lg:w-3/12 border border-default-border bg-white rounded-lg p-3 overflow-hidden">
                <h2 class="control-label-bold">Account Types</h2>
                <ul class="overflow-auto">
                    <li v-for="item in accountTypes" :key="item.value"
                        class="cursor-pointer text-xs lg:text-sm p-1 hover:bg-btn-blue hover:text-white rounded-lg px-4 py-2"
                        :class="selectedRestriction && (item.value === selectedRestriction.value) ? 'bg-btn-blue text-white' : 'bg-white text-black'"
                        @click="selectAccountType(item)"
                    >
                        {{ item.text }}
                    </li>
                </ul>
            </div>

            <div class="flex flex-col gap-2 w-full lg:w-9/12 border border-default-border bg-white rounded-lg min-h-[300px] p-3 overflow-hidden">
                
                <div class="w-full overflow-auto space-y-4" v-if="selectedRestriction && renderComponent">
                    
                    <template v-for="restriction in restrictionTypes" :key="restriction.value">
                         <!-- Restriction types -->
                        <vue-collapsible-panel 
                            :expanded="false" 
                            class="rounded-lg bg-white border border-default-border text-black m-2"
                            v-if="restrictionWithCategoryCourseSubject.includes(restriction.text) || restriction.text === 'curriculum'"
                        >
                            <template #title>
                                <h1 :class="chkRestrictionState(restriction) ? 'control-label-bold capitalize' : 'control-label capitalize'">
                                    <input type="checkbox" 
                                        @change="chkRestriction" 
                                        :checked="chkRestrictionState(restriction)" 
                                        :value="restriction.value" 
                                    > 
                                    {{ restriction.text == 'online lesson' ? "Online Lesson (KOC) / Output Activity (KL)" : restriction.text }}
                                </h1>
                            </template>

                            <template #content>
                                <!-- Categories -->
                                <ul class="-mt-3" v-if="chkRestrictionState(restriction)">
                                    <li v-for="category in getCategoriesFilter(restriction)" :key="category.value" 
                                        class="ml-4"
                                        :class="chkCategoryState(restriction, category) ? 'control-label-bold' : 'control-label'"
                                    >
                                        <div class="flex gap-1 items-center">
                                            <div>
                                                <input type="checkbox"
                                                    :id="'chkCategory' + restriction.value + category.value"
                                                    name="chkCategory"
                                                    class="css-checkbox"
                                                    @change="chkCategory($event, category)"
                                                    :checked="chkCategoryState(restriction, category)"
                                                    :value="restriction.value"
                                                > 
                                                <label :for="'chkCategory' + restriction.value + category.value" class="css-label">
                                                    <div class="plus flex items-center justify-center bg-btn-blue text-white rounded-sm w-[13px] h-[13px]">
                                                        +
                                                    </div>
                                                    <div class="minus flex items-center justify-center bg-btn-blue text-white rounded-sm w-[13px] h-[13px]">
                                                        -
                                                    </div>
                                                </label>
                                            </div>
                                            <label>{{category.text}}</label>
                                        </div>
                                   
                                        <!-- Courses -->
                                        <ul class="mt-1" v-if="chkCategoryState(restriction, category)">
                                            <li v-for="course in getCoursesFilter(restriction, category)" :key="course.id" 
                                                class="ml-4"
                                                :class="chkCourseState(restriction, category, course) ? 'control-label-bold' : 'control-label'"
                                            >
                                                <div class="flex gap-1 items-center">
                                                    <input v-if="restriction.text === 'curriculum'" 
                                                        type="checkbox"
                                                        name="chkCourse"
                                                        @change="chkCourse($event, category, course)"
                                                        :checked="chkCourseState(restriction, category, course)"
                                                        :value="restriction.value"
                                                    > 
                                                    <div v-else>
                                                        <input type="checkbox"
                                                            :id="'chkCourse' + restriction.value + category.value + course.id"
                                                            name="chkCourse"
                                                            class="css-checkbox"
                                                            @change="chkCourse($event, category, course)"
                                                            :checked="chkCourseState(restriction, category, course)"
                                                            :value="restriction.value"
                                                        > 
                                                        <label :for="'chkCourse' + restriction.value + category.value + course.id" class="css-label">
                                                            <div class="plus flex items-center justify-center bg-btn-blue text-white rounded-sm w-[13px] h-[13px]">
                                                                +
                                                            </div>
                                                            <div class="minus flex items-center justify-center bg-btn-blue text-white rounded-sm w-[13px] h-[13px]">
                                                                -
                                                            </div>
                                                        </label>
                                                    </div>
                                                    {{course.name}}
                                                </div>

                                                <!-- Subjects -->
                                                <ul v-if="chkCourseState(restriction, category, course) && restriction.text !== 'curriculum'" class="mt-1">
                                                    <li v-for="subject in subjects.filter(x => x.course_id === course.id)" :key="subject.id" 
                                                        class="ml-4"
                                                        :class="chkSubjectState(restriction, category, course, subject) ? 'control-label-bold' : 'control-label'"
                                                    >
                                                        <input type="checkbox"
                                                            @change="chkSubject($event, category, course, subject)"
                                                            :checked="chkSubjectState(restriction, category, course, subject)"
                                                            :value="restriction.value"
                                                        > 
                                                        {{subject.name}}
                                                    </li>
                                                </ul>

                                            </li>
                                        </ul>

                                    </li>
                                </ul>
                            </template>
                        </vue-collapsible-panel>

                        <div v-else class="flex items-center rounded-lg bg-white border border-default-border text-black m-2 h-12">

                            <h1 class="ml-3" :class="chkRestrictionState(restriction) ? 'control-label-bold capitalize' : 'control-label capitalize'">
                                <input type="checkbox" 
                                    @change="chkRestriction" 
                                    :checked="chkRestrictionState(restriction)" 
                                    :value="restriction.value" 
                                > 
                                {{ restriction.text }}
                            </h1>
                        </div>
                    </template>
                </div>
            </div>
        </div>

        <div class="flex justify-end w-full">
            <ButtonInnerBlue @click="saveRestrcitions" add-class="w-full lg:w-[150px]">Save</ButtonInnerBlue>
        </div>
    </div>
</template>
<script setup>
    import ButtonInnerBlue from '@/components/common/ButtonInnerBlue.vue'
    import { onMounted, ref, computed, nextTick, watch } from 'vue'
    import { useRoute, useRouter } from 'vue-router'
    import { useStore } from 'vuex'
    import { accountTypeIdOptions, categoryOptions, restrictionTypeOptions } from '../../helpers/dropdown'

    const store = useStore()

    const route = useRoute()
    const router = useRouter()

    const courses = computed(() => store.state.global.courses)
    const subjects = computed(() => store.state.global.subjects)
    const role = computed(() => store.state.global.role)

    const accountTypes = ref([])
    const categories = ref([])
    const restrictionTypes = ref([])
    const selectedRestriction = ref(null)
    const data = ref([])
    const renderComponent = ref(true)
    const curriculumCategories = ref([])
    const restrictionWithCategoryCourseSubject = [
        'online lesson',
        'study video'
    ]

    async function forceRerender(){
        renderComponent.value = false
        await nextTick()
        renderComponent.value = true
    }

    function selectAccountType(item){
        router.push({
            name: role.value + '_account_restrictions',
            query: {
                account_type: item.value
            }
        })
    }

    function getCategoriesFilter(restriction){
        if(restriction.text === 'curriculum' ){
            const result = []

            categories.value.forEach((item) => {
                if(curriculumCategories.value.find(x => x.category_id === item.value)){
                    result.push({
                        value: item.value,
                        text: item.text
                    })
                }
            })

            return result   
        }
        else
            return categories.value
    }

    function getCoursesFilter(restriction, category){
        if(restriction.text === 'curriculum' )
            return curriculumCategories.value.filter(x => x.category_id === category.value)
        else
            return courses.value.filter(x => x.category_id === category.value)
    }
    
    //Restriction Types
    function chkRestriction(e){
        const currItem = data.value.find(x => x.id === selectedRestriction.value.value)
        const restrictionText = restrictionTypes.value.find(x => x.value === parseInt(e.target.value)).text

        if(e.target.checked){
            currItem.restrictions.push({
                id: parseInt(e.target.value),
                categories:[]
            })

            //check all childs
            if(restrictionText === 'curriculum' ){
               
               //special case for curriculum
               categories.value.forEach((category) => {
                    currItem.restrictions.find(x => x.id === parseInt(e.target.value)).categories.push({
                        id: category.value,
                        courses: curriculumCategories.value.filter(x => x.category_id === category.value).map((course) => {
                            return {
                                id: course.id,
                                subjects: []
                            }
                        })
                    })
                })

           }else if(restrictionWithCategoryCourseSubject.includes(restrictionText)){
                categories.value.forEach((category) => {
                    currItem.restrictions.find(x => x.id === parseInt(e.target.value)).categories.push({
                        id: category.value,
                        courses: courses.value.filter(x => x.category_id === category.value).map((course) => {
                            return {
                                id: course.id,
                                subjects: subjects.value.filter(x => x.course_id === course.id).map(x => x.id)
                            }
                        })
                    })
                })
           }
           
        }
        else 
            currItem.restrictions = currItem.restrictions.filter(x => x.id !== parseInt(e.target.value))
    }

    function chkRestrictionState(item){
        return data.value.find(x => x.id === selectedRestriction.value.value).restrictions.find(x => x.id === item.value) ? true : false
    }
    //End

    //Categories
    function chkCategory(e, category){
        if(!category) return

        const currItem = data.value.find(x => x.id === selectedRestriction.value.value)
            .restrictions.find(x => x.id === parseInt(e.target.value))
        const restrictionText = restrictionTypes.value.find(x => x.value === parseInt(e.target.value)).text
        
        if(e.target.checked){
         
            currItem.categories.push({
                id: category.value,
                courses: []
            })

            //check all childs
            if(restrictionText === 'curriculum' ){
               
                //special case for curriculum
                curriculumCategories.value.forEach(curriculumCategory => {
                    currItem.categories.find(x => x.id === category.value).courses.push({
                        id: curriculumCategory.id,
                        subjects: []
                    })
                })

            }else{
                courses.value.filter(x => x.category_id === category.value).forEach((course) => {
                    currItem.categories.find(x => x.id === category.value).courses.push({
                        id: course.id,
                        subjects: subjects.value.filter(x => x.course_id === course.id).map(x => x.id)
                    })
                })
            }
        }
        else
            currItem.categories = currItem.categories.filter(x => x.id !== category.value) 
            
    }

    function chkCategoryState(restriction, category){
        if(!data.value.find(x => x.id === selectedRestriction.value.value)
            .restrictions.find(x => x.id === restriction.value)
        ) return

        return data.value.find(x => x.id === selectedRestriction.value.value)
            .restrictions.find(x => x.id === restriction.value)
            .categories.find(x => x.id === category.value) ? true : false
    }
    //End

    //Courses
    function chkCourse(e, category, course){
        const currItem = data.value.find(x => x.id === selectedRestriction.value.value)
            .restrictions.find(x => x.id === parseInt(e.target.value))
            .categories.find(x => x.id === category.value)

        if(e.target.checked){
            currItem.courses.push({
                id: course.id,
                subjects: []
            })

            //check all childs
            currItem.courses.find(x => x.id === course.id).subjects = subjects.value.filter(x => x.course_id === course.id).map(x => x.id)
            
        }
        else 
            currItem.courses = currItem.courses.filter(x => x.id !== course.id)
    }

    function chkCourseState(restriction, category, course){
        return data.value.find(x => x.id === selectedRestriction.value.value)
            .restrictions.find(x => x.id === restriction.value)
            .categories.find(x => x.id === category.value)
            .courses.find(x => x.id === course.id) ? true : false
    }
    //End

    //Subjects
    function chkSubject(e, category, course, subject){
        const currItem = data.value.find(x => x.id === selectedRestriction.value.value)
            .restrictions.find(x => x.id === parseInt(e.target.value))
            .categories.find(x => x.id === category.value)
            .courses.find(x => x.id === course.id)

        if(e.target.checked)
            currItem.subjects.push(subject.id)
        else 
            currItem.subjects = currItem.subjects.filter(x => x !== subject.id)
    }

    function chkSubjectState(restriction, category, course, subject){
        return data.value.find(x => x.id === selectedRestriction.value.value)
            .restrictions.find(x => x.id === restriction.value)
            .categories.find(x => x.id === category.value)
            .courses.find(x => x.id === course.id)
            .subjects.find(x => x === subject.id) ? true : false
    }
    //End

    async function saveRestrcitions(){
        const payload = []

        await store.dispatch('toggleLoader')

        data.value.forEach((item) => {
            restrictionTypes.value.forEach((restrictionItem) => {

                const findRestriction = item.restrictions.find(x => x.id === restrictionItem.value)

                if(findRestriction){
                    const subjectIds = []

                    //special case for curriculum
                    if(restrictionItem.text === 'curriculum'){
                        findRestriction.categories.forEach((category) => {
                            category.courses.forEach((course) => {
                                subjectIds.push(course.id)
                            })
                        })

                        payload.push({
                            account_type_id: item.id,
                            restriction_type_id: findRestriction.id,
                            curriculums: subjectIds
                        })
                    }else if(restrictionWithCategoryCourseSubject.includes(restrictionItem.text)){
                        findRestriction.categories.forEach((category) => {
                            category.courses.forEach((course) => {
                                course.subjects.forEach((subject) => {
                                    subjectIds.push(subject)
                                })
                            })
                        })

                        payload.push({
                            account_type_id: item.id,
                            restriction_type_id: findRestriction.id,
                            subjects: subjectIds
                        })
                    }else{
                        payload.push({
                            account_type_id: item.id,
                            restriction_type_id: findRestriction.id
                        })
                    }
                }else
                    if(restrictionItem.text === 'curriculum')
                        payload.push({
                            account_type_id: item.id,
                            restriction_type_id: restrictionItem.value,
                            curriculums: []
                        })
                    else if(restrictionWithCategoryCourseSubject.includes(restrictionItem.text))
                        payload.push({
                            account_type_id: item.id,
                            restriction_type_id: restrictionItem.value,
                            subjects: []
                        })
                    
            })
            
        })

        await axios.post('/v2/restrictions/handle-restrictions', payload).then(response => {
            store.dispatch('showToaster', {
                open: true,
                type: 'success',
                message: 'Saved restrictions'
            })

            getRestrctions()
            forceRerender()
            
        }).catch(async (e) => {
            await store.dispatch('toggleLoader')
        })

        await store.dispatch('toggleLoader')
    }

    async function getRestrctions(){
        await axios.get('/v2/restrictions/get-by-account-type').then(response => {
            data.value = response.data.map((account_type) => {
                
                let restrictionItems = []

                account_type.restrictions.forEach((restriction) => {
                    
                    const restrictionItem = restrictionItems.find(x => x.id === restriction.restriction_type_id)
                    const categoryId = restriction.restriction_type.name === 'curriculum' ? 
                        curriculumCategories.value.find(x => x.id === restriction.restrictable_id) ? 
                        curriculumCategories.value.find(x => x.id === restriction.restrictable_id).category_id :
                        null :
                        subjects.value.find(x => x.id === restriction.restrictable_id) ? 
                        courses.value.find(x => x.id === subjects.value.find(x => x.id === restriction.restrictable_id).course_id).category_id : null

                    const courseId = restriction.restriction_type.name === 'curriculum' ? 
                        restriction.restrictable_id : 
                        subjects.value.find(x => x.id === restriction.restrictable_id) ? subjects.value.find(x => x.id === restriction.restrictable_id).course_id : null

                    if(restrictionItem && categoryId){

                        const categoryItem = restrictionItems.find(x => x.id === restriction.restriction_type_id).categories.find(x => x.id === categoryId)

                        if(categoryItem){
                            const courseItem = restrictionItems.find(x => x.id === restriction.restriction_type_id)
                                .categories.find(x => x.id === categoryId)
                                .courses.find(x => x.id === courseId)
                            
                            if(courseItem && restriction.restriction_type.name !== 'curriculum'){
                                courseItem.subjects.push(restriction.restrictable_id)
                            }else{
                                restrictionItems.find(x => x.id === restriction.restriction_type_id).categories.find(x => x.id === categoryId).courses.push({
                                    id: courseId,
                                    subjects: restriction.restriction_type.name === 'curriculum' ? [] : restriction.restrictable_id ? [restriction.restrictable_id] : [] 
                                })
                            }
                            
                        }else{
                            restrictionItem.categories.push({
                                id: categoryId,
                                courses:[
                                    {
                                        id: courseId,
                                        subjects: restriction.restrictable_id ? [restriction.restrictable_id] : [] 
                                    }
                                ]
                            })
                        }
                        
                    }else if(restrictionWithCategoryCourseSubject.includes(restriction.restriction_type.name) || restriction.restriction_type.name === 'curriculum'){
                        restrictionItems.push({
                            id: restriction.restriction_type_id,
                            categories:[{
                                id: categoryId,
                                courses: [
                                    {
                                        id: courseId, 
                                        subjects: restriction.restriction_type.name === 'curriculum' ? [] : restriction.restrictable_id ? [restriction.restrictable_id] : [] 
                                    }
                                ]
                            }]
                        })
                    }else{
                        restrictionItems.push({
                            id: restriction.restriction_type_id,
                            categories:[]
                        })

                    }
                })
                
                return {
                    id: account_type.id,
                    restrictions: restrictionItems
                }
                
            })
        })
    }

    async function getCurriculumCategories(){
        await axios.get('/v2/curriculum/get-curriculum-categories?not_parent=1').then(response => curriculumCategories.value = response.data )
    }

    onMounted(async() => {
        const account_type = route.query ? parseInt(route.query.account_type) : 1

        await store.dispatch('toggleLoader')

        restrictionTypes.value = await restrictionTypeOptions()
        accountTypes.value = await accountTypeIdOptions()
        categories.value = await categoryOptions()
        await store.dispatch('getCourses')
        await store.dispatch('getSubjects')
        await getCurriculumCategories()

        data.value = accountTypes.value.map((item) => {
            return {
                id: item.value,
                restrictions:[]
            }
        })

        await getRestrctions()

        selectedRestriction.value = accountTypes.value.find(x => x.value === account_type)
        forceRerender()

        await store.dispatch('toggleLoader')
    })

    watch(() => route.query, (newVal, oldVal) => {
        selectedRestriction.value = accountTypes.value.find(x => x.value === parseInt(newVal.account_type))
        forceRerender()
    })

</script>

<style scoped>
    
    .css-label {
        cursor: pointer;
    }
    .css-checkbox {
        display: none;
    }
    .plus {

    }
    .minus {
        display: none;
    }
    .css-checkbox:checked + .css-label .minus {
        display: flex;
    }
    .css-checkbox:checked + .css-label .plus {
        display: none;
    }
</style>