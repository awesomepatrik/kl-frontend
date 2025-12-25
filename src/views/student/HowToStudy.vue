<template>
<div class="mb-8">
    <div class="content-container">
        <div class="flex">
            <h2 class="header-title">学習の進め方</h2>
        </div>
        <div class="mt-5 mb-6">
            <ul class="flex w-full">
                <li v-for="(tab, index) in Object.keys(tabs)" :key="index" @click="selectTab(tab)" 
                    class="flex flex-col w-full lg:w-auto justify-between items-center font-[400] text-[13px] pt-3 rounded-t font-normal cursor-pointer"
                    :class="tabs[tab].open ? 'text-blue-700 border-b-2 border-blue-700' : 'text-black'"
                >
                    <span class="mb-3 lg:px-14 w-full text-center">{{tabs[tab].name}}</span>
                </li>
            </ul>
            <div class="-mx-8 border-b border-gray-300"></div>
        </div>

        <div v-if="tabs.tab_1.open" class="flex flex-col w-full bg-white rounded-b-md justify-center">
            <h2 class="header-title ml-40">学習イメージ</h2>
            <div class="flex items-center justify-center">
                <HowToStudyHeader :type="1"/>
            </div>
            <div class="steps-1 mt-5">
                <div class="grid lg:grid-cols-2 gap-6 mb-2">
                    <div class="col-span-1 flex flex-col items-center h-full" v-for="step in howToStudy1" :key="step.id">
                        <ArticleItem :article="step"/>
                    </div>
                </div>
            </div>
        </div>

        <div v-if="tabs.tab_2.open" class="flex flex-col w-full bg-white rounded-b-md justify-center">
            <h2 class="header-title ml-40">学習イメージ</h2>
            <div class="flex items-center justify-center">
                <HowToStudyHeader :type="2"/>
            </div>
            <div class="steps-1 mt-5">
                <div class="grid lg:grid-cols-2 gap-6 mb-2">
                    <div class="col-span-1 flex flex-col items-center" v-for="step in howToStudy2" :key="step.id">
                        <ArticleItem :article="step"/>
                    </div>
                </div>
            </div>
        </div>

        <div class="flex flex-col mt-6 gap-2">
            <div class="flex gap-1">
                <svg class="w-5" width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M8 0C3.5888 0 0 3.5888 0 8C0 12.4112 3.5888 16 8 16C12.4112 16 16 12.4112 16 8C16 3.5888 12.4112 0 8 0ZM8 3.28C8.20569 3.28 8.40677 3.34099 8.57779 3.45527C8.74882 3.56955 8.88212 3.73197 8.96083 3.92201C9.03955 4.11204 9.06015 4.32115 9.02002 4.52289C8.97989 4.72463 8.88084 4.90994 8.73539 5.05539C8.58994 5.20084 8.40463 5.29989 8.20289 5.34002C8.00115 5.38015 7.79204 5.35955 7.60201 5.28083C7.41197 5.20212 7.24955 5.06882 7.13527 4.89779C7.02099 4.72677 6.96 4.52569 6.96 4.32C6.96 4.04417 7.06957 3.77965 7.26461 3.58461C7.45965 3.38957 7.72417 3.28 8 3.28ZM9.92 12.32H6.4C6.23026 12.32 6.06747 12.2526 5.94745 12.1325C5.82743 12.0125 5.76 11.8497 5.76 11.68C5.76 11.5103 5.82743 11.3475 5.94745 11.2275C6.06747 11.1074 6.23026 11.04 6.4 11.04H7.52V7.52H6.88C6.71026 7.52 6.54747 7.45257 6.42745 7.33255C6.30743 7.21252 6.24 7.04974 6.24 6.88C6.24 6.71026 6.30743 6.54747 6.42745 6.42745C6.54747 6.30743 6.71026 6.24 6.88 6.24H8.16C8.32974 6.24 8.49253 6.30743 8.61255 6.42745C8.73257 6.54747 8.8 6.71026 8.8 6.88V11.04H9.92C10.0897 11.04 10.2525 11.1074 10.3725 11.2275C10.4926 11.3475 10.56 11.5103 10.56 11.68C10.56 11.8497 10.4926 12.0125 10.3725 12.1325C10.2525 12.2526 10.0897 12.32 9.92 12.32Z" fill="#1F70D2"/>
                </svg>
                <p class="control-label w-full">動画の内容に関してご質問がある場合は、Slack (チャットツール) にてご質問ください。</p>
            </div>
            <div class="flex gap-1">
                <svg class="w-5" width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M8 0C3.5888 0 0 3.5888 0 8C0 12.4112 3.5888 16 8 16C12.4112 16 16 12.4112 16 8C16 3.5888 12.4112 0 8 0ZM8 3.28C8.20569 3.28 8.40677 3.34099 8.57779 3.45527C8.74882 3.56955 8.88212 3.73197 8.96083 3.92201C9.03955 4.11204 9.06015 4.32115 9.02002 4.52289C8.97989 4.72463 8.88084 4.90994 8.73539 5.05539C8.58994 5.20084 8.40463 5.29989 8.20289 5.34002C8.00115 5.38015 7.79204 5.35955 7.60201 5.28083C7.41197 5.20212 7.24955 5.06882 7.13527 4.89779C7.02099 4.72677 6.96 4.52569 6.96 4.32C6.96 4.04417 7.06957 3.77965 7.26461 3.58461C7.45965 3.38957 7.72417 3.28 8 3.28ZM9.92 12.32H6.4C6.23026 12.32 6.06747 12.2526 5.94745 12.1325C5.82743 12.0125 5.76 11.8497 5.76 11.68C5.76 11.5103 5.82743 11.3475 5.94745 11.2275C6.06747 11.1074 6.23026 11.04 6.4 11.04H7.52V7.52H6.88C6.71026 7.52 6.54747 7.45257 6.42745 7.33255C6.30743 7.21252 6.24 7.04974 6.24 6.88C6.24 6.71026 6.30743 6.54747 6.42745 6.42745C6.54747 6.30743 6.71026 6.24 6.88 6.24H8.16C8.32974 6.24 8.49253 6.30743 8.61255 6.42745C8.73257 6.54747 8.8 6.71026 8.8 6.88V11.04H9.92C10.0897 11.04 10.2525 11.1074 10.3725 11.2275C10.4926 11.3475 10.56 11.5103 10.56 11.68C10.56 11.8497 10.4926 12.0125 10.3725 12.1325C10.2525 12.2526 10.0897 12.32 9.92 12.32Z" fill="#1F70D2"/>
                </svg>
                <p class="control-label w-full">Slack未登録の方はKredoLearning登録の際に送信されたメールをご確認いただくか、customer-support@kredo.jpまでご連絡ください</p>
            </div>
        </div>
    </div>
