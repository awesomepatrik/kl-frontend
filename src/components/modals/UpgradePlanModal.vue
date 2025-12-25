<template>
    <ModalContainer :is-open="modalOpen" :close-click="closeModal" wrapper-class="w-full lg:w-5/12">
        <div v-if="contents" class="flex flex-col mx-4 lg:mx-8 mb-4 lg:mb-8 gap-6 justify-center items-center">
            <h2 class="font-[600] text-[19px] text-center">{{ contents.header }}</h2>
            <div class="flex flex-col lg:flex-row items-center justify-center gap-4">
                <div class="flex items-center justify-center bg-[#86BA05] w-20 h-20 rounded-full" v-html="getIcon(contents.icon)"></div>
                <div class="flex flex-col gap-1">
                    <h1 class="font-[600] text-[22px] text-center text-[#86BA05]">{{ contents.title }}</h1>
                    <h2 class="font-[600] text-[22px] text-center">{{ contents.subtitle }}</h2>
                </div>
            </div>
            <p class="font-[400] text-[13px] text-center text-[#6A7996] mb-8">{{ contents.description }}</p>
            <ButtonInnerBlue @click="upgradePlan" add-class="w-[250px]">アップグレードオプションを見る</ButtonInnerBlue>
        </div>
        <div v-else class="flex flex-col mx-4 lg:mx-8 mb-4 lg:mb-8 gap-6 justify-center items-center">
            <h2 class="header-title text-center">アップグレードプランの特典</h2>
            <p class="control-label text-center">アップグレードプランに参加すると、さまざまな特典が得られます。例えば、オンライン英語のレッスンが予約可能となり、更にはキャリアプランニングの専門家にも相談できます。この専門家があなたのキャリアプランを一緒に考え、サポートしてくれます。さらに、多数のIT関連のビデオがオフラインで視聴できるようになります。このプランにより、学びたい内容により深く、より効果的にアクセスできるようになります。</p>
            <ButtonInnerBlue @click="upgradePlan" add-class="w-[250px]">アップグレードオプションを見る</ButtonInnerBlue>
        </div>
    </ModalContainer>
