<template>
    <div class="flex flex-wrap items-center lg:justify-center gap-1">
        <template v-if="!props.disabled">
            <a v-for="(item, index) in ratings"
                :key="index" class="cursor-pointer"
                @click="selectRate(item.rating)"
            >
                <StarYellow v-if="item.selected"/>
                <StarWhite v-else/>
            </a>
        </template>
        <template v-else>
            <a v-for="(item, index) in ratings"
                :key="index" class="cursor-pointer"
            >
                <StarYellow v-if="item.selected"/>
                <StarWhite v-else/>
            </a>
        </template>
       
    </div>
</template>

<script setup>
    import StarWhite from '@/components/common/svg/ratings/StarWhite.vue'
    import StarYellow from '@/components/common/svg/ratings/StarYellow.vue'
    import { watch, ref, onMounted } from 'vue'

    const props = defineProps({
        modelValue: {
            type: Number,
            default: 0
        },
        totalRate: {
            type: Number,
            default: 5
        },
        disabled: {
            type: Boolean,
            default: false
        }
    })

    const emit = defineEmits(['update:modelValue'])

    const rate = ref(props.modelValue)
    const totalRateValue = ref(props.totalRate)
    const ratings = ref([])


    function shadeStar(){
        ratings.value.forEach((item) => item.selected = false)

        ratings.value.forEach((item) => {
            if(item.rating <= rate.value) item.selected = true
        })

        emit('update:modelValue', rate.value)
    }

    function selectRate(rating){
        rate.value = rating
        shadeStar()
    }

    function getTotalRate(number){
        let results = []

        for(let i = 1; i <= number; i++){
            results.push({ rating: i, selected: false },)    
        }

        return results;
    }
    
    onMounted(() =>{
        ratings.value = getTotalRate(totalRateValue.value)
        shadeStar()
    })

    watch(() => props.modelValue, (newVal, oldVal) => {
        rate.value = newVal
        shadeStar()
    })

    watch(() => props.totalRate, (newVal, oldval) => {
        ratings.value = getTotalRate(newVal)
    })

</script>