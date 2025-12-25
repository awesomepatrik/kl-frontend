// state
const state = {
    videoList: [],
    testQuestionare: {
        title: null,
        questions: []
    },
    upgradePlan: {
        open: false,
        type: null
    }
}

// getters
const getters = {
    videoList: state => state.videoList,
    testQuestionare: state => state.testQuestionare,
    upgradePlan: state => state.upgradePlan
}

// mutations
const mutations = {
    UPDATE_VIDEO_LIST(state, payload) {
        state.videoList = payload;
    },
    UPDATE_TEST_QUESTIONARE(state, payload) {
        state.testQuestionare =  Object.assign(state.testQuestionare, payload)
    },
    SET_UPGRADE_PLAN(state, payload) {
        state.upgradePlan =  payload
    },
}

// actions
const actions = {
    getVideoList({commit}){
        const videos = [
            { id: 1, title: 'IT復習動画', time: '10:00' },
            { id: 2, title: '英語レッスン', time: '24:00' },
            { id: 3, title: 'ITレッスン', time: '20:00' },
            { id: 4, title: 'esportsレッスン', time: '13:00' },
            { id: 5, title: '英語学習動画', time: '9:00' },
            { id: 6, title: 'IT学習動画', time: '6:00' },
        ];

        commit('UPDATE_VIDEO_LIST', videos);
    },

    getTestQuestionare({commit}, payload) {
        const tests = {
            title: 'IT復習動画',
            questions: [
                {
                    question: '問1 : いいからさっき盗ったモノを、カバンの中から出しなさい?',
                    choices: ['回答 A', '回答 B', '回答 C', '回答 D']
                }, {
                    question: '問2 : いいからさっき盗ったモノを、カバンの中から出しなさい?',
                    choices: ['回答 A', '回答 B', '回答 C', '回答 D']
                }, {
                    question: '問3 : いいからさっき盗ったモノを、カバンの中から出しなさい?',
                    choices: ['回答 A', '回答 B', '回答 C', '回答 D']
                }, {
                    question: '問4 : いいからさっき盗ったモノを、カバンの中から出しなさい?',
                    choices: ['回答 A', '回答 B', '回答 C', '回答 D']
                }, {
                    question: '問5 : いいからさっき盗ったモノを、カバンの中から出しなさい?',
                    choices: ['回答 A', '回答 B', '回答 C', '回答 D']
                }, {
                    question: '問6 : いいからさっき盗ったモノを、カバンの中から出しなさい?',
                    choices: ['回答 A', '回答 B', '回答 C', '回答 D']
                }, {
                    question: '問7 : いいからさっき盗ったモノを、カバンの中から出しなさい?',
                    choices: ['回答 A', '回答 B', '回答 C', '回答 D']
                }, {
                    question: '問8 : いいからさっき盗ったモノを、カバンの中から出しなさい?',
                    choices: ['回答 A', '回答 B', '回答 C', '回答 D']
                },
            ]
        };

        commit('UPDATE_TEST_QUESTIONARE', tests);
    },

    setUpgradePlan({commit}, payload) {
        commit('SET_UPGRADE_PLAN', payload)
    }
}

export default {
    state,
    getters,
    mutations,
    actions
}