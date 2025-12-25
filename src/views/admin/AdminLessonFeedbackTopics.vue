<template>
    <div class="flex flex-col w-full gap-3">
        <h2 class="header-title">Topic List</h2>
        <div class="content-section bg-white min-h-[calc(100vh-160px)]">
            <LessonFeedbackTopics/>
        </div>
    </div>
    
</template>
<script setup>
    import LessonFeedbackTopics from '@/components/common/LessonFeedbackTopics.vue'
</script>