<template>
  <div class="flex flex-col w-full">

    <div class="flex w-full justify-center">
      <img class="absolute mt-5 z-10" src="../../assets/images/upgrade-plan/plan-complete.png" alt="Picture"/>
    </div>

    <div class="flex flex-col justify-center items-center bg-white shadow-lg w-full p-4 lg:p-16 mt-24">

      <p class="header-title font-semibold sm:mt-24 md:mt-24 lg:mt-10 mt-24">Kredo Learning の登録(更新)が完了しました。</p>

      <div class="h-full w-[200px]">

          <div class="flex flex-col w-full h-[100px] justify-center">
            <ButtonInnerBlue
                class="w-full"
                add-class="h-[40px] font-[8px]"
                @click="backToHome" 
            >
                Back to Home
            </ButtonInnerBlue> 
          </div>

      </div>
     
    </div>    

  </div>
</template>

<script setup>
  import { useRoute, useRouter , onBeforeRouteUpdate } from 'vue-router'
  import ButtonInnerBlue from '@/components/common/ButtonInnerBlue.vue'

  const router = useRouter()  

  function backToHome() {
    router.push({
        name: 'student_home',
    })
  }
</script>

<style scoped>
</style>