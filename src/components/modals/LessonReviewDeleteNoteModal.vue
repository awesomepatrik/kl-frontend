<template>
    <ModalContainer :is-open="modalOpen" :close-click="toggleModal">
        <div class="flex flex-col w-full px-10 items-center p-2">
            <h2 class="text-black text-[20px] font-[600] text-center tracking-[0.1em] mb-5">Delete Note?</h2>
            <div class="flex w-full text-right">
                <ButtonInnerBlue 
                    add-class="h-[40px] w-full lg:w-[72px] px-3 items-center"
                    @click.prevent="deleteNote()"
                    :show-spinner="showSpinner"
                    :class="(showSpinner == true) ? 'button_loading' : ''"
                >
                    <span class="w-full text-center">Delete</span>
                </ButtonInnerBlue>
            </div>
        </div>
    </ModalContainer>
</template>

<script setup>
    import ModalContainer from '@/components/common/ModalContainer.vue'
    import { ref, watch } from 'vue'
    import ButtonInnerBlue from '@/components/common/ButtonInnerBlue.vue'

    const props = defineProps({
        note:{
            type: Object,
            default :{}
        },
        open: {
            type: Boolean,
            default: false
        }
    })

    const emit = defineEmits(['close','saved'])

    const modalOpen = ref(false)
    const showSpinner = ref(false)

    function toggleModal(){
        modalOpen.value =! modalOpen.value
        if(modalOpen.value === false){
            emit('close')
        }
    }

    const deleteNote = async () => {
        showSpinner.value = true;
        await axios.delete('/v2/notes/' + props.note.note_id).then((response) =>{
            toggleModal();
            emit('saved')
            showSpinner.value = false;
        }).catch((error =>{
            showSpinner.value = false;
            // error
        }))
    }

    watch(() => props.open, (newVal, oldVal) => {
        modalOpen.value = newVal
    })
</script>
<style scoped>
    .button_loading {
        font-size: 7px;
    }
</style>