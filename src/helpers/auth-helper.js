import axios from 'axios'
import { computed } from 'vue'
import $ from 'jquery'

export function initialize(store, router) {
	const isAuthenticated = store.getters.isAuthenticated;
	const role = store.getters.role;
	const user = store.getters.user
	
	router.beforeEach(async(to, from, next) => {
		// Get parent meta values
        const record = to.matched.find(record => record.meta)

		if(to.matched.some(record => record.meta.forAuth)) {
			// If user will access pages for authentication
			if(isAuthenticated) {
				// User will be redirected to respective dashboard/home
				next({
					name: role + '_home'
				});
			} else {
				// Redirected to authentication pages
				next();
			}
		} else {
			// For authenticated pages
			if(to.matched.some(record => record.meta.authRequired) && isAuthenticated) {
				// Requires authenticated users
				// Check if user role is equal to desired page role
				if(record.meta.role == role) {
					if(to.meta.restriction){
						if(user.restrictions.find(x => x.name === to.meta.restriction))
							next()
						else if(to.name === 'lesson_review' && user.email === 'demo-english-innovations@mail.com')
							next()
						else
							next({
								name: role + '_no_access'
							});
					}else{
						next();
					}
					// Allowed
					
				} else {
					// Redirect back to respective dashboard/home
					next({
						name: role + '_home'
					});
				}
			} else {
				// Redirect to login
				
				if(to.path === '/account-settings' && !isAuthenticated){
					next({
						name: 'login',
						query: {
							redirect_to: 'account-settings'
						}
					});
				}else{
					next({
						name: 'login'
					});
				}
			}
		}
		await store.dispatch('toggleSideBar', false)
	});

	axios.interceptors.request.use((request) => {
		request.headers.source = 'kl';
		let token = localStorage.getItem('kl_access_token') ? localStorage.getItem('kl_access_token') : null
		if (token) request.headers.common.Authorization = `Bearer ${token}`
		  
		return request
	})

	axios.interceptors.response.use((response) => response, async (error) => {
		const originalRequest = error.config;
		
		if (error.response.status === 401 ) {
			await store.dispatch('showToaster',{
				open:true,
				type:'error',
				message: 'Your current session are already expired! Please login again.'
			})
			
			localStorage.removeItem('kl_user')
        	localStorage.removeItem('kl_access_token')
			location.href = '/'
		}

		if(error.response.status === 500 || error.response.status === 422 || error.response.status === 400 || error.response.status === 403){
			let error_message = 'An error occured!'

			if (error.response.data.errors) error_message = Object.values(error.response.data.errors)[0][0]
			else if (error.response.data.error)  error_message = error.response.data.error.message
			else if (error.response.data) error_message = error.response.data.message

			store.dispatch('showToaster',{
				open:true,
				type:'error',
				message: error_message
			})
		}


		return Promise.reject(error);
	});
	
    axios.defaults.headers.common["Authorization"] = localStorage.getItem('kl_access_token') ? 'Bearer '+localStorage.getItem('kl_access_token') : '';
	axios.defaults.headers.common['X-Requested-With'] = 'XMLHttpRequest';
	axios.defaults.headers.common['Content-Type'] = 'application/json';
	
	// Axios Headers Here
	// Put the XX-XSRF-TOKEN data in Global Store
	axios.defaults.baseURL = import.meta.env.VITE_BASE_URL
	axios.defaults.withCredentials = true
	axios.defaults.xsrfHeaderName = 'X-XSRF-TOKEN'
	axios.defaults.headers.get['Accept'] = 'application/json'
	
}