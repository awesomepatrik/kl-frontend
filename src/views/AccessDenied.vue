<template>
    <div class="content-container items-center justify-center w-full h-[calc(100vh-130px)] control-label-bold gap-2">
        <Warning/>
        <h2 class="header-title">Access Denied !</h2>
        <span class="control-label"> Please contact administrator to have access. </span>
        
    </div>
</template>

<script setup>
    import Warning from '@/components/common/svg/Warning.vue'
</script>