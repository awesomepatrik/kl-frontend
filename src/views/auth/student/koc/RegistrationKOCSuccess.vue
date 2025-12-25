<template>
    <div class="min-h-screen mx-auto bg-white flex flex-col justify-center items-center px-3 lg:px-0 ">
       <div class="mt-8 space-y-6 w-full md:w-1/2 lg:w-1/3 mb-14 px-8 mb-14">
           <a href="/" >
               <img alt="App Logo" src="../../../../assets/kredo-logo.png" class="w-full">
           </a>
       </div>

       <h2 class="header-title mb-7 text-center">有料プランへのアップグレードが完了いたしました！</h2>
       <span class="control-label tracking-[0.1em] mb-7">引き続きKredoLearningをお楽しみ下さい</span>

       <ButtonInnerBlue to="login" add-class="w-full lg:w-1/3">ログイン</ButtonInnerBlue>
   </div>
</template>

<script setup>
    import ButtonInnerBlue from '@/components/common/ButtonInnerBlue.vue'
</script>