<template>
    <div class="flex gap-2">
        <a v-for="item in linksValue" :key="item.id"
            @click.prevent = "selectTag(item)"
            class="px-2 py-1 rounded-lg font-[400] text-[11px] md:text-[13px] text-center cursor-pointer"
            :class="item.selected ? 'bg-btn-blue text-white' : 'bg-white border border-btn-blue text-btn-blue'"
        >
            {{ item.text }}
        </a>
    </div>
</template>

<script setup>
    import { ref, watch } from 'vue'
    
    const props = defineProps({
        links: {
            type: Array,
            default: []
        }
    })
    const emit = defineEmits(['onSelect'])

    const linksValue = ref(props.links)

    function selectTag(item){
        linksValue.value.forEach((item) => {
            item.selected = false
        })
        item.selected = true
        emit('onSelect', item)
    }

    watch(() => props.links, (newVal, oldVal) => {
        linksValue.value = newVal
    })
</script>