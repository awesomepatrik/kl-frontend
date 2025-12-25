<template>
    <div class="flex flex-col min-h-[500px]">
        <div class="flex flex-col lg:flex-row lg:items-center justify-between mb-4 gap-4">
            <TagLinks :links="links" @onSelect="onSelectTag"/>

            <template v-if="role === 'admin'">
                <ButtonInnerBlue to="admin_add_event" add-class="lg:w-[150px] h-[40px]"> Add Event </ButtonInnerBlue>
            </template>
            
            <template v-else>
                <StudentEventFilter v-model="filters" @onChange="filterChange"/>
            </template>
        </div>

        <div v-if="showSpinner" class="flex justify-center items-center w-full h-[400px]">
            <Spinner spinner-color="#1F70D2"/>
        </div>

        <div v-else-if="!showSpinner && events.length === 0" class="flex justify-center items-center w-full h-[400px] control-label-bold">
            - No results found -
        </div>

        <div v-else class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            <template v-for="item in events" :key="item.id">
                <EventCard :event="item"/>
            </template>
        </div>
    </div>
</template>

<script setup>
    import EventCard from '@/components/common/cards/EventCard.vue'
    import TagLinks from '@/components/common/TagLinks.vue'
    import StudentEventFilter from '@/components/common/filters/StudentEventFilter.vue'
    import ButtonInnerBlue from '@/components/common/ButtonInnerBlue.vue'
    import Spinner from '@/components/Spinner.vue'
    import { ref, computed, onMounted, watch } from 'vue'
    import { useStore } from 'vuex'
    import { useRoute, useRouter } from 'vue-router'

    const store = useStore()
    const route = useRoute()
    const router = useRouter()

    const role = computed(() => store.state.global.role)

    const links = ref([])
    const events = ref([])
    const filters = ref({
        category: null,
        prefecture_id: null,
        event_date: null
    })
    const showSpinner = ref(false)
    

    function getQueryParams(){
        let queryParams = {}

        Object.keys(filters.value).forEach((key) => {
            if(filters.value[key])
                queryParams[key] = filters.value[key]
        })

        return queryParams
    }

    async function getEvents(){
        showSpinner.value = true
        await axios.get('/v2/events', {params: route.query}).then((response) => {
            events.value = response.data.events
        }).catch((error) => {
            showSpinner.value = false
        })
        showSpinner.value = false
    }

    function onSelectTag(e){
        let queryParams = getQueryParams()
        queryParams.group_by = e.id
        queryParams[e.params.key] = e.params.value

        router.push({
            name: role.value === 'student' ? role.value + '_events2' : role.value + '_events',
            query: queryParams
        })
    }

    function filterChange(e){
        let queryParams = getQueryParams()

        if(route.query.group_by){
            let link = links.value.find(x => x.id === parseInt(route.query.group_by))
            queryParams.group_by = link.id
            queryParams[link.params.key] = link.params.value
        }

        router.push({
            name: role.value + '_events2',
            query: queryParams
        })
    }

    function loadData(newRoute){
        let params = {}

        if(newRoute.category)
            params.category = parseInt(newRoute.category)
        else
            params.category = null

        if(newRoute.location)
            params.location = newRoute.location
        else
            params.location = null
        
        if(newRoute.event_date)
            params.event_date = newRoute.event_date
        else
            params.event_date = null

        filters.value = params

        getEvents()   
    }

    onMounted(() => {

        if(role.value === 'admin'){
            links.value = [
                {
                    id: 1,
                    text: 'Upcoming Events',
                    params: {
                        key: 'past',
                        value: 0
                    },
                    selected: true
                },
                {
                    id: 2,
                    text: 'Past Events',
                    params: {
                        key: 'past',
                        value: 1
                    },
                    selected: false
                },
            ]  
        }else{
            links.value = [
                {
                    id: 1,
                    text: 'My Events',
                    params: {
                        key: 'reserved',
                        value: 1
                    },
                    selected: false
                },
                {
                    id: 2,
                    text: 'Upcoming Events',
                    params: {
                        key: 'past',
                        value: 0
                    },
                    selected: true
                },
                {
                    id: 3,
                    text: 'Starred Events',
                    params: {
                        key: 'bookmarked',
                        value: 1
                    },
                    selected: false
                },
                {
                    id: 4,
                    text: 'Past Events',
                    params: {
                        key: 'past',
                        value: 1
                    },
                    selected: false
                },
            ]
        }

        if(route.query.group_by){
            links.value.forEach((item) => {
                item.selected = false
            })
            
            links.value.find(x => x.id === parseInt(route.query.group_by)).selected = true
        }
       
        loadData(route.query)
    })

    watch(() => route.query, (newVal, oldVal) =>  {
       loadData(newVal)
    })

</script>

<style scoped>

</style>