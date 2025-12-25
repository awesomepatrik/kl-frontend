import axios from "axios";

const myUser = JSON.parse(localStorage.getItem('kl_user'));
// state
const state = {
    user: (myUser) ? myUser : null,
    role: (myUser) ? myUser.role : null,
    isAuthenticated: (myUser) ? true : false,
    validate: {
        username: [
            v => !!v || 'Username is required'
        ],
        email: [
            v => !!v || 'E-mail is required',
            v => /.+@.+/.test(v) || 'E-mail must be valid'
        ],
        password: [
            v => !!v || 'Password is required',
            v => (v) ? v.length >= 8 || 'Password must be at least 8 characters' : ''
        ],
    },
    loading: true,
    isDark: false,
    isSidebarOpen: false,
    isSidebarReady: false,
    isNotificationsPanelOpen: false,
    isSearchPanelOpen: false,
    isMobileSubMenuOpen: false,
    isMobileMainMenuOpen: false,
    isBirthdatePickerInit: false,  // Used to check if datepicker for birthday was initialized
    isClassDatePickerInit: false,  // Used to check if datepicker for class date was initialized
    notifications: [],
    privateNotifications: {lists:[]},
    toaster:{
        open:false,
        type:"success",
        message: null,
        html: null
    },
    loader: false,
    categories:[],
    courses:[],
    subjects:[],
    subject:{},
    coursesByCategory:[],
    subjectsByCourse:[],
    subjectsWithVideos:[],
    version:'v2',
    kocUUid: null,
    isReadNotification: false,
    selectedEvent: null,
    studyVideoCategories: [],
    curriculumCategories: [],
    isSubscriptionProcess: false
}

// getters
const getters = {
    user: state => state.user,
    role: state => state.role,
    isAuthenticated: state => state.user,
    loading: state => state.loading,
    isSidebarOpen: state => state.isSidebarOpen,
    isSidebarReady: state => state.isSidebarReady,
    isNotificationsPanelOpen: state => state.isNotificationsPanelOpen,
    isSearchPanelOpen: state => state.isSearchPanelOpen,
    isMobileSubMenuOpen: state => state.isMobileSubMenuOpen,
    isMobileMainMenuOpen: state => state.isMobileMainMenuOpen,
    isBirthdatePickerInit: state => state.isBirthdatePickerInit,
    isClassDatePickerInit: state => state.isClassDatePickerInit,
    toaster: state => state.toaster,
    loader: state => state.loader,
    categories: state => state.categories,
    courses: state => state.courses,
    subjects: state => state.subjects,
    subject: state => state.subject,
    coursesByCategory: state => state.coursesByCategory,
    subjectsByCourse: state => state.subjectsByCourse,
    kocUUid: state => state.kocUUid,
    privateNotifications: state => state.privateNotifications,
    isReadNotification: state => state.readNotification,
    selectedEvent: state => state.selectedEvent,
    studyVideoCategories: state => state.studyVideoCategories,
    curriculumCategories: state => state.curriculumCategories,
    isSubscriptionProcess: state => state.isSubscriptionProcess
}

