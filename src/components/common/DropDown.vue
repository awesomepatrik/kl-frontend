<template>
    <div :class="wrapper">
        <label v-if="props.label" class="control-label tracking-[0.1em] text-black" >{{props.label}}</label>
        <v-select
            v-model="modelValueFinal" 
            :class="classInput" 
            :options="optionFinal" 
            label="text"
            :reduce="optionFinal => optionFinal.value"
            @option:selected="setSelected"
            :multiple="props.multiple"
            :id="props.id"
            :placeholder="props.placeholder ? props.placeholder : props.label"
            :disabled="props.disabled"
        >
        </v-select>
        <span class="text-xs font-headline text-red-500 tracking-wide" v-if="props.errorMessage">{{props.errorMessage}}</span>
    </div>

</template>

<script setup>
    import {computed, watch, ref, onMounted} from 'vue'
    import $ from 'jquery'
    
    const props = defineProps({
        options:{
            type:Array,
            default:[]
        },
        modelValue:{
            type:[String, Number, Array],
            default:''
        },
        wrapperClass:{
            type:String,
            default:''
        },
        inputClass:{
            type:String,
            default: ''
        },
        label:{
            type:String,
            default:''
        },
        errorMessage:{
            type:String,
            default:''
        },
        multiple: {
            type: Boolean,
            default: false
        },
        id: {
            type: String,
            default: null
        },
        placeholder: {
            type: String,
            default: null
        },
        disabled: {
            type: Boolean,
            default: false
        }
    })

    const wrapper = computed(()=>{
        return [
            'flex flex-col  space-y-2',
            props.wrapperClass
        ]
    })

    const classInput = computed(() =>{
        const border = props.errorMessage ? ' border border-red-500' : ' border border-default-border'
        const className = props.inputClass ? props.inputClass : 'h-[50px]'
        return 'w-full control-label-bold tracking-[0.1em] rounded-md shadow-sm style-chooser ' + className +  border
    })

    const modelValueFinal = ref(props.modelValue)
    const optionFinal = ref(props.options)
    const dataContainer = ref([])

    const emit = defineEmits(['update:modelValue','onChange'])

    function setSelected(value){
        if(props.multiple){
            emit('update:modelValue', value)
        }else{
            emit('update:modelValue', value.value)
        }
        
        emit('onChange', value.value)
    }

    watch(()=> props.modelValue, (newVal, oldVal) =>{
        modelValueFinal.value = newVal
    })

    watch(()=> props.options, (newVal, oldVal) =>{
        optionFinal.value = newVal
    })

    onMounted(() =>{
        $('#'+props.id + ' .vs__dropdown-toggle  .vs__actions .vs__clear').click(function(){
            if(!props.multiple){
                emit('onChange', null)
                emit('update:modelValue', null)
            }
        })
    })


</script>

<style scoped>
</style>