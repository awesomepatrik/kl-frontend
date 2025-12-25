<template>
    <ModalContainer :is-open="openValue" wrapper-class="w-full lg:w-5/12" :close-click="closedModal">
        <h2 class="header-title text-center sticky top-0 bg-white">英語レベル基準</h2>
        <div v-for="(item, index) in englishLevels" :key="index" class="flex w-full gap-6 my-4" :class="(index + 1) !== englishLevels.length ? 'border-b border-gray-300' : ''">
            <div class="flex w-full px-10 py-3 gap-2">
                <div class="w-4/12 flex flex-col items-start gap-1">
                    <label class="font-[600] text-[11px] md:text-[13px] text-[#F59E0B]">レベル{{ item.value }}</label>
                    <RateStar v-model="item.value" :total-rate="7" :disabled="true"/>
                </div>
                <div class="flex items-start w-8/12">
                    <p class="control-label">
                        {{ item.text }}
                    </p>
                </div>
            </div>
         
        </div> 
    </ModalContainer>
</template>

<script setup>
    import ModalContainer from '@/components/common/ModalContainer.vue'
    import RateStar from '@/components/common/ratings/RateStar.vue'
    import { ref, watch } from 'vue'

    const props = defineProps({
        open: {
            type: Boolean,
            default: false
        }
    })
    const emit = defineEmits(['closeModal'])

    const openValue = ref(props.open)
    const englishLevels = ref([
        {value:1, text: '全くの英語初心者。文法に関する知識はないが、いくつかの英単語を知っている。'},
        {value:2, text: '相手にゆっくりはっきりと話してもらえる状況であれば、簡単なやり取りができる。挨拶などのよく使われる日常的表現と基本的な言い回しを理解し、使用できる。'},
        {value:3, text: '簡単で日常的な事柄、よく使われる表現を理解でき、会話に応じることができる。自己紹介や身近な話題について簡単に英語で説明ができる。数日の英語圏旅行なら困らない。'},
        {value:4, text: '身近な話題について、主要な点を理解でき、個人的に関心のある話題について、筋の通った文章を作成できる。自身の経験や日常的な話題について話すことができ、またそれらに簡単な理由や説明を付け加えることができる。'},
        {value:5, text: '抽象的な話題、具体的な話題、どちらの内容も理解ができる。ネイティブと緊張しないで自然に会話ができる。様々な話題について、明確な文章を作ることができ、時事問題に関して自分の考えを説明できる。'},
        {value:6, text: '流暢に、自然に自己表現ができる。ビジネスシーンでも、様々な英語表現を柔軟かつ、効果的に用いることができる。複雑な話題について明確でしっかりとした構成の、詳細な文章を作成できる。'},
        {value:7, text: '日常生活において、聞いたり読んだりすることのほぼ全てを容易に理解できる。話し言葉や書き言葉から得た情報をまとめ、根拠も論点も一貫した方法で再構築できる。複雑な状況でも微妙な言葉の違いを使い分け、自然に、流暢かつ正確に表現ができる。'},
    ])

    function closedModal(){
        emit('closedModal')
    }

    watch(() => props.open, (newVal, oldVal) => {
        openValue.value = newVal
    })
</script>