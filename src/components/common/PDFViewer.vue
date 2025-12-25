<!-- <template>
     <div class="flex w-full" id="webviewer" ref="viewer"></div>
</template>

<script>
    import { ref, onMounted, watch, toRef } from "vue";
    import WebViewer from "@pdftron/webviewer";
    export default {
    props: { initialDoc: { type: String } },
    setup(props) {
        const viewer = ref(null);

        function loadPDF(initialDoc){
            const path = `/webviewer`

            WebViewer({ path, initialDoc: initialDoc}, viewer.value).then((instance) => {
                const { documentViewer, annotationManager, Annotations } = instance.Core;
                
                documentViewer.addEventListener("documentLoaded", () => {
                    const rectangleAnnot = new Annotations.RectangleAnnotation({
                        PageNumber: 1,
                        // values are in page coordinates with (0, 0) in the top left
                        X: 100,
                        Y: 150,
                        Width: 200,
                        Height: 50,
                        Author: annotationManager.getCurrentUser(),
                    });
                    annotationManager.addAnnotation(rectangleAnnot);
                    annotationManager.redrawAnnotation(rectangleAnnot);

                   documentViewer.zoomTo(1) // Zoom amount: 150%
                });

                    
            });
        }


        watch(() => props.initialDoc, (newval, oldVal) =>{
            loadPDF(newval) 
        })

        return {
            viewer,
        }
    },
}

</script> -->