</div>
</template>

<script setup>
    import { useStore } from 'vuex'
    import { ref, computed, watch, onMounted } from 'vue'
    import ArticleItem from '@/components/common/ArticleItem.vue'
    import HowToStudyHeader from '@/components/common/svg/HowToStudyHeader.vue'

    const store = useStore()


    const previousSelectedTab = ref(null)

    const tabs = ref({
        tab_1: {
            name: 'TOEIC 500点未満の方',
            open: true
        },
        tab_2: {
            name: 'TOEIC 500点以上の方',
            open: false
        }
        
    })

    const howToStudy1 = [
        {
            id: 1,
            title: 'ステップ 1',
            description: 'まずはLevel Check Test & Counselingを受けよう！	',
            image: 'step1.png',
            button_text: 'Level Check Test & Counselingを受ける',
            path: 'lesson-reservation'
        }, {
            id: 2,
            title: 'ステップ 2',
            description: '英語のレッスンをうけて、まずは英語力を上げよう！	',
            image: 'step2.png',
            button_text: '英語のレッスンを受ける',
            path: 'lesson-reservation'
        }, {
            id: 3,
            title: 'ステップ 3',
            description: 'ITのレッスン動画で英語×ITを学習しよう！	',
            image: 'step3.png',
            button_text: '英語×ITを学習する',
            path: 'lesson-reservation'

        }, {
            id: 4,
            title: 'ステップ 4',
            description: 'レッスン予約してわからないポイントをクリアにしたり、実際に教員と一緒にアウトプットをしよう！	',
            image: 'step4.png',
            button_text: 'レッスンを予約する',
            path: 'lesson-reservation'
        }, {
            id: 5,
            title: 'ステップ 5',
            description: '受講したレッスンを動画で確認、マスターするまで復習しよう！	',
            image: 'step5.png',
            button_text: 'レッスンを復習する',
            path: 'lesson-review'
        }, {
            id: 6,
            title: 'ステップ 6',
            description: 'ポートフォリオをつくってみよう！自身のスキル証明になります。',
            image: 'step6.png',
            button_text: 'レッスンを予約する',
            path: 'lesson-reservation'
        }
    ]

    const howToStudy2 = [
        {
            id: 1,
            title: 'ステップ 1',
            description: 'まずはLevel Check Test & Counselingを受けよう！	',
            image: 'step1.png',
            button_text: 'Level Check Test & Counselingを受ける',
            path: 'lesson-reservation'
        }, {
            id: 2,
            title: 'ステップ 2',
            description: '英語のレッスンをうけて、まずは英語力を上げよう！	',
            image: 'step2.png',
            button_text: '英語のレッスンを受ける',
            path: 'lesson-reservation'
        }, {
            id: 3,
            title: 'ステップ 3',
            description: 'ITのレッスン動画で英語×ITを学習しよう！	',
            image: 'step3.png',
            button_text: '英語×ITを学習する',
            path: 'lesson-reservation'
        }, {
            id: 4,
            title: 'ステップ 4',
            description: 'レッスン予約してわからないポイントをクリアにしたり、実際に教員と一緒にアウトプットをしよう！	',
            image: 'step4.png',
            button_text: 'レッスンを予約する',
            path: 'lesson-reservation'
        }, {
            id: 5,
            title: 'ステップ 5',
            description: '受講したレッスンを動画で確認、マスターするまで復習しよう！	',
            image: 'step5.png',
            button_text: 'レッスンを復習する',
            path: 'lesson-review'
        }
    ]

    function selectTab(tab){
        previousSelectedTab.value.open = false
        tabs.value[tab].open = true
        previousSelectedTab.value = tabs.value[tab]
    }

    onMounted(() =>{
        previousSelectedTab.value = tabs.value.tab_1
    })

</script>