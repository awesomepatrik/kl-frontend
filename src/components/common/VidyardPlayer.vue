<template>
    <div @click="render" :id="props.id" :class="classWrapper">
    </div>
</template>

<script setup>
    import { onMounted, ref, watch, computed, onUnmounted } from 'vue'
    import VidyardEmbed from '@vidyard/embed-code'
    import { useStore } from 'vuex'
    import { onBeforeRouteLeave } from 'vue-router'

    const props = defineProps({
        video: {
            type: Object,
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
            default: 'w-full'
        }
    })

    let currentTime = typeof props.video == 'object' ? props.video.progress_seconds ? props.video.progress_seconds : 0 : 0
    let currentPercent = typeof props.video == 'object' ? props.video.progress_percent ? props.video.progress_percent : 0 : 0


    const emit = defineEmits(['onPlay','onPause','onProgress', 'onEnded', 'returnTimeStamp', 'getMetadata'])
    const playerUuidValue = ref(null)
    const playerRendered = ref(false)
    const initialLoadPlayer = ref(true)

    const store = useStore()
    const user = computed(() => store.state.global.user)
    const classWrapper = computed(() => {
        return [
            'cursor-pointer',
            props.class ? props.class : ''
        ]
    })

    function render(){
        if(!playerRendered.value){
            VidyardEmbed.api.renderPlayer({
                uuid: playerUuidValue.value,
                container: document.querySelector('#' + props.id + ''),
                type: 'inline'
            });
            playerRendered.value = true
        }
    }


    VidyardEmbed.api.addReadyListener((data, player) => {
        // initialLoadPlayer.value = true
        
        if(!initialLoadPlayer.value){
            player.seek(props.video.progress_seconds ? parseInt(props.video.progress_seconds) : 0)

            player.on('play', function(e){
                trackProgress(e)
                emit('onPlay', e)
            })

            player.on('pause', function(){
                trackProgress(currentTime)
                emit('onPause')
            })

            player.on('timeupdate', function(e){
                currentTime = e
                currentPercent = (e / props.video.duration).toFixed(2)

                if(currentPercent >= 1){
                    trackProgress(e)
                }

                emit('onProgress', {seconds: currentTime, percent: currentPercent})
            })

            player.on('playerComplete', function(e){
                trackProgress(e)
                emit('onEnded', e)
            })

            emit('getMetadata', {
                duration: player.metadata.length_in_seconds
            })

        }
       
       initialLoadPlayer.value = false
    })

    async function trackProgress(seconds) {
        let progress_percent = seconds / props.video.duration
        
        if(seconds > 0 && progress_percent){
            const form = {
                progress_percent: progress_percent,
                progress_seconds: seconds
            }
            await axios.post('/v2/students/' + user.value.uuid + '/videos/' + props.video.uuid + '/watch-history', form)
            await store.dispatch('getUser')
        }
    }

    onMounted(() => {
        if(typeof props.video == 'object'){
            playerUuidValue.value = props.video.url.split('/')[props.video.url.split('/').length -1]
            playerUuidValue.value = playerUuidValue.value.replace('?','')
        }else{
            playerUuidValue.value = props.video.split('/')[props.video.split('/').length -1]
            playerUuidValue.value = playerUuidValue.value.replace('?','')
        }
        
        render()

        VidyardEmbed.api.addReadyListener((data, player) => {
            player.pause()
        })

        initialLoadPlayer.value = true

    })

    onUnmounted(() => {
        if(typeof props.video == 'object'){
            trackProgress(currentTime)
        }
    })

    onBeforeRouteLeave(() => {
        if(typeof props.video == 'object'){
            trackProgress(currentTime)
        }
    })

    watch(() => props.video, (newVal, oldVal) => {
        playerUuidValue.value = newVal.url.split('/')[newVal.url.split('/').length -1]
        playerUuidValue.value = playerUuidValue.value.replace('?','')
        VidyardEmbed.api.addReadyListener((data, player) => {
            emit('getMetadata', {
                duration: player.metadata.length_in_seconds
            })
        })
    })

    watch(() => props.addTimeStampTrigger, async(newVal, oldVal) => {
        VidyardEmbed.api.addReadyListener((data, player) => {
            emit('returnTimeStamp', {seconds: player.currentTime()})
        })
    })

    watch(() => props.setTimeStamp, (newVal, oldVal) => {
        VidyardEmbed.api.addReadyListener((data, player) => {
            player.seek(newVal)
        })
    })
</script>

