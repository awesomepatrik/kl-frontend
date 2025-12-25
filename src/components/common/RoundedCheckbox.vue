<template>
    <div :class="wrapperClass">
        <input type="checkbox" @change="updateValue" :id="id" class="rounded-full border accent-gray-50 bg-white" :checked="modelValue"/>
        <span :class="labelClass">{{label}}</span>
    </div>

</template>

<script setup>
    import {computed} from 'vue'
    const props = defineProps({
        modelValue:{
            type:Boolean,
            default:false
        },
        label: String,
        id:String,
        addClass:String
    })

    const emit = defineEmits(['update:modelValue', 'onChange'])

    const wrapperClass = computed(() =>{
        let toAppend
        if(props.modelValue )
            toAppend = 'bg-btn-blue'
        else
            toAppend = 'border border-gray-300'

        return [
            'flex items-center rounded-xl p-1.5 space-x-2',
            toAppend,
            props.addClass
        ]
    })
    const labelClass = computed(() =>{
        if(props.modelValue )
            return 'text-[13px] font-[400] text-white'
        else
            return 'control-label'
    })

    const updateValue = (event) => {
        emit('update:modelValue', event.target.checked)
        emit('onChange', event.target.checked)
    }


</script>

<style scoped>

</style>