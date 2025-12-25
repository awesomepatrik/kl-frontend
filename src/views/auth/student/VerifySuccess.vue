<template>
    <div class="min-h-screen bg-white flex flex-col justify-center items-center w-full">
        
        <div class="flex w-full md:w-[550px] px-10 lg:px-14 justify-center mb-12">
            <a href="/">
                <img alt="App Logo" src="../../../assets/kredo-logo.png" class="w-full"/>
            </a>
        </div>
        
        <div class="flex flex-col w-full justify-center items-center">
            <span class="control-label mb-3 text-center">メールアドレス認証が完了しました。</span>
        </div>

        <div class="flex w-full justify-center px-3">
            <ButtonInnerBlue to="login" add-class="w-full lg:w-[520px] flex justify-center items-center">ログイン</ButtonInnerBlue>
        </div>
    
    </div>

</template>

<script setup>
    import ButtonInnerBlue from '@/components/common/ButtonInnerBlue.vue'
</script>