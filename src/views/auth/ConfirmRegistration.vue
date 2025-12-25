<template>
<div class="min-h-screen mx-auto bg-white flex flex-col justify-center items-center px-6 pt-8 pt:mt-0">
	<div class="mt-8 space-y-6 w-1/2 md:w-1/3 lg:w-3/12 mb-5">
		<a href="/" class="">
			<img alt="App Logo" src="../../assets/kredo-logo.png" class="w-full">
		</a>
	</div>
	<form class="mt-8 space-y-6 w-full md:w-1/2 lg:w-1/3" action="#">
		<div class="text-center">
			<h2>確認メールをお送りしています</h2>
            <p>確認メールが届かない場合は、再送するボタンをクリックして下さい。</p>
		</div>
		
		<button 
			type="button"
			class="w-full text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-base px-5 py-5 text-center"
			@click.prevent="login()"
		>
			再送する
		</button>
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
import { computed } from 'vue'
import { useRouter, RouterLink } from 'vue-router'

const store = useStore()
const router = useRouter()

function login() {
	store.dispatch('login', { email: 'student' })
		.then(() => {
			location.href = '/'
		})
}

</script>