<template>
    <div :class="wrapper">

        <!--current item entries -->
        <div class="flex flex-col w-full gap-2" >
            <label v-if="props.label" :for="props.id" class="control-label tracking-[0.1em]">{{props.label}}</label>

            <div class="flex justify-between gap-1 items-start bg-control-blue rounded-md shadow-sm w-full focus:outline-none cursor-pointer"
                :class="props.errorMessage ? 'border border-red-500': 'border border-default-border'" 
            >

                <div @click="focusField" class="flex w-8/12 lg:w-10/12 flex-wrap space-x-1">
                    <div v-for="(item,index) in itemEntries" :key="index" class="bg-control-blue flex items-center border border-gray-300 p-1 shadow-lg rounded-lg control-label mt-[0.3rem] mb-2" :class="[{'ml-2 mt-2': index === 0}]">
                        {{ selectionItems.length > 0 ? item.text : item }}
                        <svg @click.stop="removeItemEntry(item)" class="cursor-pointer" width="15" height="16" viewBox="0 0 15 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M10.8492 4.53418L3.77818 11.6052" stroke="#D64545" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                            <path d="M3.7782 4.53418L10.8493 11.6052" stroke="#D64545" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>
                    </div>  
                    
                    <template v-if="selectionItems.length > 0">
                        <input v-model="itemEntry" :placeholder="props.placeholder ? props.placeholder : props.label" :id="props.id" name="subject" type="text"
                            :class="classInput"
                            @input="filterSelection"
                        />
                    </template>

                    <template v-else>
                        <input v-model="itemEntry" :placeholder="props.placeholder ? props.placeholder : props.label" :id="props.id" name="subject" type="text"
                            :class="classInput"
                            @keyup.enter="addEntry"
                        />
                    </template>
                </div>
                
                <div class="flex w-4/12 lg:w-2/12">
                    <ButtonInnerBlue @click.stop="addEntries" 
                        add-class="h-[40px] mt-[0.3rem] w-full mr-1 text-[11px] "
                        :show-spinner="selectionItems.length > 0 ? false : true"
                    >
                        {{props.addButtonText}}
                    </ButtonInnerBlue>
                </div>
            </div>
            <span class="text-xs font-headline text-red-500 tracking-wide" v-if="props.errorMessage">{{props.errorMessage}}</span>
            
        </div>

        <!-- dropdown selection -->
        <div class="relative w-full" :class="props.errorMessage ? '-mt-7': '-mt-1'" v-if="showSelection" >
            <div class="absolute flex flex-col w-full z-10 bg-white border border-default-border shadow-lg rounded-b-lg h-auto max-h-56 overflow-y-auto" v-click-outside="closeSelection" >
                <div v-if="filteredSelectionItems.length > 0">
                    <div class="flex w-full hover:bg-blue-500 hover:text-white control-label-bold p-2 cursor-pointer" 
                        v-for="(item, index) in filteredSelectionItems" :key="index"
                        @click="selectItem(item)"
                    >
                        {{item.text}}
                    </div>
                </div>

                <div  v-else class="flex h-full w-full justify-center items-center text-black control-label-bold p-5">
                    - No search result found -
                </div>
                
            </div>
        </div>

        <!-- selected item entries -->
        <div v-if="items.length > 0" class="flex flex-wrap items-center w-full gap-1 mt-3">
            <div v-for="(item,index) in items" :key="index"
                class="bg-control-blue flex border border-gray-300 shadow-sm rounded-lg p-1 control-label mb-1 text-black gap-2"
            >
                {{ selectionItems.length > 0 ? item.text : item }} 
                <div class="flex items-center gap-1">
                    <input type="checkbox" @change="checkItem(item)" class="rounded-full border accent-blue-50 bg-white" :checked="item.checked"/> <span class="control-label"> {{props.checkBoxText}} </span>
                </div>
                
                
                <svg @click="removeItemEntries(item), removeCode=2" class="cursor-pointer" width="15" height="16" viewBox="0 0 15 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M10.8492 4.53418L3.77818 11.6052" stroke="#D64545" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                    <path d="M3.7782 4.53418L10.8493 11.6052" stroke="#D64545" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
            </div>
        </div>
    </div>
   
</template>

