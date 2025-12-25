<template>
    <ul v-if="isSidebarReady && routeLinks.length > 0" class="flex flex-col h-auto p-6" >
       <template v-for="(link,index) in routeLinks" :key="index">
           <div class="flex flex-col" v-if="link.sub_links">

               <!-- Links without sub links with route-->
               <div v-if="(link.sub_links.length <= 0 && link.route_name) && checkLinkRestriction(link.route_name)" @click="select(link)" class="flex items-center w-full" >
                   <li :class="link.selected ? active_link : default_link">
                       <img :src="getImageUrl(link.icon)"/>
                       <span class="ml-2">{{link.name}}</span>
                   </li>
                </div>
               <!--End-->

               <!--Links with sub links-->
               <li v-else-if="link.sub_links.length > 0 && link.sub_links" class="flex flex-col list-none rounded-md text-gray-400 h-full" >
                   <div v-if="checkParentRestriction(link)" :class="default_link" @click="collapse(link)">
                        <div class="flex items-center w-full">
                            <img :src="getImageUrl(link.icon)"/>
                            <span class="ml-2">{{link.name}}</span>
                        </div>
                       
                       <svg xmlns="http://www.w3.org/2000/svg" :class="{'rotate-90' : link.collapse}" class="h-5 w-5 dropdown-menu" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1">
                           <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7" />
                       </svg>
                   </div>

                   <ul class="flex flex-col ml-4 dropdown-menu font-normal" :class="link.collapse ? 'h-full' : 'h-0 overflow-hidden'">
                       <template v-for="(sub_link,index) in link.sub_links" :key="index">
                           
                           <!--nested -->
                           <li v-if="sub_link.sub_links" class="flex flex-col list-none rounded-md text-gray-400" >
                                <template v-if="sub_link.sub_links.length > 0">
                                    <div class="flex w-full justify-between items-center" :class="default_link" @click="collapse(sub_link)">
                                            <div class="flex items-center">
                                                <img v-if="sub_link.locked" src="../../../../assets/lock1.png" class="w-4 h-4" alt="Lock">
                                                <span class="ml-2" :class="sub_link.locked ? 'opacity-50' : ''">{{sub_link.name}}</span>
                                            </div>
                                            <svg xmlns="http://www.w3.org/2000/svg" :class="{'rotate-90' : sub_link.collapse}" class="h-5 w-5 dropdown-menu" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1">
                                            <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7" />
                                        </svg>
                                    </div>
                                    <ul class="flex flex-col ml-7 dropdown-menu font-normal border-l border-gray-800  mr-1" :class="sub_link.collapse ? 'h-full' : 'h-0 overflow-hidden'">
                                        <template v-for="(item,index) in sub_link.sub_links" :key="index">
                                            <div v-if="checkLinkRestriction(item)" @click="select(item)">
                                                <li class="text-[12px] font-[400] flex gap-1 w-full items-center px-3 mb-3 rounded-md"
                                                    :class="[{'text-blue-600 cursor-pointer' : item.selected}, {'hover:text-white cursor-pointer' : !item.selected}, {'opacity-50': item.locked}]"      
                                                >
                                                    <img v-if="(item.locked && !sub_link.locked) && user.email !== 'demo-english-innovations@mail.com'" src="../../../../assets/lock1.png" class="w-4 h-4" alt="Lock">
                                                    {{item.name}}
                                                </li>
                                            </div>
                                            <li v-else-if="checkLinkRestriction(sub_link)" @click="select(item)" class="text-[12px] font-[400] flex gap-1 w-full items-center px-3 mb-3 rounded-md"
                                                :class="[{'text-blue-600 cursor-pointer' : item.selected}, {'hover:text-white cursor-pointer' : !item.selected}, {'opacity-50': item.locked}]" 
                                            >
                                                <img v-if="(item.locked && !sub_link.locked) && user.email !== 'demo-english-innovations@mail.com'" src="../../../../assets/lock1.png" class="w-4 h-4" alt="Lock">
                                                {{item.name}}
                                            </li>
                                        </template>
                                    </ul>
                                </template>
                           </li>
                           <!-- end nested-->
                           <div v-else-if="sub_link.route_name && checkLinkRestriction(sub_link)" @click="select(sub_link)">
                               <li class="text-[12px] font-[400] flex w-full cursor-pointer items-center mb-2 px-3 py-1 rounded-md gap-1" 
                                    :class="[{ 'text-blue-600' : sub_link.selected }, {'hover:text-white' : !sub_link.selected }, {'opacity-50' : sub_link.locked }]"
                                >
                                    <img v-if="sub_link.locked && user.email !== 'demo-english-innovations@mail.com'" src="../../../../assets/lock1.png" class="w-4 h-4" alt="Lock">
                                   {{sub_link.name}}
                               </li>
                            </div>
                           <li v-else-if="checkLinkRestriction(sub_link)" @click="select(sub_link)" 
                                class="text-[12px] font-[400] flex w-full cursor-pointer items-center mb-2 px-3 py-1 rounded-md gap-1"
                                :class="[{ 'text-blue-600' : sub_link.selected }, {'hover:text-white' : !sub_link.selected }, {'opacity-50' : sub_link.locked }]"
                            >
                                <img v-if="sub_link.locked && user.email !== 'demo-english-innovations@mail.com'" src="../../../../assets/lock1.png" class="w-4 h-4" alt="Lock">
                                {{sub_link.name}}
                           </li>
                       </template>
                   </ul>
               </li>
               <!--End-->

               <li v-else-if="checkLinkRestriction(link)" @click="select(link)" :class="route.name === link.selected ? active_link : default_link">
                    <img v-if="link.locked" src="../../../../assets/lock1.png" class="w-4 h-4" alt="Lock">
                    <img v-else :src="getImageUrl(link.icon)"/>
                    <span class="ml-2" :class="link.locked ? 'opacity-50' : ''">{{link.name}}</span>
               </li>
           </div>

           
           <div v-else class="flex flex-col h-auto" >
               <div v-if="link.route_name && checkLinkRestriction(link)"  class="items-center w-full">
                   <li @click="select(link)" :class="link.selected ? active_link : default_link">
                        <img v-if="link.locked" src="../../../../assets/lock1.png" class="w-4 h-4" alt="Lock">
                        <img v-else :src="getImageUrl(link.icon)"/>
                        <span class="ml-2" :class="link.locked ? 'opacity-50' : ''">{{link.name}}</span>
                   </li>
                </div>
               <li v-else-if="checkLinkRestriction(link)" @click="select(link)" :class="link.selected ? active_link : default_link">
                    <img v-if="link.locked" src="../../../../assets/lock1.png" class="w-4 h-4" alt="Lock">
                    <img v-else :src="getImageUrl(link.icon)"/>
                    <span class="ml-2" :class="link.locked ? 'opacity-50' : ''">{{link.name}}</span>
               </li>
           </div>
       </template>
   </ul>
   
   <div v-else  class="flex h-full items-center justify-center">
        <Spinner class="text-white"/>
    </div>
    
    <div class="flex h-full"></div>
