<template>
    <ModalContainer :is-open="showModal" :close-click="closeBtn" >
        <h2 class="control-label-bold text-base text-center px-5">レッスンの品質向上のため、</h2>
        <h2 class="control-label-bold text-base text-center px-5 mb-7">皆様のフィードバックをお待ちしております！</h2>

        <div class="flex gap-3 flex-col lg:flex-row w-full px-10 mb-7">
            <ButtonOuterBlue @click="closeModal(0, true)" add-class="w-full">今はしない</ButtonOuterBlue>
            <ButtonInnerBlue @click="openQuestionaire" :show-spinner="showSpinner" add-class="w-full">フィードバックを送る</ButtonInnerBlue>
        </div>
    </ModalContainer>
</template>

<script setup>
    import ModalContainer from '@/components/common/ModalContainer.vue'
    import ButtonInnerBlue from '@/components/common/ButtonInnerBlue.vue'
    import ButtonOuterBlue from '@/components/common/ButtonOuterBlue.vue'

	import { hasFeature } from '../../helpers/feature-flag'
    import { computed, ref, watch, onMounted } from 'vue'
    import moment from 'moment'

    const showModal = ref(false)
    const showSpinner = ref(false)
    const urlLinkTeacherFeedback = ref('https://docs.google.com/forms/d/1TVS-alZrVieNM9B8rGZ_7D8D3f0Bskjg9rd6ZqqIafo/viewform?edit_requested=true')

    async function openQuestionaire() {
        closeModal(0, true);
        return window.open(urlLinkTeacherFeedback.value, '_blank');
    }

    function closeBtn() {
        const teacher_feedback = JSON.parse(localStorage.getItem('teacher_feedback'));

        let count = teacher_feedback ? teacher_feedback.close_count : 1;
        if (teacher_feedback?.close_count) count++;

        let dontShowAgain = count >= 3;

        closeModal(count, dontShowAgain);
    }

    function closeModal(closeCount, dontShowAgain) {
        showModal.value = false;
        localStorage.setItem('teacher_feedback', JSON.stringify({ close_count: closeCount, dont_show_again: dontShowAgain }));
    }

    onMounted( async () => {
        const teacher_feedback = JSON.parse(localStorage.getItem('teacher_feedback'));

        if(!import.meta.env.PROD || hasFeature('TEACHER_FEEDBACK') ){
            if (moment().get('date') == 20 && !teacher_feedback?.dont_show_again) {
                showModal.value = true;
            }
        }
    })
</script>

<style scoped>

</style>