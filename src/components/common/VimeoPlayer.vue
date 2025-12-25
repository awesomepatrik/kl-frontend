<template>
    <div :class="classWrapper" :id="props.id"></div>
</template>

<script>
    import Player from '@vimeo/player'
    import {watch, onMounted, computed, onUnmounted, onDeactivated} from 'vue'
    import { useStore } from 'vuex'
    import { onBeforeRouteLeave, onBeforeRouteUpdate } from 'vue-router'

    export default {
        components: {Player},
        props: {
            video:{
                type: [Object, String],
                default:null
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
        },
        emits: ['onPlay','onPause','loaded','onProgress', 'onEnded', 'returnTimeStamp', 'getMetadata'],
        setup(props, {emit}) {

            const store = useStore()
            const user = computed(() => store.state.global.user)

            const classWrapper = computed(() => {
                return [
                    'vimeo-player',
                    props.class ? props.class : ''
                ]
            })

            let player = null
            let seconds = typeof props.video == 'object' ? props.video.progress_seconds ? props.video.progress_seconds : 0 : 0
            let percent = typeof props.video == 'object' ? props.video.progress_percent ? props.video.progress_percent : 0 : 0

            async function installPlayer(){
                if(typeof props.video == 'object'){
                    if(props.video === null) return
                    else if(props.video.url === null) return

                    player = new Player(props.id, {
                        url: props.video.url,
                        controls: props.controls
                    })

                    player.setCurrentTime(props.video.progress_seconds ? parseInt(props.video.progress_seconds) : 0)

                    player.on('play', function(e){
                        trackProgress(e)
                        emit('onPlay', e)
                    })

                    player.on('pause', function(e){
                        trackProgress(e)
                        emit('onPause', e)
                    })

                    player.on('progress', function(e){
                        seconds = e.seconds
                        percent = (e.seconds / props.video.duration).toFixed(2)

                        if(e.percent >= 1){
                            trackProgress(e)
                        }

                        emit('onProgress', e)
                    })

                    player.on('ended', function(e){
                        trackProgress(e)
                        emit('onEnded', e)
                    })
                   
                } else if(props.video) {
                    player = new Player(props.id, {
                        url: props.video,
                        controls: props.controls
                    })
                }

                emit('getMetadata', {
                    duration: null
                })
            }

            async function trackProgress(data) {
                if(!data) return
                
                const form = {
                    progress_percent: data.percent,
                    progress_seconds: data.seconds
                }
                await axios.post('/v2/students/' + user.value.uuid + '/videos/' + props.video.uuid + '/watch-history', form)
                await store.dispatch('getUser')
            }

            onMounted(async() =>{
                if(props.id !== 'video-player') installPlayer();
            })

            onUnmounted(() => {
                if(typeof props.video == 'object'){
                    let progress_data = {
                        percent: percent,
                        seconds: seconds
                    }
                    trackProgress(progress_data)
                }
            })

            onBeforeRouteLeave(() => {
                if(typeof props.video == 'object'){
                    let progress_data = {
                        percent: percent,
                        seconds: seconds
                    }
                    trackProgress(progress_data)
                }
            })

            watch(() => props.video, async(newVal, oldVal) =>{
                installPlayer()
            })

            watch(() => props.addTimeStampTrigger, async(newVal, oldVal) => {
                player.getCurrentTime().then(function(seconds) {
                    emit('returnTimeStamp', {seconds: seconds})
                }).catch(function(error) {
                });
            })

            watch(() => props.setTimeStamp, (newVal, oldVal) => {
                player.setCurrentTime(newVal)
            })

            return {
                props,
                classWrapper
            }
        },
    }
</script>