</template>

<script setup>
    import {ref, watch, computed} from 'vue'
    import { useRoute, useRouter } from 'vue-router'
    import Spinner from '@/components/Spinner.vue'
    import { useStore } from 'vuex'
    import { trial } from '@/enums/account-types'
   
    const props = defineProps({
        links: {
            type: Array,
            default: []
        }
    })

    const route = useRoute()
    const router = useRouter()
    const store = useStore()

    const isSidebarReady = computed(() => store.state.global.isSidebarReady)
    const user = computed(() => store.state.global.user)

    const routeLinks = ref([])
    const link_style = 'flex w-full cursor-pointer items-center mb-1 px-3 py-2 rounded-md text-[14px] font-[400] tracking-[0.1em]'
    const default_link = link_style + ' text-gray-400 hover:text-white hover:bg-blue-600'
    const active_link = link_style + ' text-gray-100 bg-blue-700'
    const previousSelectedItem = ref({})

    function collapse(item){
        item.collapse =! item.collapse
    }

    function select(item){
        const routes = router.getRoutes()
        const restriction = routes.find(x => x.name === item.route_name).meta.restriction

        if(item.locked && user.value.email !== 'demo-english-innovations@mail.com'){
            if(item.route_name === 'video_learning')
                store.dispatch('setUpgradePlan', {
                    open: true,
                    type: 'study video'
                })
            else if (item.route_name === 'curriculum_list')
                store.dispatch('setUpgradePlan', {
                    open: true,
                    type: null
                })
            else
                store.dispatch('setUpgradePlan', {
                    open: true,
                    type: restriction
                })
        }else{
            const routeParam = {
                name: item.route_name
            }

            if(item.hasOwnProperty('params')) routeParam.params = item.params
            if(previousSelectedItem.value) previousSelectedItem.value.selected = false
            item.selected = true
            previousSelectedItem.value = item

            router.push(routeParam)
        }
    }

    function getImageUrl(name) {
        return new URL(`../../../../assets/${name}.svg`, import.meta.url).href
    }

    function checkParentRestriction(link){
        let counter = 0
        link.sub_links.forEach((item) => {
            if(checkLinkRestriction(item)) counter = counter + 1
        })

        if(counter > 0)
            return true
        else
            return false
    }

    function checkLinkRestriction(item){
        const trial_exemptions = ['online lesson', 'mentoring', 'curriculum']

        if(item.route_name){
            const routes = router.getRoutes()
            const restriction = routes.find(x => x.name === item.route_name).meta.restriction

            if(restriction){
                if(user.value.restrictions.find(x => x.name === restriction))
                    return true
                else if(user.value.account_type_id === trial && trial_exemptions.includes(restriction)){
                    item.locked = true
                    return true
                }else
                    return false
            }else
                return true
        }else
            return true
    }

    function navigateSideBar(){
        if(previousSelectedItem.value) previousSelectedItem.value.selected = false
        
        routeLinks.value.forEach((item) =>{
            checkLink(item)
            
            //check if has sublink
            if(item.sub_links){
                let found =  false //flag found selection

                //loop through each sublink items
                item.sub_links.forEach((subLink, index) => {

                    //check if sub link item has sublinks
                    if(subLink.sub_links){
                        let currentArray = subLink.sub_links
                        if(!found){

                            //check navigation sub item link
                            checkLink(subLink)

                            //inifinite loop for recursive data
                            currentArray.forEach((sublinkNested) =>{
                                if(found) return // skip if already found

                                while(true){
                                    currentArray = sublinkNested.sub_links
                                    if(sublinkNested.hasOwnProperty('sub_links')){
                                        currentArray.forEach((sublinkNestedLoop) =>{
                                            checkLink(sublinkNestedLoop)
                                        })
                                    }else{
                                        found = checkLink(sublinkNested)
                                        break;

                                    }
                                }
                            })
                            // end inifinite loop for recursive data
                        }
                    }else{
                        checkLink(subLink)
                    }
                })
            }else{
                checkLink(item)
            }
        })
    }

    function checkLink(link){
        let foundSelection = false
        if(route.meta.hasOwnProperty('parent')){
            if(route.meta.parent === link.route_name){
                if(link.hasOwnProperty('collapse')){
                    link.collapse = true
                }   
            }
            if(route.name === link.route_name){
                link.selected = true
                if(link.hasOwnProperty('collapse')){
                    link.collapse = true
                }
                previousSelectedItem.value = link
                foundSelection = true
            }

        }else if (link.hasOwnProperty('params')){
            let found = false
            Object.keys(link.params).forEach(linkParam =>{
                Object.keys(route.params).forEach(routeParam =>{
                    if(found) return
                    if(route.params[routeParam] === link.params[linkParam]){

                        link.selected = true
                        if(link.hasOwnProperty('collapse')){
                            link.collapse = true
                        }
                        previousSelectedItem.value = link
                        found = true;
                        foundSelection = true
                    }
                })
            })
        }else{
            if(route.name === link.route_name){
                link.selected = true
                if(link.hasOwnProperty('collapse')){
                    link.collapse = true
                }
                previousSelectedItem.value = link

                foundSelection = true
            }
        } 

        return foundSelection
    }
    
    watch(() => props.links, async (newVal, oldVal) =>{
        routeLinks.value = newVal
        navigateSideBar()
    })

    watch(() => route.name, (newVal, oldVal)=>{
        if(previousSelectedItem.value) previousSelectedItem.value.selected = false
        navigateSideBar()
    })
</script>

<style scoped>
    .scrollbar::-webkit-scrollbar {
        width: 5px;
        height: 20px;
    }

    .scrollbar::-webkit-scrollbar-track {
        /* background: #f7f4ed; */
        background-color: rgb(17 24 39 )
    }

    .scrollbar::-webkit-scrollbar-thumb {
        @apply bg-blue-500;
        border-radius: 10px;
    }

    .scrollbar::-webkit-scrollbar-thumb:hover {
        /* background: #c0a0b9; */
        background: white;
    }
</style>