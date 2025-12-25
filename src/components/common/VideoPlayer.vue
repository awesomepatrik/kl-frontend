<template>
    <VimeoPlayer
        v-if="(urlValue && urlValue.includes('vimeo')) && renderComponent"
        :video="videoValue"
        :id="idValue"
        :autoplay="autoplayValue"
        :controls="controlsValue"
        :add-time-stamp-trigger="addTimeStampTriggerValue"
        :set-time-stamp="setTimeStampValue"
        :class="classValue"
        @onPlay="onPlay"
        @onPause="onPause"
        @onProgress="onProgress"
        @onEnded="onEnded"
        @returnTimeStamp="returnTimeStamp"
        @getMetadata="getMetadata"
    />

    <VidyardPlayer
        v-else-if="(urlValue && urlValue.includes('vidyard')) && renderComponent"
        :video="videoValue"
        :id="idValue"
        :autoplay="autoplayValue"
        :controls="controlsValue"
        :add-time-stamp-trigger="addTimeStampTriggerValue"
        :set-time-stamp="setTimeStampValue"
        :class="classValue"
        @onPlay="onPlay"
        @onPause="onPause"
        @onProgress="onProgress"
        @onEnded="onEnded"
        @returnTimeStamp="returnTimeStamp"
        @getMetadata="getMetadata"
    />
</template>

<script setup>
    import VimeoPlayer from '@/components/common/VimeoPlayer.vue'
    import VidyardPlayer from '@/components/common/VidyardPlayer.vue'
    import { onMounted, ref, watch, nextTick } from 'vue'

    const props = defineProps({
        video:{
            type: [String, Object],
            default: null
        },
        id: {
            type: String,
            default:'video-player'
        },
        autoplay: {
            type: Boolean,
            default: false
        },
        controls: {
            type: Boolean,
            default: true
        },
        addTimeStampTrigger: {
            type: Boolean,
            default: false
        },
        setTimeStamp: {
            type: Number,
            default: 0
        },
        class: {
            type: String,
            default: null
        }
    })
    const emit = defineEmits(['onPlay','onPause','onProgress', 'onEnded', 'returnTimeStamp', 'getMetadata'])

    const urlValue = ref(null)
    const videoValue = ref(props.video)
    const idValue = ref(props.id)
    const classValue = ref(props.class)
    const autoplayValue = ref(props.autoplay)
    const controlsValue = ref(props.controls)
    const addTimeStampTriggerValue = ref(props.addTimeStampTrigger)
    const setTimeStampValue = ref(props.setTimeStamp)
    const renderComponent = ref(true)

    function onPlay(e){
        emit('onPlay', e)
    }

    function onPause(e){
        emit('onPause', e)
    }

    function onProgress(e){
        emit('onProgress', e)
    }

    function onEnded(e){
        emit('onEnded', e)
    }

    function returnTimeStamp(e){
        emit('returnTimeStamp', e)
    }

    function getMetadata(e){
        emit('getMetadata', e)
    }

    async function forceRerenderComponent(){
        renderComponent.value = false
        await nextTick()
        renderComponent.value = true
    }

    onMounted(async() => {
        if(typeof props.video == 'object')
            urlValue.value = props.video.url
        else
            urlValue.value = props.video
        
        idValue.value = props.id
        autoplayValue.value = props.autoplay
        controlsValue.value = props.controls
        addTimeStampTriggerValue.value = props.addTimeStampTrigger
        setTimeStampValue.value = props.setTimeStamp
        await forceRerenderComponent()
    })

    watch(() => props.video, (newVal, oldVal) => {
        if(typeof props.video == 'object')
            urlValue.value = props.video.url
        else
            urlValue.value = props.video

        videoValue.value = newVal
        forceRerenderComponent()
    })

    watch(() => props.class, (newVal, oldVal) => {
        classValue.value = newVal
    })

    watch(() => props.id, (newVal, oldVal) => {
        idValue.value = newVal
        forceRerenderComponent()
    })

    watch(() => props.autoplay, (newVal, oldVal) => {
        autoplayValue.value = newVal
        forceRerenderComponent()
    })

    watch(() => props.controls, (newVal, oldVal) => {
        controlsValue.value = newVal
        forceRerenderComponent()
    })

    watch(() => props.addTimeStampTrigger, (newVal, oldVal) => {
        addTimeStampTriggerValue.value = 
        forceRerenderComponent()
    })

    watch(() => props.setTimeStamp, (newVal, oldVal) => {
        setTimeStampValue.value = newVal
        forceRerenderComponent()
    })
    
</script>