<template>
    <div class="flex w-full items-center justify-between border-b border-default-border pb-2" :class="[isFullscreen ? 'fixed max-w-[95%] z-[1]' : '']" id="pdf-template">
        <div class="flex w-full items-center gap-3">
            <button
                @click="currentPage = currentPage > 1 ? currentPage - 1 : 1"
                class="rounded-md border border-btn-blue text-btn-blue p-1 text-xs"
            >
                ◄ Prev
            </button>

            <div class="text-xs">{{ currentPage }} / {{ pages }}</div>

            <button 
                @click="currentPage = currentPage < pages ? currentPage + 1 : pages" 
                class="rounded-md border border-btn-blue text-btn-blue p-1 text-xs"
            >
                Next ►
            </button>
        </div>

        <div class="flex w-full items-center justify-end gap-1">
            <button class="rounded-md border border-btn-blue text-btn-blue p-1 text-xs" @click="scale = scale > 0.25 ? scale - 0.25 : 0.25">
                <svg class="w-4 h-4 text-btn-blue" fill="currentColor" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
                    <path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376c-34.4 25.2-76.8 40-122.7 40C93.1 416 0 322.9 0 208S93.1 0 208 0S416 93.1 416 208zM136 184c-13.3 0-24 10.7-24 24s10.7 24 24 24H280c13.3 0 24-10.7 24-24s-10.7-24-24-24H136z"/>
                </svg>
            </button>

            <div class="text-xs">{{ scale * 100 }}%</div>

            <button class="rounded-md border border-btn-blue text-btn-blue p-1 text-xs" @click="scale = scale < 2 ? scale + 0.25 : 2">
                <svg class="w-4 h-4 text-btn-blue" fill="currentColor" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
                    <path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376c-34.4 25.2-76.8 40-122.7 40C93.1 416 0 322.9 0 208S93.1 0 208 0S416 93.1 416 208zM184 296c0 13.3 10.7 24 24 24s24-10.7 24-24V232h64c13.3 0 24-10.7 24-24s-10.7-24-24-24H232V120c0-13.3-10.7-24-24-24s-24 10.7-24 24v64H120c-13.3 0-24 10.7-24 24s10.7 24 24 24h64v64z"/>
                </svg>
            </button>

            <div v-if="showFullscreenBtn">
                <button v-if="isFullscreen" class="rounded-md border border-btn-blue text-btn-blue p-1 text-xs" @click="exitFullscreen()">
                    <svg class="w-4 h-4 exit-fullscreen-icon text-btn-blue" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" width="24" height="24">
                        <path d="M8.41425 7.00003L8.41425 4.41425L10.4142 4.41425L10.4142 9.41425C10.4142 9.67946 10.3089 9.93382 10.1214 10.1214C9.93382 10.3089 9.67946 10.4142 9.41425 10.4142L4.41425 10.4142L4.41425 8.41425L7.00003 8.41425L3 4.41422L4.41422 3L8.41425 7.00003Z"></path><path d="M17.0097 8.41425L21 4.42398L19.5858 3.00977L15.5858 7.0098L15.5858 4.42401L13.5858 4.42401L13.5858 9.41424C13.5858 9.67946 13.6911 9.93382 13.8787 10.1214C14.0662 10.3089 14.3205 10.4142 14.5858 10.4142L19.5858 10.4142L19.5858 8.41425L17.0097 8.41425Z"></path><path d="M8.41419 17L4.41421 21L3 19.5858L6.99997 15.5858L4.41419 15.5858L4.41419 13.5858L9.41419 13.5858C9.96647 13.5858 10.4142 14.0335 10.4142 14.5858L10.4142 19.5858L8.41419 19.5858L8.41419 17Z"></path><path d="M15.5858 16.9986L19.5855 21L21 19.5861L17.0015 15.5858L19.5813 15.5858L19.5813 13.5858L14.5858 13.5858C14.3206 13.5858 14.0662 13.6912 13.8787 13.8787C13.6912 14.0662 13.5858 14.3206 13.5858 14.5858L13.5858 19.5858L15.5858 19.5858L15.5858 16.9986Z"></path>
                    </svg>
                </button>

                <button v-else class="rounded-md border border-btn-blue text-btn-blue p-1 text-xs" @click="requestFullscreen()">
                    <svg class="w-4 h-4 enter-fullscreen-icon text-btn-blue" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" width="24" height="24">
                        <path d="M16 5L17.5858 5L14.2929 8.29292C13.9024 8.68345 13.9024 9.31661 14.2929 9.70714C14.6834 10.0977 15.3166 10.0977 15.7071 9.70714L19 6.41426V8C19 8.55228 19.4477 9 20 9C20.5523 9 21 8.55228 21 8V4C21 3.73478 20.8946 3.48043 20.7071 3.29289C20.5196 3.10536 20.2652 3 20 3H16C15.4477 3 15 3.44772 15 4C15 4.55228 15.4477 5 16 5ZM5 8.00002V6.4142L8.29292 9.70712C8.68345 10.0976 9.31661 10.0976 9.70714 9.70712C10.0977 9.3166 10.0977 8.68343 9.70714 8.29291L6.41424 5.00001L8 5.00002C8.55228 5.00002 9 4.5523 9 4.00002C9 3.44773 8.55228 3.00002 8 3.00002H4C3.73478 3.00002 3.48043 3.10537 3.29289 3.29291C3.10536 3.48044 3 3.7348 3 4.00002V8.00002C3 8.5523 3.44772 9.00001 4 9.00001C4.55228 9.00001 5 8.5523 5 8.00002ZM8.00002 19H6.4142L9.70712 15.7071C10.0976 15.3166 10.0976 14.6834 9.70712 14.2929C9.3166 13.9024 8.68343 13.9024 8.29291 14.2929L5.00001 17.5858V16C5.00001 15.4477 4.5523 15 4.00001 15C3.44773 15 3.00002 15.4477 3.00002 16L3.00002 20C3.00002 20.2652 3.10537 20.5196 3.29291 20.7071C3.48044 20.8947 3.7348 21 4.00002 21H8.00002C8.5523 21 9.00001 20.5523 9.00001 20C9.00001 19.4477 8.5523 19 8.00002 19ZM19 17.5858V16C19 15.4477 19.4477 15 20 15C20.5523 15 21 15.4477 21 16V20C21 20.2652 20.8946 20.5196 20.7071 20.7071C20.5196 20.8947 20.2652 21 20 21H16C15.4477 21 15 20.5523 15 20C15 19.4477 15.4477 19 16 19H17.5858L14.2929 15.7071C13.9023 15.3166 13.9023 14.6834 14.2929 14.2929C14.6834 13.9024 15.3166 13.9024 15.7071 14.2929L19 17.5858Z"></path>
                    </svg>
                </button>
            </div>
        </div>

    </div>

    <div class="text-center flex items-center justify-center border-b border-default-border pdf-viewer" id="pdfContent">
        <VuePDF :pdf="pdf" :page="currentPage" :scale="scale" @loaded="loadedEvent" />
    </div>
    
