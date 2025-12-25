<template>
     <ModalContainer :is-open="openValue" wrapper-class="w-full lg:w-5/12" :close-click="closedModal">
        <h2 class="header-title text-center sticky top-0 bg-white">ITレベル基準</h2>
        <div v-for="(item, index) in itLevels" :key="index" class="flex w-full gap-6 my-4" :class="(index + 1) !== itLevels.length ? 'border-b border-gray-300' : ''">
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
    const emit = defineEmits(['closedModal'])

    const openValue = ref(props.open)
    const itLevels = ref([
        {value:1, text: 'など、初歩的なパソコン操作はわかるが、タイピングに時間がかかる。または留学までに独学でしっかりと基礎的なパソコンスキルを習得する予定がある。'},
        {value:2, text: 'PCを普段から使用しており、タイピングは問題なく行える。またオフィスソフト（Word/Excel/PowerPoint）の基本的な操作などがある程度分かる。ホームページ制作経験はない。'},
        {value:3, text: '無料のブログサービスを使ってブログを制作・運営したことがあり、HTMLタグを少し変更する等の作業ができる。'},
        {value:4, text: 'デザインソフトやHTML/CSSの知識が多少あり、簡単なホームページであれば制作できるが、人の助けが必要。'},
        {value:5, text: 'ウェブ検索を駆使すれば、デザインソフトやHTML/CSSを使って、人の助けなく1からホームページ制作ができる。PHP/JavaScriptなどのプログラミング言語は学んだ経験がない、もしくは少し知識がある。'},
        {value:6, text: 'HTML/CSS/JavaScriptを駆使したホームページを制作した経験がない。または、HTML/CSS/JavaScript使った動きのあるホームページを作成したことがあるが、PHPやMySQLを用いてバックエンドの開発をしたことがない。'},
        {value:7, text: 'デザインソフトやHTML/CSS/JavaScriptを使って1からHP制作ができ、PHPやJavaScriptなどのプログラミング言語の基礎も一通り習得できている。すでに仕事でいくつもの案件に携わってきた。'},
    ])

    function closedModal(){
        emit('closedModal')
    }

    watch(() => props.open, (newVal, oldVal) => {
        openValue.value = newVal
    })
    
</script>