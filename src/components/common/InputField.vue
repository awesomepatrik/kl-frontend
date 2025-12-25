<template>
    <div :class="wrapper">
        <label v-if="props.label" :for="id" class="control-label tracking-[0.1em]">{{props.label}}</label>
        <input
            v-model="modelValueFinal"
            :class="classInput"
            :id="props.id" 
            :type="props.type" 
            :placeholder="props.placeholder !== '' ? props.placeholder : props.label"
            :name="props.name ? props.name : props.id"
            :disabled="props.disabled"
            @input="updateValue"
        />
        <span class="text-xs font-headline text-red-500 tracking-wide" v-if="props.errorMessage">{{props.errorMessage}}</span>
    </div>
</template>

<script setup>
    import {computed, onMounted, ref, watch} from 'vue'
    import { creditCardNumberFormat } from '../../helpers/formats'

    const props = defineProps({
        id:String,
        label:String,
        modelValue:[Number,String],
        type:{
            type:String,
            default: 'text'
        },
        wrapperClass:String,
        inputClass:{
            type:String,
            default: ''
        },
        errorMessage:{
            type:String,
            default:''
        },
        placeholder:{
            type:String,
            default:''
        },
        name:{
            type:String,
            default:''
        },
        maxLength:{
            type: Number,
            default: null
        },
        isCreditCard: {
            type: Boolean,
            default: false
        },
        disabled: {
            type: Boolean,
            default: false
        }
    });

    const wrapper = computed(() => {
        return[
            'flex flex-col w-full space-y-2',
            props.wrapperClass
        ]
    });

    const classInput = computed(() =>{
        const border = props.errorMessage ? ' border border-red-500' : ' border border-default-border'
        const className = props.inputClass ? props.inputClass : 'h-[50px]';
        return 'w-full bg-control-blue font-semibold text-[11px] md:text-[13px] tracking-[0.1em] p-2 rounded-md shadow-sm text-black ' + className + border
    })

    const emit = defineEmits(['update:modelValue', 'onChange'])

    function eliminateCharactersExcludingSpace(value){
        let result = ''
        for(let char of value){
            if(/^(?=.*\d)[\d ]+$/.test(char)) result = result + char
        }
        return result
    }

    const updateValue = (event) => {
        
        if(props.isCreditCard){
            event.target.value = eliminateCharactersExcludingSpace(event.target.value)
            event.target.value = creditCardNumberFormat(event.target.value)
        }
        
        if(props.maxLength){
            if(event.target.value.length > props.maxLength){
                event.target.value = event.target.value.substr(0, props.maxLength)
            }
        }
            
        emit('update:modelValue', event.target.value)
        emit('onChange', event.target.value)
       
    }

    const modelValueFinal = ref(props.modelValue)
  
    watch(()=> props.modelValue, (newVal, oldVal) =>{
        modelValueFinal.value = newVal
    })

</script>

<style scoped>
</style>