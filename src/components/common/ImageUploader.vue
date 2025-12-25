<template>
    <div :class="wrapper">
        <div class="grid grid-cols-8 xl:grid-cols-12 gap-4 mb-5">
            <div class="col-span-2 xl:col-span-1 shadow rounded relative" v-for="(img, index) in preview" :key="index">
                <button @click="remove(index)" class="absolute right-0 bg-red-700 w-5 h-5 text-center flex items-center justify-center top-0 -mt-2 -mr-2 text-white text-xs rounded-full shadow-md ">
                    x
                </button>
                <img :src="img" class="w-full h-20 rounded-lg" />
            </div>
        </div>
        <div
            @click="showExplorer"
            @drop.prevent="handleDrop"
            @dragenter.prevent @dragover.prevent
            :class="classInput"
        >    
            <div class="flex flex-col h-full justify-center items-center">
                <ImageUpload/>
                <p class="mt-2 control-label text-center">{{ props.label }} or <span class="text-blue-700 border-b border-gray-300">choose file</span></p>
                <input id="inputFile" class="hidden" :accept="accept" type="file" multiple @input="handleChange" />
            </div>
        </div>
    </div>
</template>

<script setup>
    import ImageUpload from '@/components/common/svg/ImageUpload.vue'
    import {ref, computed, watch} from 'vue'

    const props = defineProps({
        modelValue:{
            type:Array,
            default:[]
        },
        preview: {
            type: Array,
            default: []
        },
        label:{
            type: String,
            default: 'Drop your images here'
        },
        wrapperClass: String,
        inputClass: String,
        accept:{
            type: String,
            default: 'image/jpeg, image/png, image/svg'
        },
        multiple: {
            type: Boolean,
            default: true
        },
    })

    const wrapper = computed(() => {
        return [
            'flex flex-col w-full',
            props.wrapperClass
        ]
    });

    const classInput = computed(() => {
        return [
            'relative cursor-pointer border-2 border-dashed border-btn-blue h-64 rounded-lg',
            props.inputClass
        ]
    })

    const files = ref([])

    const emit = defineEmits(['update:modelValue', 'onChange']);
    const preview = computed(() =>{
        return files.value.map(file => typeof file === "object" ? URL.createObjectURL(file): file)
    })

    function showExplorer(){
        document.getElementById("inputFile").click()
    }

    function handleDrop(e){
        const files = [...e.dataTransfer.files]
        emitFiles(files)
    }

    function remove(index){
        files.value = files.value.filter((file,key) => key !== index)
        emit('update:modelValue', files.value)
        emit('onChange', files.value)
    }

    function emitFiles(filesParam = []){
        if(filesParam.length > 0){
            if(props.multiple){
                filesParam.forEach(file => {
                    files.value = [...files.value, file]
                })
            }else{
                files.value = []
                files.value = [...files.value, filesParam[0]]
            }
        
            emit('update:modelValue', files.value)
            emit('onChange', files.value)
        }
    }

    function handleChange(e){
        const files = [...e.currentTarget.files]
        emitFiles(files)
    }

    watch(() => props.modelValue, (newVal, oldVal) => {
        files.value = newVal
    })

</script>

<style scoped>

</style>