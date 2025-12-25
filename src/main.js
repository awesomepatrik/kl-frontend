import { createApp } from 'vue'
import { useStore } from 'vuex'
import App from './App.vue'
import router from './router'
import store from './store'
import mitt from 'mitt'
import { initialize } from './helpers/auth-helper'
import './helpers/validator'
import vSelect from 'vue-select'
import VueCollapsiblePanel from '@dafcoe/vue-collapsible-panel'
import axios from 'axios'
import 'vue-select/dist/vue-select.css'
import '@dafcoe/vue-collapsible-panel/dist/vue-collapsible-panel.css'
import './index.css'

import Echo from 'laravel-echo';
import Pusher from "pusher-js";

window.Pusher = Pusher;
window.Echo = new Echo({
    broadcaster: 'pusher',
    authorizer: (channel, options) => {
        return {
            authorize: (socketId, callback) => {
                axios.post(import.meta.env.VITE_BASE_URL + '/v2/broadcasting/auth', {
                    socket_id: socketId,
                    channel_name: channel.name
                })
                .then(response => {
                    callback(false, response.data);
                })
                .catch(error => {
                    callback(true, error);
                });
            }
        };
    },
   key: import.meta.env.VITE_PUSHER_APP_KEY,
   cluster: import.meta.env.VITE_PUSHER_APP_CLUSTER,
   forceTLS: true
});

const emitter = mitt();

initialize(store, router)

const app = createApp(App)
  .use(router)
  .use(store)
  .component('v-select', vSelect)

app.use(VueCollapsiblePanel)
app.config.globalProperties.emitter = emitter;

window.axios = axios

await router.isReady()
app.mount('#app')