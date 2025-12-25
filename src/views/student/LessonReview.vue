<template>
     <div class="flex flex-col">
        <h2 class="header-title leading-[27.24px] font-[600] w-full mb-5">復習動画</h2>
        <div :class="!props.removeContainer ? 'content-container' : ''">
            <div class="flex flex-wrap lg:flex-row gap-3 mb-8">
                <div class="flex flex-col lg:flex-row gap-3 mb-8">
                    <DatePicker
                        v-model="refs.date"
                        label="日付: 開始 - 終了"
                        wrapper-class="w-auto lg:min-w-[220px] flex"
                        input-class="h-[40px]"
                        id="date-from"
                        @onChange="changeDate"
                        :range="true"
                        :multi-calendars="true"
                    />
                </div>
                <div class="flex p-10 px-2">
                    <img class="h-3.5 px-1" :src="getImageUrl('warning-sign')"/>
                    <span class="text-xs text-red-400 font-semibold">
                        1コマ目に欠席していた場合はAbsentと表示されます。
                    </span>
                </div>
            </div>

            <div class="flex justify-end items-center mb-3">
                <div class="flex gap-2 rounded-lg border border-default-border justify-center w-24 p-2">
                    <svg @click="refs.listView = true" 
                        class="w-5 h-5 cursor-pointer" 
                        :class="refs.listView ? 'opacity-100 text-btn-blue' : 'opacity-50 text-black'"
                        fill="currentColor" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"
                    >
                        <path d="M80 368H16a16 16 0 0 0-16 16v64a16 16 0 0 0 16 16h64a16 16 0 0 0 16-16v-64a16 16 0 0 0-16-16zm0-320H16A16 16 0 0 0 0 64v64a16 16 0 0 0 16 16h64a16 16 0 0 0 16-16V64a16 16 0 0 0-16-16zm0 160H16a16 16 0 0 0-16 16v64a16 16 0 0 0 16 16h64a16 16 0 0 0 16-16v-64a16 16 0 0 0-16-16zm416 176H176a16 16 0 0 0-16 16v32a16 16 0 0 0 16 16h320a16 16 0 0 0 16-16v-32a16 16 0 0 0-16-16zm0-320H176a16 16 0 0 0-16 16v32a16 16 0 0 0 16 16h320a16 16 0 0 0 16-16V80a16 16 0 0 0-16-16zm0 160H176a16 16 0 0 0-16 16v32a16 16 0 0 0 16 16h320a16 16 0 0 0 16-16v-32a16 16 0 0 0-16-16z"/>
                    </svg>
                    <svg @click="refs.listView = false" 
                        class="w-5 h-5 opacity-50 cursor-pointer"
                        :class="!refs.listView ? 'opacity-100 text-btn-blue' : 'opacity-50 text-black'"
                        fill="currentColor" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
                        <path d="M149.333 56v80c0 13.255-10.745 24-24 24H24c-13.255 0-24-10.745-24-24V56c0-13.255 10.745-24 24-24h101.333c13.255 0 24 10.745 24 24zm181.334 240v-80c0-13.255-10.745-24-24-24H205.333c-13.255 0-24 10.745-24 24v80c0 13.255 10.745 24 24 24h101.333c13.256 0 24.001-10.745 24.001-24zm32-240v80c0 13.255 10.745 24 24 24H488c13.255 0 24-10.745 24-24V56c0-13.255-10.745-24-24-24H386.667c-13.255 0-24 10.745-24 24zm-32 80V56c0-13.255-10.745-24-24-24H205.333c-13.255 0-24 10.745-24 24v80c0 13.255 10.745 24 24 24h101.333c13.256 0 24.001-10.745 24.001-24zm-205.334 56H24c-13.255 0-24 10.745-24 24v80c0 13.255 10.745 24 24 24h101.333c13.255 0 24-10.745 24-24v-80c0-13.255-10.745-24-24-24zM0 376v80c0 13.255 10.745 24 24 24h101.333c13.255 0 24-10.745 24-24v-80c0-13.255-10.745-24-24-24H24c-13.255 0-24 10.745-24 24zm386.667-56H488c13.255 0 24-10.745 24-24v-80c0-13.255-10.745-24-24-24H386.667c-13.255 0-24 10.745-24 24v80c0 13.255 10.745 24 24 24zm0 160H488c13.255 0 24-10.745 24-24v-80c0-13.255-10.745-24-24-24H386.667c-13.255 0-24 10.745-24 24v80c0 13.255 10.745 24 24 24zM181.333 376v80c0 13.255 10.745 24 24 24h101.333c13.255 0 24-10.745 24-24v-80c0-13.255-10.745-24-24-24H205.333c-13.255 0-24 10.745-24 24z"/>
                    </svg>
                </div>
               
            </div>
              
            <div class="w-full">
                 <!--List View-->
                <div v-if="refs.listView" class="overflow-hidden overflow-x-auto mb-5 flex flex-col w-full">
                    <TableLayout class="border-separate lesson-table w-full" cellspacing="0" :show-spinner="refs.showSpinner">
                        <template #columns>
                            <td class="control-label-bold px-2">Title</td>
                            <td class="control-label-bold px-2">Date</td>
                            <td class="control-label-bold px-2">Subjects</td>
                            <td class="control-label-bold px-2">Attendance</td>
                            <td class="control-label-bold px-2 flex  justify-start lg:justify-center">Actions</td>
                        </template>

                        <template #rows>
                            <tr class="border border-gray-300 shadow-sm" v-for="(item, index) in refs.reviewList.data" :key="index">
                                <td class="control-label p-2 border-t border-b border-l border-default-border w-4/12">
                                    {{item.title}}
                                </td>
                                <td class="control-label p-2 border-t border-b border-default-border  w-1/12">
                                    {{item.date}}
                                </td>
                                <td class="control-label p-2 border-t border-b border-default-border w-4/12">
                                    <div class="flex flex-wrap w-full gap-2 ">
                                        <div v-for="(tag,index) in item.tags" :key="index" class="flex items-center justify-center border border-gray-300 bg-gray-200 rounded-lg w-[109px] p-1 text-center">
                                            {{tag}}
                                        </div>
                                    </div>
                                </td>
                                <td class="control-label p-2 border-t border-b border-default-border w-1/12">
                                    <div class="flex rounded-lg p-1 items-center justify-center h-auto" :class="item.attended === 0 ? 'bg-red-100 text-red-500' : 'bg-green-100 text-green-600'">
                                        {{item.attended === 0 ? 'Absent' : 'Attended'}}
                                    </div>
                                </td>
                                <td class="control-label p-2 border-t border-r border-b border-default-border w-2/12">
                                    <div class="flex space-x-2 justify-end">
                                        <ButtonInnerBlue add-class="h-[30px] w-[120px] font-normal" @click="goToDetails(item)">Review</ButtonInnerBlue>
                                    </div>
                                </td>
                            </tr>
                        </template>
                    </TableLayout>

                    <div v-if="!refs.showSpinner && refs.reviewList.data.length === 0" class="flex w-full justify-center items-center h-32 control-label-bold">
                        -No Results Found -
                    </div>
                </div>
            

                <!--Grid View -->
                <div v-else-if="!refs.listView" class="grid grid-cols-3 md:grid-cols-6 lg:grid-cols-9 xl:grid-cols-12 gap-6 w-full ">
                    <div v-for="video in refs.reviewList.data" :key="video.id" class="col-span-3 rounded-md flex flex-col justify-between p-2 shadow-md gap-6" 
                        :class="[{'bg-pink-100 border-l-[6px] border-red-500' : video.attended === 0},
                                {'bg-green-100 border-l-[6px] border-green-500' : video.attended === 1}
                                ]"
                    >
                        <div class="flex w-full justify-between items-start">
                            <div class="flex w-9/12 flex-col">
                                <h2 class="text-lg font-semibold text-black tracking-wide">{{ video.course }}</h2>
                                <div class="flex flex-wrap mt-1">
                                    <div v-for="(tag, index) in video.tags" :key="index" class="rounded-lg border border-default-border p-1 text-[10px] text-black font-semibold">{{tag}}</div>
                                </div>
                            </div>
                            
                            <div class="w-3/12">
                                <span class="text-[12px] font-normal text-black tracking-wide">{{ video.date }}</span>
                            </div>
                        </div>

                        <div class="flex w-full justify-between items-center">
                            <!-- <div class="flex gap-1">
                                <input type="checkbox" :checked="video.understand"/> <span class="font-normal text-black text-xs tracking-wide">I understand!</span>
                            </div> -->
                            <router-link :to="{name:'lesson_review_details', params:{uuid: video.uuid}}" class="font-semibold text-xs cursor-pointer tracking-wider"
                                :class="[{'text-red-500' : video.attended === 0},
                                        {'text-green-500' : video.attended === 1}
                                        ]"
                            >
                                VIEW
                            </router-link>
                        </div>
                    </div>

                    <div v-if="!refs.showSpinner && refs.reviewList.data.length === 0" class="flex w-full justify-center items-center h-32 control-label-bold">
                        -No Results Found -
                    </div>
                </div>
            </div>

            <Pagination :pagination="refs.reviewList.pagination" @paginate="paginate" v-if="refs.reviewList.data.length > 0"/>
        </div>
    </div>
