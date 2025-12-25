<template>
    <div :class="wrapper">
        <label v-if="props.label" :for="id" :class="classLabel" >{{props.label}}</label>
        <textarea 
            :rows="props.rows" 
            :class="classInput"
            :id="props.id"  :value="modelValue"
            :placeholder="props.placeholder !== '' ? props.placeholder : props.label"
            :name="props.name ? props.name : props.id"
            @input="updateValue"
            :disabled="props.disabled"
        ></textarea>
        <span class="text-xs font-headline text-red-500 tracking-wide" v-if="props.errorMessage">{{props.errorMessage}}</span>
    </div>
</template>

<script setup>
    import {computed} from 'vue'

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
        labelClass:{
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
        rows: {
            type: Number,
            default: 6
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
    })

    const classInput = computed(() =>{
        const border = props.errorMessage ? ' border border-red-500' : ' border border-default-border'
        const className = props.inputClass ? props.inputClass : 'h-full';
        return 'bg-control-blue p-2 text-[11px] md:text-[13px] tracking-[0.1em] font-semibold rounded-lg shadow-sm resize-none text-black ' + className + border
    })

    const classLabel = computed(() =>{
        return [
            'control-label tracking-[0.1em]',
            props.labelClass
        ]
    })

    const emit = defineEmits(['update:modelValue'])
    const updateValue = (event) => {
        emit('update:modelValue', event.target.value)
    }
</script>

<style scoped>

</style>