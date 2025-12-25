<template>
<div class="min-h-screen mx-auto bg-white flex flex-col justify-center items-center px-6 pt-8 pt:mt-0">
	<div class="mt-8 space-y-6 w-1/2 md:w-1/3 lg:w-3/12 mb-5">
		<a href="/" class="">
			<img alt="App Logo" src="../../assets/kredo-logo.png" class="w-full">
		</a>
	</div>
	<form @submit.prevent="resendLink" class="mt-8 space-y-6 w-full md:w-1/2 lg:w-1/3" action="#">
		<div class="text-center">
            <!-- <p>watanabe***@email.comに確認メールをお送りしています</p> -->
            <p>{{ maskedEmail }}に確認メールをお送りしています</p>
            <p>確認メールが届かない場合は、再送するボタンをクリックして下さい。</p>
		</div>
		
		<ButtonInnerBlue 
			type="submit"
			add-class="w-full h-[60px]"
			:show-spinner="showSpinner"
			:disabled="btnDisable"
		>
			{{ btnValue }}
		</ButtonInnerBlue>

		<div class="text-center ">
			<router-link :to="{ name: 'login' }" class="text-xs md:text-sm text-blue-600">
				ログインに戻る
			</router-link>
		</div>
	</form>
</div>
</template>

<script setup>
	import { useStore } from 'vuex'
	import { computed, onMounted, ref } from 'vue'
	import { useRoute, useRouter, RouterLink } from 'vue-router'
	import ButtonInnerBlue from '@/components/common/ButtonInnerBlue.vue'

	const store = useStore()
	const router = useRouter()
	const route = useRoute()
	const maskedEmail = ref(null)
	const showSpinner = ref(false)
	const btnValue = ref('再送する')
	const btnDisable = ref(false)
	const timeLeft = ref(30)
	const timeInterval = ref(null);

	async function resendLink() {
		showSpinner.value = true;

        await axios.get('/v2/sanctum/csrf-cookie').then(async (response) => {
			if (response.status === 204) {
				await axios.post('/password/email', {'email': route.query.email})
                .then(async(response) => {
                    await store.dispatch('showToaster',{
                        open: true,
                        type: 'success',
                        message: response.data.message
                    });

					timeInterval.value = setInterval(countDown, 1000);
                }).catch((error) =>{
                    console.log(error)
                })
			}
		})

        showSpinner.value = false;
	}

	function countDown() {
		if (timeLeft.value == 0) {
			btnDisable.value = false;
			btnValue.value = '再送する';
			clearInterval(timeInterval.value);
			timeLeft.value = 30;
		} else {
			btnDisable.value = true;
			btnValue.value = timeLeft.value + ' seconds remaining';
			timeLeft.value--;
		}
	}

	onMounted(() => {
		let email = route.query.email;
		if (!email) return router.push({name: 'login'});

		maskedEmail.value = email.replace(/^(.{2})[^@]+/, "$1***");
	})

</script>