// mutations
const mutations = {
    SET_USER(state, payload) {
        // state.user = Object.assign({}, payload.user, { token: payload.token });
        state.user = payload
        localStorage.setItem('kl_user', JSON.stringify(state.user));
    },
    UPDATE_IS_AUTHENTICATED(state, payload) {
        state.loading = payload;
    },
    LOGOUT(state) {
        localStorage.removeItem('kl_user')
        localStorage.removeItem('kl_access_token')
        state.user = null;
        state.isAuthenticated = false;
    },
    UPDATE_LOADING(state, payload) {
        state.loading = payload;
    },
    SET_THEME(state, payload) {
        state.isDark = payload;
    },
    TOGGLE_THEME(state) {
        state.isDark = !state.isDark;
    },
    TOGGLE_SIBEBAR(state, payload) {
        state.isSidebarOpen = payload;
    },
    SIDEBAR_READY(state, payload) {
        state.isSidebarReady = payload;
    },
    TOGGLE_NOTIFICATION_PANNEL(state) {
        state.isNotificationsPanelOpen = !state.isNotificationsPanelOpen;
    },
    TOGGLE_SEARCH_PANNEL(state) {
        state.isSearchPanelOpen = !state.isSearchPanelOpen;
    },
    TOGGLE_MOBILE_SUB_MENU(state) {
        state.isMobileSubMenuOpen = !state.isMobileSubMenuOpen;
    },
    TOGGLE_MOBILE_MAIN_MENU(state) {
        state.isMobileMainMenuOpen = !state.isMobileMainMenuOpen;
    },
    BIRTHDATE_PICKER_INIT(state) {
        state.isBirthdatePickerInit = !state.isBirthdatePickerInit;
    },
    CLASSDATE_PICKER_INIT(state) {
        state.isClassDatePickerInit = !state.isClassDatePickerInit;
    },
    UPDATE_NOTIFICATIONS(state, payload) {
        state.notifications = payload;
    },
    UPDATE_PRIVATE_NOTIFICATIONS(state, payload) {
        state.privateNotifications = payload;
    },
    SHOW_TOASTER(state, payload){
        state.toaster = payload
    },
    TOGGLE_LOADER(state, payload){
        state.loader = !state.loader
    },
    UPDATE_CATEGORIES(state , payload){
        state.categories = payload
    },
    UPDATE_COURSES(state, payload){
        state.courses = payload
    },
    UPDATE_SUBJECTS(state, payload){
        state.subjects = payload
    },
    UPDATE_SUBJECT(state, payload){
        state.subject = payload
    },
    UPDATE_COURSES_BY_CATEGORY(state, payload){
        state.coursesByCategory = payload
    },
    UPDATE_SUBJECTS_BY_COURSE(state, payload){
        state.subjectsByCourse = payload
    },
    UPDATE_POINTS(state, points) {
        state.user.points_balance = points;
    },
    UPDATE_KOC_UUID(state, payload){
        state.kocUUid = payload
    },
    UPDATE_IS_READ_NOTIFICATION(state, payload) {
        state.isReadNotification = payload
    },
    UPDATE_SELECTED_EVENT(state, payload){
        state.selectedEvent = payload
    },
    UPDATE_STUDY_VIDEO_CATEGORIES(state, payload){
        state.studyVideoCategories = payload
    },
    UPDATE_CURRICULUM_CATEGORIES(state, payload){
        state.curriculumCategories = payload
    },
    UPDATE_SUBSCRIPTION_PROCESS(state, payload) {
        state.isSubscriptionProcess = payload;
    }
}