</template>
<script setup>
    import { ref, computed, reactive, onMounted, watch } from 'vue'
    import { useStore } from 'vuex'
    import { useRoute, useRouter , onBeforeRouteUpdate } from 'vue-router'
    import DatePicker from '@/components/common/DatePicker.vue'
    import ButtonInnerBlue from '@/components/common/ButtonInnerBlue.vue'
    import Spinner from '@/components/Spinner.vue'
    import Pagination from '@/components/common/Pagination.vue'
    import TableLayout from '@/components/common/TableLayout.vue'
    import moment from 'moment'


    const store = useStore()
    const route = useRoute()
    const router = useRouter()

    const props = defineProps({
        removeContainer: {
            type: Boolean,
            default: false
        }
    })

    const computedProps = reactive({
        user: computed(() => store.state.global.user)
    })

    const refs = ref({
        form:{
            is_review_video: 1,
            from: null,
            to: null,
            order_by: 'date',
            order_dir: 'DESC',
            student_uuid: computedProps.user.uuid,
            paginate: 1,
            items_per_page: 20
        },
        reviewList: {
			data:[],
			pagination:{}
		},
        listView: true,
        showSpinner: false,
        date: []
    })

    async function changeDate(dates){
        let queryParam = {}

        if(dates){
            if(dates[0]) queryParam.from = moment(dates[0]).format('YYYY-MM-DD')
            if(dates[1]) queryParam.to = moment(dates[1]).format('YYYY-MM-DD') 
        }else{
            delete queryParam.from 
            delete queryParam.to
            refs.value.form.from = null
            refs.value.form.to = null
        }
        
        router.push({
            name: 'lesson_review',
            query: queryParam
        })
    }

    async function getReviewList(url = null){
        refs.value.reviewList.data = []
        refs.value.showSpinner = true
        await axios.get(url ? url : '/v2/videos', {params:refs.value.form}).then( (response) => {
            refs.value.reviewList.pagination = response.data.videos
            refs.value.reviewList.data = response.data.videos.data.map( (item) => {
                return {
                    id: item.id,
                    uuid: item.uuid,
                    course: item.videoable.name,
                    tags: item.tags.map( (x) => x.name.en ? x.name.en : x.name.ja),
                    attended: item.students.find(x => x.id === computedProps.user.id).pivot.attended,
                    date: moment(item.date).format('YYYY-MM-DD'),
                    understand: false,
                    title: item.title
                }
            }) 
        })
        refs.value.showSpinner = false
    }

    function goToDetails(item){
        router.push({
            name: 'lesson_review_details',
            params: {
                uuid: item.uuid
            }
        })
    }

    async function loadData(routeParam){
        refs.value.date = []
        if(routeParam.from){
            refs.value.form.from = routeParam.from
            refs.value.date.push(routeParam.from)
        }

        if(routeParam.to){
            refs.value.form.to = routeParam.to
            refs.value.date.push(routeParam.to)
        }

        await getReviewList()
    }

    function paginate(e) {
		getReviewList(e.url)
	}

    function getImageUrl(name) {
        return new URL(`../../assets/${name}.svg`, import.meta.url).href
    }

    watch(() => route.query, (newVal, oldVal)=>{
        if(route.name === 'lesson_review') loadData(newVal)
    })

    onMounted(async () =>{
        loadData(route.query)
    })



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