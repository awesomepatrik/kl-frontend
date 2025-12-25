// state
const state = {
    teachersNotification:[],
    teacherLessons:[],
    teacherSchedules:[],
    teacherCourses:[],
    teacherCourse:{},
    subjects:[],
    reservationCache:{},
}

// getters
const getters = {
    teachersNotification: state => state.teachersNotification,
    teacherLessons: state => state.teacherLessons,
    teacherSchedules: state => state.teacherSchedules,
    teacherCourses: state => state.teacherCourses,
    teacherCourse: state => state.teacherCourse,
    teacherSubjects: state => state.subjects,
    reservationCache: state => state.reservationCache
}

// mutations
const mutations = {
    UPDATE_TEACHER_NOTIFICATION(state, payload){
        state.teachersNotification = payload;
    },
    UPDATE_TEACHER_LESSONS(state, payload){
        state.teacherLessons = payload;
    },
    UPDATE_TEACHER_SCHEDULES(state, payload){
        state.teacherSchedules = payload;
    },
    UPDATE_TEACHER_COURSE(state, payload){
        state.teacherCourse = payload;
    },
    UPDATE_TEACHER_COURSES(state, payload){
        state.teacherCourses = payload;
    },
    UPDATE_TEACHER_SUBJECTS(state, payload){
        state.teacherSubjects = payload
    },
    UPDATE_RESERVATION_CACHE(state, {reserved_id, data}){
        state.reservationCache[reserved_id] = data
    }
}

// actions
const actions = {
    getTeacherLessons({commit}, payload){
        const tests = [
            {id:0,title:'Personal Class', date:'2021-11-24'},
            {id:0,title:'Personal Class', date:'2021-11-24'},
            {id:0,title:'Personal Class', date:'2021-11-24'},
            {id:0,title:'Personal Class', date:'2021-11-24'},
            {id:0,title:'Personal Class', date:'2021-11-24'},
            {id:0,title:'Personal Class', date:'2021-11-24'},
            {id:0,title:'Personal Class', date:'2021-11-24'},
            {id:0,title:'Personal Class', date:'2021-11-24'},
            {id:0,title:'Personal Class', date:'2021-11-24'},
            {id:0,title:'Personal Class', date:'2021-11-24'},
            {id:0,title:'Personal Class', date:'2021-11-24'},
            {id:0,title:'Personal Class', date:'2021-11-24'},
            {id:0,title:'Personal Class', date:'2021-11-24'},
        ];

        commit('UPDATE_TEACHER_LESSONS', tests);
    },

    async getTeacherSchedules({commit}, payload){
        await axios.get('/v2/teachers/'+ payload.user_id+'/schedules?start_date='+ payload.start + '&end_date=' + payload.end).then(async (response) =>{
            if(response.data.length > 0){
                commit('UPDATE_TEACHER_SCHEDULES', response.data);
            }
        })
    },

    async getTeacherCourses({commit}, payload){
        const endpoint = payload ? '/v2/courses?sort='+payload : '/v2/courses'

        await axios.get(endpoint).then(async (response) =>{
            commit('UPDATE_TEACHER_COURSES',response.data.courses)
        })
    },
    async getTeacherCourse({commit}, payload){
        const course = state.teacherCourses.find(x => x.id === parseInt(payload))       
        commit('UPDATE_TEACHER_COURSE',course)
    
    },
    async getTeacherSubjects({commit}, payload){
        await axios.get('/v2/teachers/'+ payload.user_id+ '/subjects').then(response =>{
            commit('UPDATE_TEACHER_SUBJECTS',response.data)
        })
    },
    updateTeacherCourse({commit},payload){
        let courses = state.teacherCourses
        if(payload.id){
            courses.find(x => x.id === parseInt(payload.id)).course = payload.course
            courses.find(x => x.id === parseInt(payload.id)).slug = payload.slug
            courses.find(x => x.id === parseInt(payload.id)).days = payload.days
            courses.find(x => x.id === parseInt(payload.id)).subjects = payload.subjects
        }else{
            payload.id = courses.length +1;
            courses.push(payload)
        }

        commit('UPDATE_TEACHER_COURSE',courses)
    },

    getReservationCache({commit}, payload){
        commit('UPDATE_RESERVATION_CACHE', payload)
    },
}

export default {
    state,
    getters,
    mutations,
    actions
}