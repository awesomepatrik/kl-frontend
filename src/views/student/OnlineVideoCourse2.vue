<template>
<Breadcrumb/>
<div class="mb-8">
	<VideoMain/>
</div>
<div class="grid grid-cols-1 gap-6">
    <div class="w-full p-8 bg-white rounded-lg border border-gray-200 shadow-md">
        <VideoListControl/>
    </div>
</div>
</template>

<script setup>
import { useStore } from 'vuex'
import { ref, computed, watch, onMounted } from 'vue'
import Breadcrumb from '@/components/layouts/dashboard/Breadcrumb.vue'
import VideoMain from '@/components/for-students/online-video-course/VideoMain.vue'
import VideoListControl from '@/components/for-students/online-video-course/VideoListControl.vue'

const store = useStore()

</script>