<template>
    <div class="flex items-center justify-center gap-3 mt-7 mb-7">
        <a v-for="(item, index) in ratings"
            :key="index" class="cursor-pointer"
            @click="selectRate(item.rating)"
        >
            <template v-if="item.rating == 1">
                <Bad v-if="item.selected" :color="'#1F70D2'"/>
                <Bad v-else />
            </template>

            <template v-if="item.rating == 2">
                <Okay v-if="item.selected" :color="'#1F70D2'"/>
                <Okay v-else />
            </template>

            <template v-if="item.rating == 3">
                <Good v-if="item.selected" :color="'#1F70D2'"/>
                <Good v-else />
            </template>

            <template v-if="item.rating == 4">
                <Great v-if="item.selected" :color="'#1F70D2'"/>
                <Great v-else />
            </template>

            <template v-if="item.rating == 5">
                <Excellent v-if="item.selected" :color="'#1F70D2'"/>
                <Excellent v-else />
            </template>
        </a>
    </div>
</template>

<script setup>
    import Bad from '@/components/common/svg/ratings/faces/Bad.vue'
    import Okay from '@/components/common/svg/ratings/faces/Okay.vue'
    import Good from '@/components/common/svg/ratings/faces/Good.vue'
    import Great from '@/components/common/svg/ratings/faces/Great.vue'
    import Excellent from '@/components/common/svg/ratings/faces/Excellent.vue'
    import { watch, ref, onMounted } from 'vue'

    const props = defineProps({
        modelValue: {
            type: Number,
            default: 0
        }
    })

    const emit = defineEmits(['update:modelValue', 'submit'])

    const rate = ref(props.modelValue)
    const ratings = ref([
        { rating: 1, selected: false },
        { rating: 2, selected: false },
        { rating: 3, selected: false },
        { rating: 4, selected: false },
        { rating: 5, selected: false }
    ])

    async function shadeStar(){
        ratings.value.forEach((item) => item.selected = false)

        ratings.value.forEach((item) => {
            if(item.rating == rate.value) item.selected = true
        })

        emit('update:modelValue', rate.value)
    }

    async function selectRate(rating){
        rate.value = rating
        await shadeStar()
        emit('submit')
    }

    onMounted(() =>{
        shadeStar()
    })

    watch(() => props.modelValue, (newVal, oldVal) => {
        rate.value = newVal
        shadeStar()
    })

</script>