<script>

    import  { ref, watch, computed, onMounted } from 'vue'
    import { useStore } from 'vuex'
    import vClickOutside from 'click-outside-vue3'
    import ButtonInnerBlue from '@/components/common/ButtonInnerBlue.vue'
    import $ from 'jquery'

    
    export default {
        directives:{
            clickOutside: vClickOutside.directive
        },
        components: {ButtonInnerBlue},
        props:{
            wrapperClass: {
                type: String,
                default: null
            },
            inputClass: {
                type: String,
                default: null
            },
            modelValue: {
                type: [Array, Object],
                default: []
            },
            selectionItems: {
                type: Array,
                default: []
            },
            label: {
                type: String,
                default: null
            },
            id: {
                type: String,
                default: null
            },
            placeholder: {
                type: String,
                default: null
            },
            errorMessage: {
                type: String,
                default: null
            },
            addButtonText: {
                type: String,
                default: 'Add'
            },
            checkBoxText: {
                type: String,
                default: null
            }
        },
        emits: ['update:modelValue'],
        setup(props, {emit}){
            const store = useStore()

            const itemEntry = ref(null)
            const itemEntries = ref([])
            const items = ref([])
            const selectionItems = ref(props.selectionItems)
            const filteredSelectionItems = ref(props.selectionItems)
            const checkedResults = ref({})
            const showSelection = ref(false)

            const wrapper = computed(() => {
                return[
                    'flex flex-col w-full',
                    props.wrapperClass
                ]
            });

            const classInput = computed(() =>{
                return [
                    'w-32 bg-control-blue font-semibold text-[11px] md:text-[13px] h-[50px] tracking-[0.1em] p-2 rounded-md text-black focus:outline-none',
                    props.inputClass
                ]
            })

            function focusField(){
                $('#' + props.id).focus()
                filterSelection()
                if(selectionItems.value.length > 0) showSelection.value = true
            }

            function checkItemIfExists(value){
                let result = false

                if(selectionItems.value.length > 0){
                    result = itemEntries.value.find((e) =>  e.text.toUpperCase() === value.toUpperCase()) ? true : false

                    if(result) return result

                    result = items.value.find((e) => e.text.toUpperCase() === value.toUpperCase()) ? true : false
                }else{
                    result = itemEntries.value.find((e) => e.toUpperCase() === value.toUpperCase()) ? true : false

                    if(result) return result

                    result = items.value.filter((e) => e.toUpperCase() === value.toUpperCase()).length ? true : false
                }
                
                return result
            }

            function addEntry(){
                let item = itemEntry.value.trim()

                if(checkItemIfExists(item)){
                    store.dispatch('showToaster',{
                        open:true,
                        type:'error',
                        message:'Item already added!'
                    })
                }else{
                    itemEntries.value.push(item)
                    itemEntry.value = ''
                }
            }

            function removeItemEntry(item){
                if(selectionItems.value.length > 0)
                    itemEntries.value = itemEntries.value.filter((entry, key) => entry.value !== item.value)
                else
                    itemEntries.value = itemEntries.value.filter((entry, key) => entry !== item)
            }

            function addEntries(){
                itemEntries.value.forEach(function(item){
                    item.checked = 0
                    items.value.push(item)
                })
                itemEntries.value = []

                if(selectionItems.value.length > 0){
                    items.value.forEach((item) =>{
                        checkedResults.value[item.value] = item.checked
                    })
                    emit('update:modelValue', checkedResults.value)
                }else{
                    items.value.forEach((item) =>{
                        checkedResults.value[item] = item.checked
                    })
                    emit('update:modelValue', checkedResults.value)
                } 
            }

            function removeItemEntries(item){
                checkedResults.value = {}

                if(selectionItems.value.length > 0){
                    items.value = items.value.filter((entry, key) => entry.value !== item.value)
                    items.value.forEach((item) =>{
                        checkedResults.value[item.value] = item.checked
                    })
                    emit('update:modelValue', checkedResults.value)

                }else{
                    items.value = items.value.filter((entry, key) => entry !== item)
                    items.value.forEach((item) =>{
                        checkedResults.value[item] = item.checked
                    })
                    emit('update:modelValue', checkedResults.value)
                }
            }

            function checkItem(item){
                
                Object.keys(checkedResults.value).forEach((checkItem) =>{
                    if(checkItem === item.value){
                        checkedResults.value[checkItem] = checkedResults.value[checkItem] === 0 ? 1 : 0
                    }
                })

                console.log(checkedResults.value)
                emit('update:modelValue', checkedResults.value)
            }

            function filterSelection(){
                if(itemEntry.value)
                    filteredSelectionItems.value = selectionItems.value.filter(x => x.text.toUpperCase().includes(itemEntry.value.toUpperCase()))
                else
                    filteredSelectionItems.value = selectionItems.value
            }

            function selectItem(item){
                if(checkItemIfExists(item.text)){
                    store.dispatch('showToaster',{
                        open:true,
                        type:'error',
                        message:'Item already added!'
                    })
                }else{
                    itemEntries.value.push(item)
                    itemEntry.value = ''
                }
                showSelection.value = false
            }

            function closeSelection(){
                showSelection.value = false
            }

            function bindValues(){
                Object.keys(props.modelValue).forEach((item) => {
                    const findObj = selectionItems.value.length > 0 ? selectionItems.value.find(x => x.value === item) : item
                    findObj.checked = props.modelValue[item]
                    checkedResults.value[item] = props.modelValue[item]
                    if(findObj) items.value.push(findObj)
                })
            }

            onMounted(() =>{
                bindValues()
            })

            watch(() => props.selectionItems, (newVal, oldVal) => {
                filteredSelectionItems.value = newVal
                selectionItems.value = newVal
                bindValues()
            })

            return {
                wrapper,
                classInput,
                itemEntry,
                itemEntries,
                items,
                selectionItems,
                showSelection,
                addEntry,
                removeItemEntry,
                addEntries,
                removeItemEntries,
                filterSelection,
                selectItem,
                props,
                focusField,
                closeSelection,
                filteredSelectionItems,
                checkItem
            }
        }
    }
</script>