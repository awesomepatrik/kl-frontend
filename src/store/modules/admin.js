// state
const state = {
    adminTeacherSchedules:[],
    studentManagementList:[],
    onlineCampRestrictions:[]
}

// getters
const getters = {
    adminTeacherSchedules: state => state.adminTeacherSchedules,
    studentManagementList: state => state.studentManagementList,
    onlineCampRestrictions: state => state.onlineCampRestrictions
}
// mutations
const mutations = {
    GET_ADMIN_TEACHER_SCHEDULE(state, payload) {
        state.adminTeacherSchedules = payload;
    },
    GET_STUDENT_MANAGEMENT_LIST(state, payload){
        state.studentManagementList = payload
    },
    GET_ONLINE_CAMP_RESTRICTIONS(state, payload){
        state.onlineCampRestrictions = payload
    }
}

// actions
const actions = {
    getAdminTeacherSchedules({commit}, payload){
        const test = []
        for(let i = 1; i <= 12; i++){
            let data = {
                id: 1331,
                teacher_name:'Sample Name',
                teacher_email:'chikau@kredo.jp',
                student:'Shinsato Amaya',
                course_category:'Category A',
                course:'Course A',
                start_time_ph:'2021-07-28 | 11:00',
                start_time_jp:'2021-07-28 | 12:00',
                status:1
            }
            if(i % 2 === 0){
                data.id = data.id + i
                data.status = 0
                test.push(data)
            }else{
                data.id = data.id + i
                data.status = 1
                test.push(data)
            }
        }
        commit('GET_ADMIN_TEACHER_SCHEDULE', test);
    },
    getStudentManagementList({commit}, payload){
        const test = []
        for(let i = 1; i <= 10; i++){
            const data =  {
                id: 1330,
                student_id:'K1721912712',
                email:'chikau@kredo.jp',
                japanese_name:'山田　太郎',
                english_name:'Chikau Kume',
                account_type:'7',
                total_points:'5000',
                date_created:'2021-07-28 | 12:00',
                start_date:'2021-07-30',
            }
            data.id = data.id + i;
            test.push(data)

        }
        commit('GET_STUDENT_MANAGEMENT_LIST',test)
    },
    getOnlineCampRestrictions({commit},payload){
        const test = []
        for(let i = 1; i <= 12; i++){
            let data = {
                id: 1,
                course_name: 'English',
                checked: true,
                restrictions: [
                    {
                        id: 1,
                        name: 'Study Video',
                        checked: false,
                        items: [
                            {
                                id: 1,
                                student_type: 'Pre-Student',
                                checked: true,
                                courses: [
                                    {
                                        id: 1,
                                        course_name: 'English',
                                        checked: false,
                                        course_items: [
                                            {id: 1, sub_course_item: 'General English', checked: false},
                                            {id: 2, sub_course_item: 'Business English', checked: false},
                                            {id: 3, sub_course_item: 'IT English', checked: false},
                                            {id: 4, sub_course_item: 'Level Check Test', checked: false},
                                            {id: 5, sub_course_item: 'KDM', checked: false},
                                        ]
                                    },
                                    {
                                        id: 2,
                                        course_name: 'IT',
                                        checked: false,
                                        course_items: []
                                    },
                                    {
                                        id: 3,
                                        course_name: 'Esports',
                                        checked: false,
                                        course_items: []
                                    },
                                    {
                                        id: 4,
                                        course_name: 'Personal Class',
                                        checked: false,
                                        course_items: []
                                    },
                                ]
                            },
                            {
                                id: 2,
                                student_type: 'Student',
                                checked: false,
                                courses: [
                                    {
                                        id: 1,
                                        course_name: 'English',
                                        checked: false,
                                        course_items: [
                                            {id: 1, sub_course_item: 'General English', checked: false},
                                            {id: 2, sub_course_item: 'Business English', checked: false},
                                            {id: 3, sub_course_item: 'IT English', checked: false},
                                            {id: 4, sub_course_item: 'Level Check Test', checked: false},
                                            {id: 5, sub_course_item: 'KDM', checked: false},
                                        ]
                                    },
                                    {
                                        id: 2,
                                        course_name: 'IT',
                                        checked: false,
                                        course_items: []
                                    },
                                    {
                                        id: 3,
                                        course_name: 'Esports',
                                        checked: false,
                                        course_items: []
                                    },
                                    {
                                        id: 4,
                                        course_name: 'Personal Class',
                                        checked: false,
                                        course_items: []
                                    },
                                ]
                            },
                            {
                                id: 3,
                                student_type: 'Graduated',
                                checked: false,
                                courses: [
                                    {
                                        id: 1,
                                        course_name: 'English',
                                        checked: false,
                                        course_items: [
                                            {id: 1, sub_course_item: 'General English', checked: false},
                                            {id: 2, sub_course_item: 'Business English', checked: false},
                                            {id: 3, sub_course_item: 'IT English', checked: false},
                                            {id: 4, sub_course_item: 'Level Check Test', checked: false},
                                            {id: 5, sub_course_item: 'KDM', checked: false},
                                        ]
                                    },
                                    {
                                        id: 2,
                                        course_name: 'IT',
                                        checked: false,
                                        course_items: []
                                    },
                                    {
                                        id: 3,
                                        course_name: 'Esports',
                                        checked: false,
                                        course_items: []
                                    },
                                    {
                                        id: 4,
                                        course_name: 'Personal Class',
                                        checked: false,
                                        course_items: []
                                    },
                                ]
                            }
                        ],
                    },
                    {
                        id: 2,
                        name: 'Online Lesson',
                        checked: false,
                        items: [
                            {
                                id: 1,
                                student_type: 'Pre-Student',
                                checked: true,
                                courses: [
                                    {
                                        id: 1,
                                        course_name: 'English',
                                        checked: false,
                                        course_items: [
                                            {id: 1, sub_course_item: 'General English', checked: false},
                                            {id: 2, sub_course_item: 'Business English', checked: false},
                                            {id: 3, sub_course_item: 'IT English', checked: false},
                                            {id: 4, sub_course_item: 'Level Check Test', checked: false},
                                            {id: 5, sub_course_item: 'KDM', checked: false},
                                        ]
                                    },
                                    {
                                        id: 2,
                                        course_name: 'IT',
                                        checked: false,
                                        course_items: []
                                    },
                                    {
                                        id: 3,
                                        course_name: 'Esports',
                                        checked: false,
                                        course_items: []
                                    },
                                    {
                                        id: 4,
                                        course_name: 'Personal Class',
                                        checked: false,
                                        course_items: []
                                    },
                                ]
                            },
                            {
                                id: 2,
                                student_type: 'Student',
                                checked: false,
                                courses: [
                                    {
                                        id: 1,
                                        course_name: 'English',
                                        checked: false,
                                        course_items: [
                                            {id: 1, sub_course_item: 'General English', checked: false},
                                            {id: 2, sub_course_item: 'Business English', checked: false},
                                            {id: 3, sub_course_item: 'IT English', checked: false},
                                            {id: 4, sub_course_item: 'Level Check Test', checked: false},
                                            {id: 5, sub_course_item: 'KDM', checked: false},
                                        ]
                                    },
                                    {
                                        id: 2,
                                        course_name: 'IT',
                                        checked: false,
                                        course_items: []
                                    },
                                    {
                                        id: 3,
                                        course_name: 'Esports',
                                        checked: false,
                                        course_items: []
                                    },
                                    {
                                        id: 4,
                                        course_name: 'Personal Class',
                                        checked: false,
                                        course_items: []
                                    },
                                ]
                            },
                            {
                                id: 3,
                                student_type: 'Graduated',
                                checked: false,
                                courses: [
                                    {
                                        id: 1,
                                        course_name: 'English',
                                        checked: false,
                                        course_items: [
                                            {id: 1, sub_course_item: 'General English', checked: false},
                                            {id: 2, sub_course_item: 'Business English', checked: false},
                                            {id: 3, sub_course_item: 'IT English', checked: false},
                                            {id: 4, sub_course_item: 'Level Check Test', checked: false},
                                            {id: 5, sub_course_item: 'KDM', checked: false},
                                        ]
                                    },
                                    {
                                        id: 2,
                                        course_name: 'IT',
                                        checked: false,
                                        course_items: []
                                    },
                                    {
                                        id: 3,
                                        course_name: 'Esports',
                                        checked: false,
                                        course_items: []
                                    },
                                    {
                                        id: 4,
                                        course_name: 'Personal Class',
                                        checked: false,
                                        course_items: []
                                    },
                                ]
                            }
                        ],
                    }
                ]
            }
            if(i % 2 === 0){
                data.id = i
                data.course_name = 'IT'
                test.push(data)
            }else{
                data.id = i
                data.course_name = 'English'
                test.push(data)
            }
        }
        commit('GET_ONLINE_CAMP_RESTRICTIONS',test)
    }
}

export default {
    state,
    getters,
    mutations,
    actions
}