// actions
const actions = {
    async login({ commit }, payload) {
        // Login API
    
        await axios.post('/login', payload).then(async(response) =>{
            localStorage.setItem('kl_user_token', response.data.token);

            // if (response.status === 204) {
                const user = await axios.get('/v2/me')
                const userData = user.data
                const role = userData.user_roles.length <= 0 ? 'admin' : userData.user_roles[0]

                switch (role) {
                    case 'admin':
                        userData.role= role
                        commit('SET_USER',userData);
                        break;
                    case 'teacher':
                        userData.role= role
                        commit('SET_USER',userData);
                        break;
                    case 'student':
                        userData.role= role
                        userData.subscription = {
                            plan: 'Free',
                            expires_on: '06/07/2021'
                        }
                        userData.life_goals = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Netus augue dis volutpat vestibulum facilisis elit. Faucibus ultrices.'
                        userData.learning_goals = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Netus augue dis volutpat vestibulum facilisis elit. Faucibus ultrices.'
                        commit('SET_USER',userData);
                        break;
                }
                
                location.href = '/'
            // }
        })
       
    },
    async logout({ commit }) {
        await axios.post('/logout').then(() =>{
            commit('LOGOUT')
        })
    },
    
    getPrivateNotifications({ commit }, payload) {
        commit('UPDATE_PRIVATE_NOTIFICATIONS', payload.notifications);
    },

    getIsReadNotifications({ commit }, payload) {
        commit('UPDATE_IS_READ_NOTIFICATION', payload);
    },
    
    getNotifications({ commit }, payload) {
        switch (payload.role) {
            case 'student':
                const studentNotifications = [
                    { id: 1, title: 'キャンセルしました', details: 'のオンラインレッスンをキャンセルしました。', date: '2021-08-28', time: '13:00 JST', status: 1 },
                    { id: 2, title: 'キャンセルしました', details: 'のオンラインレッスンをキャンセルしました。', date: '2021-08-28', time: '13:00 JST', status: 0 },
                    { id: 3, title: 'キャンセルしました', details: 'のオンラインレッスンをキャンセルしました。', date: '2021-08-28', time: '13:00 JST', status: 1 },
                    { id: 4, title: 'キャンセルしました', details: 'のオンラインレッスンをキャンセルしました。', date: '2021-08-28', time: '13:00 JST', status: 0 },
                    { id: 5, title: 'キャンセルしました', details: 'のオンラインレッスンをキャンセルしました。', date: '2021-08-28', time: '13:00 JST', status: 0 },
                    { id: 6, title: 'キャンセルしました', details: 'のオンラインレッスンをキャンセルしました。', date: '2021-08-28', time: '13:00 JST', status: 1 },
                    { id: 7, title: 'キャンセルしました', details: 'のオンラインレッスンをキャンセルしました。', date: '2021-08-28', time: '13:00 JST', status: 0 },
                    { id: 8, title: 'キャンセルしました', details: 'のオンラインレッスンをキャンセルしました。', date: '2021-08-28', time: '13:00 JST', status: 1 },
                    { id: 9, title: 'キャンセルしました', details: 'のオンラインレッスンをキャンセルしました。', date: '2021-08-28', time: '13:00 JST', status: 0 },
                    { id: 10, title: 'キャンセルしました', details: 'のオンラインレッスンをキャンセルしました。', date: '2021-08-28', time: '13:00 JST', status: 1 },
                    { id: 11, title: 'キャンセルしました', details: 'のオンラインレッスンをキャンセルしました。', date: '2021-08-28', time: '13:00 JST', status: 1 },
                    { id: 12, title: 'キャンセルしました', details: 'のオンラインレッスンをキャンセルしました。', date: '2021-08-28', time: '13:00 JST', status: 0 },
                    { id: 13, title: 'キャンセルしました', details: 'のオンラインレッスンをキャンセルしました。', date: '2021-08-28', time: '13:00 JST', status: 0 },
                    { id: 14, title: 'キャンセルしました', details: 'のオンラインレッスンをキャンセルしました。', date: '2021-08-28', time: '13:00 JST', status: 0 },
                ];

                commit('UPDATE_NOTIFICATIONS', studentNotifications);
                break;
            case 'teacher':
                const teacherNotifications = [
                    { id: 1, title: 'Online Lesson Cancelled', description: '久米 誓 cancelled a reservation', timeElapsed: '1ヶ月前', date: '2021-08-28', time: '13:00 JST', status: 0 },
                    { id: 2, title: 'Online Lessons Reserved', description: '久米 誓 reserved a slot', timeElapsed: '1ヶ月前', date: '2021-08-28', time: '13:00 JST', status: 1 },
                    { id: 3, title: 'Online Lesson Cancelled', description: '久米 誓 cancelled a reservation', timeElapsed: '1ヶ月前', date: '2021-08-28', time: '13:00 JST', status: 0 },
                    { id: 4, title: 'Online Lessons Reserved', description: '久米 誓 reserved a slot', timeElapsed: '1ヶ月前', date: '2021-08-28', time: '13:00 JST', status: 1 },
                    { id: 5, title: 'Online Lesson Cancelled', description: '久米 誓 cancelled a reservation', timeElapsed: '1ヶ月前', date: '2021-08-28', time: '13:00 JST', status: 0 },
                    { id: 6, title: 'Online Lessons Reserved', description: '久米 誓 reserved a slot', timeElapsed: '1ヶ月前', date: '2021-08-28', time: '13:00 JST', status: 1 },
                    { id: 7, title: 'Online Lesson Cancelled', description: '久米 誓 cancelled a reservation', timeElapsed: '1ヶ月前', date: '2021-08-28', time: '13:00 JST', status: 0 },
                    { id: 8, title: 'Online Lessons Reserved', description: '久米 誓 reserved a slot', timeElapsed: '1ヶ月前', date: '2021-08-28', time: '13:00 JST', status: 1 },
                    { id: 9, title: 'Online Lesson Cancelled', description: '久米 誓 cancelled a reservation', timeElapsed: '1ヶ月前', date: '2021-08-28', time: '13:00 JST', status: 0 },
                    { id: 10, title: 'Online Lessons Reserved', description: '久米 誓 reserved a slot', timeElapsed: '1ヶ月前', date: '2021-08-28', time: '13:00 JST', status: 1 },
                    { id: 11, title: 'Online Lesson Cancelled', description: '久米 誓 cancelled a reservation', timeElapsed: '1ヶ月前', date: '2021-08-28', time: '13:00 JST', status: 0 },
                    { id: 12, title: 'Online Lessons Reserved', description: '久米 誓 reserved a slot', timeElapsed: '1ヶ月前', date: '2021-08-28', time: '13:00 JST', status: 1 },
                ];

                commit('UPDATE_NOTIFICATIONS', teacherNotifications);
                break;
            case 'admin':
                const adminNotifications = [
                    { id: 1, title: 'Online Lesson Cancelled', description: '久米 誓 cancelled a reservation', timeElapsed: '1ヶ月前', date: '2021-08-28', time: '13:00 JST', status: 0 },
                    { id: 2, title: 'Online Lessons Reserved', description: '久米 誓 reserved a slot', timeElapsed: '1ヶ月前', date: '2021-08-28', time: '13:00 JST', status: 1 },
                    { id: 3, title: 'Online Lesson Cancelled', description: '久米 誓 cancelled a reservation', timeElapsed: '1ヶ月前', date: '2021-08-28', time: '13:00 JST', status: 0 },
                    { id: 4, title: 'Online Lessons Reserved', description: '久米 誓 reserved a slot', timeElapsed: '1ヶ月前', date: '2021-08-28', time: '13:00 JST', status: 1 },
                    { id: 5, title: 'Online Lesson Cancelled', description: '久米 誓 cancelled a reservation', timeElapsed: '1ヶ月前', date: '2021-08-28', time: '13:00 JST', status: 0 },
                    { id: 6, title: 'Online Lessons Reserved', description: '久米 誓 reserved a slot', timeElapsed: '1ヶ月前', date: '2021-08-28', time: '13:00 JST', status: 1 },
                    { id: 7, title: 'Online Lesson Cancelled', description: '久米 誓 cancelled a reservation', timeElapsed: '1ヶ月前', date: '2021-08-28', time: '13:00 JST', status: 0 },
                    { id: 8, title: 'Online Lessons Reserved', description: '久米 誓 reserved a slot', timeElapsed: '1ヶ月前', date: '2021-08-28', time: '13:00 JST', status: 1 },
                    { id: 9, title: 'Online Lesson Cancelled', description: '久米 誓 cancelled a reservation', timeElapsed: '1ヶ月前', date: '2021-08-28', time: '13:00 JST', status: 0 },
                    { id: 10, title: 'Online Lessons Reserved', description: '久米 誓 reserved a slot', timeElapsed: '1ヶ月前', date: '2021-08-28', time: '13:00 JST', status: 1 },
                    { id: 11, title: 'Online Lesson Cancelled', description: '久米 誓 cancelled a reservation', timeElapsed: '1ヶ月前', date: '2021-08-28', time: '13:00 JST', status: 0 },
                    { id: 12, title: 'Online Lessons Reserved', description: '久米 誓 reserved a slot', timeElapsed: '1ヶ月前', date: '2021-08-28', time: '13:00 JST', status: 1 },
                ];

                commit('UPDATE_NOTIFICATIONS', adminNotifications);
                break;
            default:
                commit('UPDATE_NOTIFICATIONS', []);
        }
    },
    getXSRFToken() {
        axios.get('http://35.77.229.157/v2/sanctum/xsrf-cookie')
    },
    toggleSideBar({ commit }, payload) {
        commit('TOGGLE_SIBEBAR', payload)
    },
    sideBarReady({ commit }, payload) {
        commit('SIDEBAR_READY', payload)
    },
    async getUser({commit}, payload){
        return new Promise((resolve, reject) => {
            axios.get('/v2/me').then(async (response) => {
                const userData = response.data
                const role = userData.user_roles.length <= 0 ? 'admin' : userData.user_roles[0]

                switch (role) {
                    case 'admin':
                        userData.role= role
                        break;
                    case 'teacher':
                        userData.role= role
                        break;
                    case 'student':
                        userData.role= role
                        userData.subscription = {
                            plan: 'Free',
                            expires_on: '06/07/2021'
                        }
                        userData.life_goals = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Netus augue dis volutpat vestibulum facilisis elit. Faucibus ultrices.'
                        userData.learning_goals = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Netus augue dis volutpat vestibulum facilisis elit. Faucibus ultrices.'
                        break;
        
                }

                commit('SET_USER',userData);
                resolve(userData)
            }).catch((error) => {
                reject(error.response.data)
            })
        })
    },
    showToaster({commit}, payload){
        commit('SHOW_TOASTER', payload)
    },
    toggleLoader({commit},payload){
        commit('TOGGLE_LOADER')
    },
    async getCategoriesByRestriction({commit}, restriction_type){
        await axios.get('/v2/categories?restriction_type='+ restriction_type).then(response =>{
            switch(restriction_type){
                case 'study+video':
                    commit('UPDATE_STUDY_VIDEO_CATEGORIES', response.data.categories)
                    break
                case 'curriculum':
                    commit('UPDATE_CURRICULUM_CATEGORIES', response.data.categories)
                    break
                default:
                    commit('UPDATE_CATEGORIES', response.data.categories)
                    break;
            }
 
        })
    },
    async getCategories({commit}){
        await axios.get('/v2/categories').then(response =>{
            commit('UPDATE_CATEGORIES', response.data.categories)
        }).catch(async(error) => {
            commit('UPDATE_CATEGORIES', [])
        })
    },
    async getCourses({commit}){
        await axios.get('/v2/courses').then(response =>{
            commit('UPDATE_COURSES', response.data.courses)
        }).catch(async(error) => {
            commit('UPDATE_COURSES', [])
        })
    },
    async getCoursesByRestriction({commit}, restriction_type){
        await axios.get('/v2/courses?order=DESC&study_abroad=0&restriction_type='+ restriction_type).then(response =>{
            commit('UPDATE_COURSES', response.data.courses)
        }).catch(async(error) => {
            commit('UPDATE_COURSES', [])
        })
    },
    async getStudyAbroadCourses({commit}){
        await axios.get('/v2/courses?order=DESC&study_abroad=1&restriction_type=study+video').then(response =>{
            commit('UPDATE_COURSES', response.data.courses)
        }).catch(async(error) => {
            commit('UPDATE_COURSES', [])
        })
    },
    async getCoursesByCategory({commit}, payload){
        await axios.get('/v2/categories/' + payload + '/courses').then(response =>{
            commit('UPDATE_COURSES_BY_CATEGORY', response.data.courses)
        }).catch(async(error) => {
            commit('UPDATE_COURSES_BY_CATEGORY', [])
        })
    },
    async getSubjects({commit}, payload){
        await axios.get('/v2/subjects?with_points_cost=1').then(response =>{
            commit('UPDATE_SUBJECTS', response.data.subjects)
        }).catch(async(error) => {
            commit('UPDATE_SUBJECTS', [])
        })
    },
    async getSubjectsByCourse({commit}, payload){
        await axios.get('/v2/courses/' + payload + '/subjects?with_points_cost=1').then(response =>{
            commit('UPDATE_SUBJECTS_BY_COURSE', response.data.subjects)
        }).catch(async(error) => {
            commit('UPDATE_SUBJECTS_BY_COURSE', [])
        })
    },
    async getSubjectsByCourseRestrictions({commit}, payload){
        await axios.get('/v2/courses/' + payload.uuid + '/subjects?with_points_cost=1&with_videos=1&restriction_type=' + payload.restriction_type).then(response =>{
            commit('UPDATE_SUBJECTS_BY_COURSE', response.data.subjects)
        }).catch(async(error) => {
            commit('UPDATE_SUBJECTS_BY_COURSE', [])
        })
    },
    async getSubject({commit}, payload){
        await axios.get('/v2/subjects/'+ payload).then(response =>{
            commit('UPDATE_SUBJECT', response.data.subject)
        }).catch(async(error) => {
            commit('UPDATE_SUBJECT', {})
        })
    },
    async getSubjectsWithVideos({commit}, payload){
        await axios.get('/v2/subjects?with_videos=1&with_watch_history=1').then(response =>{
            commit('UPDATE_SUBJECTS', response.data.subjects)
        }).catch(async(error) => {
            commit('UPDATE_SUBJECTS', [])
        })
    },
    async getSubjectWithVideo({commit}, payload){
        await axios.get('/v2/subjects/'+ payload +'?with_videos=1&with_watch_history=1&with_overall_progress=1').then(response =>{
            commit('UPDATE_SUBJECT', response.data.subject)
        }).catch(async(error) => {
            commit('UPDATE_SUBJECT', {})
        })
    },
    async getCurrentPoints({ commit }) {
        try {
            const response = await axios.get('/v2/me');
            commit('UPDATE_POINTS', response.data.points_balance);
        } catch (error) {
            // TODO: handle error
        }
    },
    setKOCUUid({commit}, payload){
        commit('UPDATE_KOC_UUID', payload)
    },
    setSelectedEvent({commit}, payload){
        commit('UPDATE_SELECTED_EVENT', payload)
    }
}

export default {
    state,
    getters,
    mutations,
    actions
}