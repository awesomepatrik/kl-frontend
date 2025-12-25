<template>
    <div class="flex flex-col w-full">

        <div class="flex flex-col lg:flex-row w-full justify-between lg:items-center mb-5">
            <h2 class="header-title mb-3 lg:mb-0">Online Study Abroad Course</h2>
            <ButtonInnerBlue add-class="w-full lg:w-[160px] text-center flex" to="teacher_create_course">
                <span class="flex w-full justify-center items-center">Add Course</span>
            </ButtonInnerBlue>
        </div>

        <div class="flex flex-col lg:flex-row w-full lg:space-x-5 space-y-3 lg:space-y-0">
            <div class="w-full border-none space-y-4" v-for="(courseItem,index) in coursesItems" :key="index" >
                <vue-collapsible-panel :expanded="false"
                                       v-for="course in courseItem.courseItem"
                                       :key="course.id"
                                       class="rounded-lg bg-white border border-default-border"
                                       @click.stop="course.edit =! course.edit"
                >
                    <template #title>
                        <div class="flex w-full items-center control-label tracking-[0.1em] text-black" >
                            {{course.name}}
                            <!-- <span class="text-gray-500 control-label tracking-[0.1em] mx-1">({{course.days}} days)</span> -->
                            <router-link v-if="course.edit" :to="{name:'teacher_edit_course', params:{id:course.id} }">

                                <svg width="13" height="12" viewBox="0 0 13 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M7.41859 2.00537L0.808944 8.61549C0.775691 8.64884 0.751681 8.69096 0.740247 8.73622L0.00763095 11.6768C-0.0142837 11.7653 0.011728 11.8594 0.0763286 11.924C0.125208 11.9729 0.191809 12 0.259935 12C0.280802 12 0.302145 11.9974 0.322916 11.9922L3.26348 11.2594C3.30931 11.248 3.35095 11.2241 3.3842 11.1908L9.99442 4.5812L7.41859 2.00537Z" fill="#1F70D2"/>
                                    <path d="M11.632 1.10439L10.8962 0.36863C10.4045 -0.123115 9.54744 -0.122639 9.05626 0.36863L8.155 1.26989L10.7307 3.84563L11.632 2.94436C11.8776 2.69882 12.0129 2.37201 12.0129 2.02442C12.0129 1.67684 11.8776 1.35003 11.632 1.10439Z" fill="#1F70D2"/>
                                </svg>
                            </router-link>
                        </div>

                    </template>
                    <template #content>
                        <div class="flex flex-wrap w-full gap-1">
                            <div v-for="(item,index) in course.tags" :key="index" class="bg-control-blue border border-gray-300 shadow-sm rounded-lg p-1 control-label mb-1">
                                {{item.name.en}}
                            </div>
                        </div>
                    </template>
                </vue-collapsible-panel>
            </div>
        </div>
    </div>
</template>

<script setup>
    import {computed, onMounted, ref} from 'vue'
    import {useStore} from 'vuex'
    import { useRoute, useRouter } from 'vue-router'
    import ButtonInnerBlue from '@/components/common/ButtonInnerBlue.vue'
    import $ from 'jquery'

    const route = useRoute()
    const store = useStore()
    const coursesItems = computed(() => {
        let coursesItems = []
        let courseItems1 = []
        let courseItems2 = []
        let studyVideoCourses = store.state.global.courses

        for (let i=0; i < studyVideoCourses.length; i++){
            if ((i+2)%2 === 0) {
                courseItems1.push(studyVideoCourses[i]);
            }
            else {
                courseItems2.push(studyVideoCourses[i]);
            }
        }

        coursesItems.push({courseItem:courseItems1})
        coursesItems.push({courseItem:courseItems2})

        return coursesItems
    })

    onMounted(async () => {
        await store.dispatch('toggleLoader')
        await store.dispatch('getStudyAbroadCourses')
        await store.dispatch('toggleLoader')
    })


</script>

<style scoped>

</style>