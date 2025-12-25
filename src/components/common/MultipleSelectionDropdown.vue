<template>
    <div :class="wrapper">
        <label v-if="props.label" class="control-label tracking-[0.1em] text-black">{{props.label}}</label>
        <div @click="openDropDown =! openDropDown" :class="classInput">
            <span :class="result.length > 0 ? 'opacity-100' :'opacity-50'">{{ result.length > 0 ? result.length + ' selected' : props.placeholder }} </span>
            
            <svg class="transition w-3 h-3 opacity-50" :class="openDropDown ?  'rotate-180' : 'rotate-240'" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512">
                <path d="M201.4 105.4c12.5-12.5 32.8-12.5 45.3 0l192 192c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L224 173.3 54.6 342.6c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3l192-192z"/>
            </svg>
        </div>

        <div v-if="openDropDown" v-click-outside="clickedOutside" class="flex flex-col transition ease-in-out delay-300 absolute flex -bottom-[210px] bg-white overflow-hidden w-full h-[200px] z-50 shadow-lg">
            
            <div class="flex items-center gap-2 control-label p-1"><input type="checkbox" @change="selectAll"/>Select All</div>
            <ul class="p-1 w-full overflow-auto">
                <li v-for="(item,index) in dropDownOptions" 
                    class="flex items-center control-label gap-2 mb-2" :key="index"
                    :class="item.selected ? 'control-label-bold' : 'control-label'"
                >
                    <input :checked="item.selected" @change="selectItem(item)" type="checkbox"/> {{ item.text }}
                </li>
            </ul>
        </div>
    </div>
</template>
<script >
    import { computed, ref, watch } from 'vue'
    import vClickOutside from 'click-outside-vue3'

    export default {
        directives:{
            clickOutside: vClickOutside.directive
        },
        props:{
            modelValue: {
                type: Array,
                default:[]
            },
            options:{
                type: Array,
                default:[
                    {value: '09:00 - 09:50', text: '09:00 - 09:50', selected: false},
                    {value: '10:00 - 10:50', text: '10:00 - 10:50', selected: false},
                    {value: '11:00 - 11:50', text: '11:00 - 11:50', selected: false},
                    {value: '12:00 - 12:50', text: '12:00 - 12:50', selected: false},
                    {value: '14:00 - 14:50', text: '14:00 - 14:50', selected: false},
                    {value: '15:00 - 15:50', text: '15:00 - 15:50', selected: false},
                    {value: '16:00 - 16:50', text: '16:00 - 16:50', selected: false},
                    {value: '17:00 - 17:50', text: '17:00 - 17:50', selected: false},
                    {value: '18:30 - 19:20', text: '18:30 - 19:20', selected: false},
                    {value: '19:30 - 20:20', text: '19:30 - 20:20', selected: false},
                    {value: '20:30 - 21:20', text: '20:30 - 21:20', selected: false},
                ]
            },
            label: {
                type: String,
                default: null
            },
            wrapperClass: {
                type: String,
                default: null
            },
            inputClass: {
                type: String,
                default: null
            },
            errorMessage: {
                type: String,
                default: null
            },
            placeholder: {
                type: String,
                default: 'Choose items'
            }
        },
        emits:['update:modelValue'],
        setup(props, {emit}){
            const openDropDown = ref(false)
            const dropDownOptions = ref(props.options)
            const result = ref([])

            const wrapper = computed(() => {
                return[
                    'flex flex-col w-full space-y-2 relative',
                    props.wrapperClass
                ]
            })

            const classInput = computed(() => {
                const border = props.errorMessage ? ' border border-red-500' : ' border border-default-border'
                const className = props.inputClass ?? 'h-[50px]'
                return 'flex font-semibold text-[11px] md:text-[13px] text-black bg-control-blue w-full rounded-lg items-center justify-between px-2 cursor-pointer relative '+ className + border
            })

            function clickedOutside(){
                openDropDown.value  = false
            }

            function bindValues(){
                result.value = dropDownOptions.value.filter(item => item.selected === true).map((item) => {
                    return item.value
                })

                emit('update:modelValue', result.value)
            }

            function selectAll(e){
                dropDownOptions.value.forEach((item) => {
                    item.selected = e.target.checked
                })

                bindValues()
            }

            function selectItem(item){
                item.selected =! item.selected
                bindValues()
            }

            watch(() => props.modelValue, (newVal, oldVal) => {
                result.value = []
                
                dropDownOptions.value.forEach((item) => {
                    let findObj =  newVal.find(x => x === item.value)

                    if(findObj){
                        item.selected = true
                        result.value.push(item)
                    }
                    else
                        item.selected = false
                })
            })

            watch(()=> props.options, (newVal, oldVal) =>{
                dropDownOptions.value = newVal
            })

            return {
                props,
                openDropDown,
                dropDownOptions,
                wrapper,
                classInput,
                clickedOutside,
                selectAll,
                selectItem,
                result
            }
        }
    }
</script>