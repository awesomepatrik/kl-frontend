<template>
     <div class="mb-5 overflow-x-auto scrollbar">
        <table class="border-separate table-layout w-full" cellspacing="0">
            <thead class="bg-white sticky top-0 z-10">
                <tr class="font-semibold text-black">

                    <template v-if="columnHeaders">
                        <td v-for="(column, index) in columnHeaders" class="control-label-bold p-2 gap-2" :key="index">
                            <tr class="flex items-center justify-between gap-2 whitespace-nowrap">
                                {{ column.text }} 
                                <div v-if="column.sort" class="flex flex-col justify-center ">
                                    <a @click.prevent="sortList(column.name, column.sort.asc.dir)" href="#">
                                        <svg :class="column.sort.asc.selected ? 'opacity-100' : 'opacity-50'" class="cursor-pointer" width="10" height="10" viewBox="0 0 8 5" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M7 4L4 1L1 4" stroke="#051222" stroke-linecap="square" stroke-linejoin="round"/>
                                        </svg>
                                    </a>
                                    <a @click.prevent="sortList(column.name, column.sort.desc.dir)" href="#">
                                        <svg :class="column.sort.desc.selected ? 'opacity-100' : 'opacity-50'" class="cursor-pointer" width="10" height="10" viewBox="0 0 8 5" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M1 0.75L4 3.75L7 0.75" stroke="#051222" stroke-linecap="square" stroke-linejoin="round"/>
                                        </svg>
                                    </a>
                                </div>
                            </tr>
                        </td>
                    </template>
                    
                    <slot v-else name="columns"></slot>
                </tr>
            </thead>           
            <tbody>
                <slot name="rows"></slot>
            </tbody>
        </table>

        <div v-if="spinner" class="flex w-full h-32 justify-center items-center">
            <Spinner spinner-color="#1F70D2"/>
        </div>
    </div>

</template>

<script setup>
    import Spinner from '@/components/Spinner.vue'
    import { ref, watch } from 'vue'

    const props = defineProps({
        showSpinner:{
            type: Boolean,
            default: false
        },
        columns: {
            type: Array,
            default: null
        },
        sort: {
            type: Object,
            default: null
        }
    })

    const emit = defineEmits(['onSort'])

    const spinner = ref(props.showSpinner)
    const columnHeaders = ref(props.columns) 

    function sortList(name, dir){
        columnHeaders.value.forEach((item) => {
            if(item.sort){
                item.sort.selected = false
                item.sort.asc.selected = false
                item.sort.desc.selected = false
            } 
        })

        let sort = columnHeaders.value.find(x => x.name === name).sort

        sort.selected = true
        if(dir.toLowerCase() === 'asc') sort.asc.selected = true
        if(dir.toLowerCase() === 'desc') sort.desc.selected = true

        emit('onSort', {sort_by: name, sort_dir: dir})
    }

    watch(() => props.columns, (newVal, oldVal) => {
        columnHeaders.value = newVal
    })

    watch(() => props.sort, (newVal, oldVal) => {
        sortList(newVal.sort_by, newVal.sort_dir)
    })

    watch(() => props.showSpinner, (newVal, oldVal) => {
        spinner.value = newVal
    })
</script>

<style scoped>
    .table-layout {
        border-collapse: separate;
        border-spacing: 0 8px;
    }
</style>