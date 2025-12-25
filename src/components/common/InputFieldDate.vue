<template>
    <div
        class="col-span-1 flex flex-col w-full h-full"
    >
        <label class="control-label tracking-[0.1em]">{{props.label}}</label>
        <div class="flex w-full h-full cursor-text">
            <div 
                class="flex flex-row w-full items-center bg-[#e4ecf0] mt-2 pl-3 rounded border-[1px] border-[#a6bbc7] gap-1"
                @click="(e) => toggleFocusYear(e)"
            >
                <input
                    id="date-year"
                    class="flex w-[35px] bg-[#e4ecf0] focus:outline-none placeholder:text-sm placeholder:font-semibold text-center" 
                    placeholder="yyyy"
                    maxlength="4"
                    v-model="dateYear"
                    type="number"
                    @input="(e) => yearInput(e)"
                    @keydown="(e) => yearKeyPress(e)"
                />
                <span>/</span>
                <input
                    id="date-month"
                    class="flex w-[25px] bg-[#e4ecf0] focus:outline-none placeholder:text-sm placeholder:font-semibold text-center"
                    placeholder="mm"
                    maxlength="2"
                    v-model="dateMonth"
                    type="number"
                    @click="(e) => toggleFocusMonth(e)"
                    @input="(e) => monthInput(e)"
                    @keydown="(e) => monthKeyPress(e)"
                />
                <span>/</span>
                <input
                    id="date-day"
                    class="flex w-[25px] bg-[#e4ecf0] focus:outline-none placeholder:text-sm placeholder:font-semibold text-center"
                    placeholder="dd"
                    maxlength="2"
                    v-model="dateDay"
                    type="number"
                    @click="(e) => toggleFocusDay(e)"
                    @input="(e) => dayInput(e)"
                    @keydown="(e) => dayKeyPress(e)"
                />
            </div>
        </div>
        <span class="text-xs font-headline text-red-500 tracking-wide" v-show="props.errorMessage">{{props.errorMessage}}</span>
    </div>

</template>

<script setup>
    import {computed, watch, ref, onMounted} from 'vue'
    import moment from 'moment'

    const props = defineProps({
        id:String,
        label:String,
        modelValue:{
            type: [Date, String, Object],
            default: null
        },
        errorMessage:{
            type:String,
            default:''
        }
    });

    const emit = defineEmits(['update:modelValue'])

    const fullDate = ref(null)
    const dateYear = ref(null)
    const dateMonth = ref(null)
    const dateDay = ref(null)

    function toggleFocusYear() {
        document.getElementById("date-year").select()
    }

    function toggleFocusMonth(event) {
        event.stopPropagation()
        document.getElementById("date-month").select()
    }

    function toggleFocusDay(event) {
        event.stopPropagation()
        document.getElementById("date-day").select()
    }

    function yearInput(event) {
        if(event.target.value.length == 4) {
            document.getElementById("date-month").select()
        }
    }

    function yearKeyPress(event) {
        if(event.keyCode == 39) {
            document.getElementById("date-month").select()
        }
    }

    function monthInput(event) {
        if(event.target.value.length == 2) {
            document.getElementById("date-day").select()
        }
    }

    function monthKeyPress(event) {
        if(event.keyCode == 37) {
            document.getElementById("date-year").select()
        }

        if(event.keyCode == 39) {
            document.getElementById("date-day").select()
        }
    }

    function dayInput(event) {
        if(event.target.value.length == 2) {
            document.getElementById("date-day").blur()
        }
    }

    function dayKeyPress(event) {
        if(event.keyCode == 37) {
            document.getElementById("date-month").select()
        }
    }

    watch([() => dateYear.value, () => dateMonth.value, () => dateDay.value], () =>{
        if(dateMonth.value >= 13) {
            dateMonth.value = 12
        }

        if(dateDay.value >= 32) {
            dateDay.value = 31
        }

        if(dateYear.value != null && dateMonth.value != null && dateDay.value != null) {
            let tempMonth = dateMonth.value
            let tempDay = dateDay.value

            if(tempMonth.toString().length == 1) {
                tempMonth = '0'+tempMonth
            }

            if(tempDay.toString().length == 1) {
                tempDay = '0'+tempDay
            }

            // moment(fullDate.value, 'YYYY-MM-DD',true).isValid()
            fullDate.value = dateYear.value+'-'+tempMonth+'-'+tempDay
            emit('update:modelValue', fullDate.value)
        }
    })
</script>

<style scoped lang="scss">
    .dp__theme_light {
        --dp-background-color: #E4ECF0;
    }
</style>