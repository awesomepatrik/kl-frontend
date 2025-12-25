<template>
    <label :for="id" class="inline-flex relative items-center cursor-pointer">
        <input type="checkbox" @change="updateValue"  :id="id" class="sr-only peer" :checked="modelValue">
        <div class="flex items-center w-[63px] h-[30px] bg-gray-200 peer-focus:outline-none peer rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[3px] after:left-[7px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-green-500"
        >
            <div class="flex items-center w-full p-2 text-[13px]" :class="modelValue ? 'justify-start text-white': 'justify-end text-black opacity-50'">{{ modelValue ? 'ON' : 'OFF' }}</div>
        </div>
        <span v-if="label" class="ml-3 control-label tracking-[0.1em] text-gray-900 dark:text-gray-300">{{label}}</span>
    </label>

</template>

<script setup>
    const props = defineProps({
        modelValue:{
            type: [Number, Boolean],
            default: true
        },
        label: String,
        id:String
    })

    const emit = defineEmits(['update:modelValue', 'onChange'])
    const updateValue = (event) => {
        emit('update:modelValue', event.target.checked)
        emit('onChange')
    }
</script>

<style scoped>

</style>