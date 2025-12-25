<template>
    <div class="flex flex-col w-full gap-3">
        <h2 class="header-title">Lesson Feedback</h2>
        <div class="content-section bg-white min-h-[calc(100vh-160px)]">
            <LessonFeedback/>
        </div>
    </div>
    
</template>
<script setup>
    import LessonFeedback from '@/components/common/LessonFeedback.vue'
</script>