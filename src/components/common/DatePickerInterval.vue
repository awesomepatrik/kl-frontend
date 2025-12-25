<template>
    <div :class="wrapper">
        <button @click="previousResult" class="text-sm text-gray-400 bg-gray-200 p-2 rounded-full" :disabled="disabledValue">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
        </button>

        <span class="font-[600] text-[12px] md:text-[14px] text-center">
            {{ rangeText }} 
        </span>

        <button @click="nextResult" class="text-sm text-gray-400 bg-gray-200 p-2 rounded-full" :disabled="disabledValue">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7" />
            </svg>
        </button>
    </div>
</template>

<script setup>
    import { computed, onMounted, ref, watch } from 'vue'
    import moment from 'moment';

    const props = defineProps({
        modelValue: {
            type: Object,
            default: null
        },
        type: {
            type: Number,
            default: 1 //1: Weekly, 2:Monthly, 3:Yearly, 4:Daily
        },
        wrapperClass: {
            type: Object,
            default: null
        },
        disabled: {
            type: Boolean,
            default: false
        }
    })

    const wrapper = computed(() => {
        return [
            'flex items-center justify-between lg:justify-center gap-2',
            props.wrapperClass
        ]
    })

   
    const emit = defineEmits(['update:modelValue','onChange'])

    const typeValue = ref(props.type)
    const range = ref(props.modelValue)
    const rangeText = ref('')
    const disabledValue = ref(props.disabled)

    function initializeRangeValues(){
        if(range.value){
            switch(typeValue.value){
                case 1:
                    range.value.from = moment(range.value.from ? range.value.from : new Date()).startOf('week').format('MM/DD/YYYY').toString()
                    range.value.to = moment(range.value.to ? range.value.to : new Date()).endOf('week').format('MM/DD/YYYY').toString()
                    break
                case 2:
                    range.value.from = moment(range.value.from ? range.value.from : new Date()).startOf('month').format('MM/DD/YYYY').toString()
                    range.value.to = moment(range.value.to ? range.value.to : new Date()).endOf('month').format('MM/DD/YYYY').toString()
                    break
                case 3:
                    range.value.from = moment(range.value.from ? range.value.from : new Date()).startOf('year').format('MM/DD/YYYY').toString()
                    range.value.to = moment(range.value.to ? range.value.to : new Date()).endOf('year').format('MM/DD/YYYY').toString()
                    break
                case 4:
                    range.value.from = moment(range.value.from).format('MM/DD/YYYY').toString()
                    range.value.to = moment(range.value.from).format('MM/DD/YYYY').toString()
                    break
                default :
                    range.value.from = moment(range.value.from ? range.value.from : new Date()).startOf('week').format('MM/DD/YYYY').toString()
                    range.value.to = moment(range.value.to ? range.value.to : new Date()).endOf('week').format('MM/DD/YYYY').toString()
                    break
            }
            emit('update:modelValue', range.value)
            getRangeText()
        }
        
    }

    function nextResult(){
        switch(typeValue.value){
            case 1:
                range.value.from = moment(range.value.from, "MM/DD/YYYY").startOf('week').add(7, 'days').format('MM/DD/YYYY').toString()
                range.value.to = moment(range.value.to, "MM/DD/YYYY").endOf('week').add(7, 'days').format('MM/DD/YYYY').toString()
                break
            case 2:
                range.value.from = moment(range.value.from, "MM/DD/YYYY").startOf('month').add(1, 'month').format('MM/DD/YYYY').toString()
                range.value.to = moment(range.value.to, "MM/DD/YYYY").startOf('month').add(1, 'month').endOf('month').format('MM/DD/YYYY').toString()
                break
            case 3:
                range.value.from = moment(range.value.from, "MM/DD/YYYY").startOf('year').add(1, 'year').format('MM/DD/YYYY').toString()
                range.value.to = moment(range.value.to, "MM/DD/YYYY").endOf('year').add(1, 'year').format('MM/DD/YYYY').toString()
            case 4:
                range.value.from = moment(range.value.from, "MM/DD/YYYY").add(1, 'days').format('MM/DD/YYYY').toString()
                range.value.to = moment(range.value.to, "MM/DD/YYYY").add(1, 'days').format('MM/DD/YYYY').toString()
                break
        }
        getRangeText()
        emit('onChange', range.value)
        emit('update:modelValue', range.value)
    }

    function previousResult(){
        switch(typeValue.value){
            case 1:
                range.value.from = moment(range.value.from, "MM/DD/YYYY").startOf('week').add(-7, 'days').format('MM/DD/YYYY')
                range.value.to = moment(range.value.to, "MM/DD/YYYY").endOf('week').add(-7, 'days').format('MM/DD/YYYY')
                break
            case 2:
                range.value.from = moment(range.value.from, "MM/DD/YYYY").startOf('month').add(-1, 'month').format('MM/DD/YYYY')
                range.value.to = moment(range.value.to, "MM/DD/YYYY").startOf('month').add(-1, 'month').endOf('month').format('MM/DD/YYYY')
                break
            case 3:
                range.value.from = moment(range.value.from, "MM/DD/YYYY").startOf('year').add(-1, 'year').format('MM/DD/YYYY')
                range.value.to = moment(range.value.to, "MM/DD/YYYY").endOf('year').add(-1, 'year').format('MM/DD/YYYY')
            case 4:
                range.value.from = moment(range.value.from, "MM/DD/YYYY").add(-1, 'days').format('MM/DD/YYYY')
                range.value.to = moment(range.value.to, "MM/DD/YYYY").add(-1, 'days').format('MM/DD/YYYY')
                break
        }
        getRangeText()
        emit('onChange', range.value)
        emit('update:modelValue', range.value)
    }

    function getRangeText(){
        switch(typeValue.value){
            case 1 :
                rangeText.value = range.value.from + ' ~ ' + range.value.to
                break;
            case 2 :
                rangeText.value =  moment(range.value.from).format('YYYY/M')
                break;
            case 3 :
                rangeText.value =  'Jan - Dec ' +  moment(range.value.from).format('yyy')
                break
            case 4 :
                rangeText.value =  moment(new Date()).format('YYYY-MM-DD') === moment(range.value.from).format('YYYY-MM-DD') ? 'Today, ' + moment(range.value.from).format('DD MMMM YYYY') : moment(range.value.from).format('DD MMMM YYYY')
                break;
            default :
                rangeText.value =  range.value.from + ' ~ ' + range.value.to
        }
    }

    onMounted(() =>{
        typeValue.value = parseInt(props.type)
        initializeRangeValues()
        
    })

    watch(() => props.type, (newVal, oldVal) => {
        typeValue.value = parseInt(newVal)
        initializeRangeValues()
    })

    watch(() => props.modelValue, (newVal, oldVal) => {
        range.value = newVal
        initializeRangeValues()
    })

    watch(() => props.disabled, (newVal, oldVal) => {
        disabledValue.value = newVal
    })
</script>