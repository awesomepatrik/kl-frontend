<template>
    <div class="min-h-screen mx-auto bg-white flex flex-col justify-center items-center px-3 lg:px-0">
       <div class="mt-8 space-y-6 w-full md:w-1/2 lg:w-1/3 mb-14 px-8 mb-14">
           <a href="/" >
               <img alt="App Logo" src="../../../../assets/kredo-logo.png" class="w-full">
           </a>
       </div>

       <h2 class="control-labe mb-7 text-center">エラー内容ご確認の上、再度クレジットカード情報の入力をお願いいたします。</h2>
       <span class="font-[400] text-[13px] tracking-[0.1em] mb-7 text-red-500">'エラー内容: {{ error_message }}</span>

       <ButtonInnerBlue to="register_koc_credit_card_details" add-class="w-full lg:w-1/3">再度クレジットカード情報を入力する</ButtonInnerBlue>
   </div>
</template>

<script setup>
    import ButtonInnerBlue from '@/components/common/ButtonInnerBlue.vue'
    import { ref, onMounted } from 'vue'
    import { useRoute } from 'vue-router'

    const route = useRoute()
    const error_message = ref('セキュリティコードが正しくありません。')

    onMounted(() => {
        error_message.value = route.query.error_message
    })
</script>