</template>
<script setup>
    import ModalContainer from '@/components/common/ModalContainer.vue'
    import ButtonInnerBlue from '@/components/common/ButtonInnerBlue.vue'
    import { ref, watch} from 'vue'
    import { useStore } from 'vuex'

    const props = defineProps({
        open: {
            type: Boolean,
            default: false
        },
        type: {
            type: String,
            default: null
        }
    })
    const emit = defineEmits(['closedModal', 'upgradePlan'])
    const store = useStore()

    const modalOpen = ref(props.open)
    const contents = ref(null)

    function closeModal(){
        store.dispatch('setUpgradePlan', {
            open: false,
            type: null
        })
    }

    function upgradePlan(){
        emit('upgradePlan')
    }

    function getIcon(icon){
        switch(icon){
            case 'study_video' :
                return `<svg width="52" height="32" viewBox="0 0 52 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M38.4971 21.5424L47.1827 27.6562C47.4385 27.7699 47.7187 27.8179 47.9977 27.7959C48.2768 27.7738 48.546 27.6823 48.7807 27.5298C49.0155 27.3773 49.2084 27.1685 49.3419 26.9224C49.4755 26.6764 49.5454 26.4009 49.5455 26.1209V5.87878C49.5454 5.59883 49.4755 5.32331 49.3419 5.07727C49.2084 4.83122 49.0155 4.62245 48.7807 4.46991C48.546 4.31738 48.2768 4.22592 47.9977 4.20384C47.7187 4.18177 47.4385 4.22977 47.1827 4.34351L38.4971 10.4573C38.2769 10.6124 38.0971 10.8181 37.973 11.0571C37.849 11.2962 37.7841 11.5615 37.7841 11.8309V20.1688C37.7841 20.4382 37.849 20.7036 37.973 20.9426C38.0971 21.1816 38.2769 21.3874 38.4971 21.5424V21.5424Z" stroke="white" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
                            <path d="M27.2829 29.4416H7.96063C6.51366 29.4374 5.12714 28.8608 4.10397 27.8376C3.08081 26.8144 2.50416 25.4279 2.5 23.981V8.0191C2.50416 6.57213 3.08081 5.18561 4.10397 4.16245C5.12714 3.13928 6.51366 2.56263 7.96063 2.55847H27.3333C28.7668 2.5629 30.1403 3.13433 31.154 4.14799C32.1676 5.16164 32.7391 6.53518 32.7435 7.9687V23.981C32.7394 25.4279 32.1627 26.8144 31.1395 27.8376C30.1164 28.8608 28.7298 29.4374 27.2829 29.4416Z" stroke="white" stroke-width="3.5" stroke-miterlimit="10"/>
                        </svg>`
            case 'online_lesson' :
                return `<svg width="50" height="44" viewBox="0 0 50 44" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M44.9999 2.00018H5.00029C3.15936 2.00018 1.66699 3.49255 1.66699 5.33348V31.9999C1.66699 33.8408 3.15936 35.3332 5.00029 35.3332H44.9999C46.8408 35.3332 48.3332 33.8408 48.3332 31.9999V5.33348C48.3332 3.49255 46.8408 2.00018 44.9999 2.00018Z" stroke="white" stroke-width="3" stroke-linejoin="round"/>
                            <path d="M29.9999 42L29.1666 35.3334H20.8333L20 42H29.9999Z" fill="white" stroke="white" stroke-linecap="round" stroke-linejoin="round"/>
                            <path d="M36.6666 41.9998H13.3335" stroke="white" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
                            <path d="M1.66699 26.9999V31.9999C1.66947 32.8832 2.02145 33.7296 2.64603 34.3542C3.27061 34.9787 4.11701 35.3307 5.00029 35.3332H44.9999C45.8832 35.3307 46.7296 34.9787 47.3542 34.3542C47.9788 33.7296 48.3307 32.8832 48.3332 31.9999V26.9999H1.66699ZM25.0001 33.6665C24.6705 33.6665 24.3482 33.5688 24.0742 33.3857C23.8001 33.2025 23.5865 32.9422 23.4603 32.6377C23.3342 32.3331 23.3012 31.998 23.3655 31.6747C23.4298 31.3514 23.5885 31.0545 23.8216 30.8214C24.0547 30.5883 24.3517 30.4296 24.675 30.3653C24.9983 30.301 25.3334 30.334 25.6379 30.4601C25.9424 30.5863 26.2027 30.7999 26.3859 31.0739C26.569 31.348 26.6667 31.6703 26.6667 31.9999C26.6667 32.4419 26.4912 32.8658 26.1786 33.1784C25.866 33.4909 25.4421 33.6665 25.0001 33.6665Z" fill="white"/>
                        </svg>`
            case 'community_event' :
                return `<svg width="46" height="46" viewBox="0 0 46 46" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M39.1538 5.23071H6.84615C4.1697 5.23071 2 7.40041 2 10.0769V39.1538C2 41.8302 4.1697 43.9999 6.84615 43.9999H39.1538C41.8303 43.9999 44 41.8302 44 39.1538V10.0769C44 7.40041 41.8303 5.23071 39.1538 5.23071Z" stroke="white" stroke-width="3" stroke-linejoin="round"/>
                            <path d="M10.0769 2V5.23077M35.9231 2V5.23077M44 13.3077H2" stroke="white" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
                            <path d="M23.0001 20.375L25.0402 26.6536L31.6419 26.6536L26.301 30.5341L28.341 36.8127L23.0001 32.9323L17.6592 36.8127L19.6992 30.5341L14.3583 26.6536L20.9601 26.6536L23.0001 20.375Z" fill="white"/>
                        </svg>`
            case 'mentoring' :
                return `<svg width="53" height="44" viewBox="0 0 53 44" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M37.5555 42V37.5555C37.5555 35.198 36.619 32.9371 34.9521 31.2701C33.2851 29.6031 31.0241 28.6666 28.6667 28.6666H10.8889C8.53141 28.6666 6.27048 29.6031 4.60349 31.2701C2.93651 32.9371 2 35.198 2 37.5555V42" stroke="white" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
                            <path d="M19.7777 19.7778C24.6869 19.7778 28.6666 15.7981 28.6666 10.8889C28.6666 5.97969 24.6869 2 19.7777 2C14.8685 2 10.8888 5.97969 10.8888 10.8889C10.8888 15.7981 14.8685 19.7778 19.7777 19.7778Z" stroke="white" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
                            <path d="M50.8891 42V37.5556C50.8876 35.5861 50.2321 33.6728 49.0254 32.1163C47.8188 30.5597 46.1294 29.4479 44.2224 28.9556" stroke="white" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
                            <path d="M35.3333 2.28894C37.2453 2.7785 38.94 3.8905 40.1502 5.44963C41.3605 7.00876 42.0173 8.92634 42.0173 10.9001C42.0173 12.8738 41.3605 14.7913 40.1502 16.3505C38.94 17.9096 37.2453 19.0216 35.3333 19.5112" stroke="white" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>`
            case 'chat_support' :
                return `<svg width="49" height="49" viewBox="0 0 49 49" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M46.9999 23.25C47.0086 26.5498 46.2377 29.8047 44.7499 32.7499C42.9862 36.2793 40.2744 39.2479 36.9185 41.3233C33.5629 43.3983 29.6957 44.4983 25.75 44.5C22.4503 44.5084 19.1953 43.7375 16.25 42.25L2 47L6.75001 32.7499C5.26234 29.8047 4.4914 26.5498 4.50001 23.25C4.50153 19.3044 5.60152 15.4372 7.67682 12.0814C9.75208 8.72568 12.7206 6.01398 16.25 4.25007C19.1953 2.7624 22.4503 1.99147 25.75 2.00007H27C32.2109 2.28756 37.1325 4.48696 40.8228 8.17721C44.5131 11.8674 46.7125 16.7892 46.9999 22V23.25Z" stroke="white" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>`

        }
    }

    watch(() => props.open, (newVal, oldVal) => {
        modalOpen.value = newVal
    })

    watch(() => props.type, (newVal, oldVal) => {
        switch(newVal){
            case 'study video':
                contents.value = {
                    header: '有料プラン限定機能',
                    title: 'もっと学びたい方へ',
                    subtitle: '350本の学習動画が見放題',
                    description: '現役グローバルエンジニアが監修した英語×IT動画が350本見放題になります。有料版で学習できるプログラミング言語は、HTML/CSS/Javascript/PHP/MySQL/JQuery/など幅広くご用意してます。',
                    icon: 'study_video'
                }
                break
            case 'online lesson':
                contents.value = {
                    header: '有料プラン限定機能',
                    title: '動画で学んだことを実践アウトプット',
                    subtitle: 'アウトプットアクティビティ',
                    description: '講師とマンツーマンで行うアウトプットアクティビティ。動画でわからなかったことの質問、講師との実践/壁打ちを通してご自身の英語とIT学習における最適な学び方や強みの発見をしていただきます。',
                    icon: 'online_lesson'
                }
                break
            case 'community event':
                contents.value = {
                    header: '有料プラン限定機能',
                    title: '仲間と繋がり、モチベーションを高める',
                    subtitle: '有料メンバー限定。コミュニティイベント',
                    description: '有料メンバーだけが参加できるスペシャルイベントを開催中。メンバー限定オフ会、特別ゲスト登壇セミナー、英語×ITを活用して転職された方の体験談など定期的に開催してます。',
                    icon: 'community_event'
                }
                break
            case 'mentoring':
                contents.value = {
                    header: '有料プラン限定機能',
                    title: '学習に行き詰まった。そう思ったら',
                    subtitle: '個別メンタリング',
                    description: '専属メンターがあなたの『なりたい像』をヒアリングし、最適な学習ロードマップを一緒に作成します。',
                    icon: 'mentoring'
                }
                break
            case 'chat support': 
                contents.value = {
                    header: '有料プラン限定機能',
                    title: '疑問点をサクッと解消',
                    subtitle: 'いつでも質問可能なチャットサポート',
                    description: 'プロのフィリピン人エンジニア教員が英語で質問を受け付けています。学習を進める上でわからないことやプログラミング技術について24時間好きな時に質問が可能です。',
                    icon: 'chat_support'
                }
                break
            default :
                contents.value = null
                break
        }
    })

</script>