</template>

<script>
    import { ref, onMounted, watch, toRef } from "vue";
    import { usePDF, VuePDF } from "@tato30/vue-pdf";


    export default {
        props: { initialDoc: { type: String } },
        components: {VuePDF},
        setup(props) {
            const currentPage = ref(1);
            const scale = ref(1)
            const currentPDF = ref(props.initialDoc)
            let { pdf, pages } = new usePDF(currentPDF.value);
            const showFullscreenBtn = ref(false);
            const elPdfContent = ref(null);
            const isFullscreen = ref(false);
            let elPdfViewer = null;

            watch(() => props.initialDoc, (newVal, oldVal) =>{
                // pdf.usePDF(newVal)
                currentPDF.value = newVal
            })

            const loadedEvent = (event) => {
                showFullscreenBtn.value = true;

                elPdfContent.value = document.querySelector('#pdfContent canvas');
                elPdfContent.value.ondblclick = exitFullscreen;
            }

            const fullscreenChanged = (event) => {
                scale.value = (document.fullscreenElement || document.webkitCurrentFullScreenElement) ? 2 : 1;
                isFullscreen.value = isFullscreen.value ? false : true;
            }

            const exitFullscreen = (event) => {
                if (document.exitFullscreen) { document.exitFullscreen(); }
                else if (document.mozCancelFullScreen) { document.mozCancelFullScreen(); }
                else if (document.webkitExitFullscreen) { document.webkitExitFullscreen(); }
                else if (document.webkitExitFullScreen) { document.webkitExitFullScreen(); }
                else if (document.msExitFullscreen) { document.msExitFullscreen(); }
            }

            const requestFullscreen = () => {
                if (elPdfViewer.requestFullscreen) { elPdfViewer.requestFullscreen(); }
                else if (elPdfViewer.mozRequestFullScreen) { elPdfViewer.mozRequestFullScreen(); }
                else if (elPdfViewer.webkitRequestFullscreen) { elPdfViewer.webkitRequestFullscreen(); }
                else if (elPdfViewer.webkitRequestFullScreen) { elPdfViewer.webkitRequestFullScreen(); }
                else if (elPdfViewer.msRequestFullscreen) { elPdfViewer.msRequestFullscreen(); }
            }

            if (document.addEventListener) {
                document.addEventListener('fullscreenchange', fullscreenChanged, false);
                document.addEventListener('mozfullscreenchange', fullscreenChanged, false);
                document.addEventListener('MSFullscreenChange', fullscreenChanged, false);
                document.addEventListener('webkitfullscreenchange', fullscreenChanged, false);
            }

            onMounted(async() => {
                elPdfViewer = document.getElementById("pdfViewer");
            })

            return {
                pdf,
                pages,
                currentPage,
                scale,
                loadedEvent,
                requestFullscreen,
                exitFullscreen,
                showFullscreenBtn,
                isFullscreen
            }

        },

    }


</script>

<style scoped>
#webviewer {
  height: 100vh;
}

.pdf-viewer span{
    @apply overflow-auto
}

/* Mobile */
@media (max-width: 600px){
    #pdf-template {
        max-width: 90%;
    }
}
</style>