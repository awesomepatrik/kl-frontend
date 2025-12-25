<template>
    <label :for="id" class="inline-flex relative items-center mb-5 cursor-pointer">
        <input type="checkbox" @change="updateValue"  :id="id" class="sr-only peer" :checked="modelValue">
        <div class="w-9 h-5 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
        <span class="ml-3 control-label tracking-[0.1em] text-gray-900 dark:text-gray-300">{{label}}</span>
    </label>

</template>

<script setup>
    const prop = defineProps({
        modelValue:Boolean,
        label: String,
        id:String
    })

    const emit = defineEmits(['update:modelValue'])
    const updateValue = (event) => {
        console.log(event.target.checked);
        emit('update:modelValue', event.target.checked)
    }
</script>

<style scoped>

</style>