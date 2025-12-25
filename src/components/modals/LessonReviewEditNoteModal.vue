<template>
    <ModalContainer :is-open="modalOpen" :close-click="toggleModal">
        <div class="flex flex-col w-full px-10 items-center p-2">
            <div class="flex w-full">
                <div class="flex w-full text-left pb-1">
                    <span 
                        class="tracking-wide text-blue-600 pl-1 pr-1"
                        style="background-color: #1F70D21A; font-size: 11px;"
                        v-if="note.timestamp"
                    >
                        <a
                            href="#"
                            @click.prevent="setTimeStamp(note.timestamp)"
                        >
                            {{ formatTimeStamp(note.timestamp) }}
                        </a>
                    </span>
                </div>
                <div class="flex w-full text-right pb-1">
                    <span 
                        class="text-xs w-full tracking-wide text-blue-600"
                        v-if="note.timestamp"
                    >
                        <a 
                            href="#"
                            @click.prevent="removeTimeStamp()"
                        >
                            Remove timestamp
                        </a>
                    </span>
                    <span 
                        class="text-xs w-full tracking-wide text-blue-600"
                        v-else
                    >
                        <a 
                            href="#"
                            @click.prevent="addTimeStamp()"
                        >
                            Add timestamp
                        </a>
                    </span>
                </div>
            </div>
            <div class="flex w-full justify-center items-center pb-2 control-label-bold">
                <TextArea id="note-body" v-model="note.body"/>
            </div>
            <div class="flex w-full text-right">
                <ButtonInnerBlue 
                    add-class="h-[40px] w-full lg:w-[72px] px-3 items-center"
                    @click.prevent="editNote()"
                    :show-spinner="showSpinner"
                    :class="(showSpinner == true) ? 'button_loading' : ''"
                >
                    <span class="w-full text-center">Save</span>
                </ButtonInnerBlue>
            </div>
        </div>
    </ModalContainer>
</template>

<script setup>
    import ModalContainer from '@/components/common/ModalContainer.vue'
    import { ref, watch} from 'vue'
    import TextArea from '@/components/common/TextArea.vue'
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

    const emit = defineEmits(['close','saved', 'addTimeStamp'])
    
    const modalOpen = ref(false)
    const showSpinner = ref(false)

    function toggleModal(){
        modalOpen.value =! modalOpen.value
        if(modalOpen.value === false){
            emit('close')
        }
    }

    const formatTimeStamp = (seconds) => {
        return new Date(seconds * 1000).toISOString().slice(11, 19);
    }

    const removeTimeStamp = () => {
        props.note.timestamp = null;
        console.log('yooo ', props.note);
    }

    const addTimeStamp = () => {
        emit('addTimeStamp');
    }

    const editNote = async () => {
        showSpinner.value = true;
        await axios.put('/v2/notes/' + props.note.note_id, props.note).then((response) =>{
            toggleModal();
            emit('saved')
            showSpinner.value = false;
        }).catch((error =>{
            showSpinner.value = false;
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