<template>
    <div class="flex flex-col w-full gap-3">
        <h2 class="header-title">Lesson History</h2>
        <div class="content-section bg-white min-h-[calc(100vh-160px)]">
            <LessonHistory/>
        </div>
    </div>
    
</template>
<script setup>
    import LessonHistory from '@/components/common/LessonHistory.vue'
</script>