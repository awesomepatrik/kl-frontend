export const getMonthsCreditCard = () =>{
    return [
        {value: 1, text: 'Jan'},
        {value: 2, text: 'Feb'},
        {value: 3, text: 'Mar'},
        {value: 4, text: 'Apr'},
        {value: 5, text: 'May'},
        {value: 6, text: 'Jun'},
        {value: 7, text: 'Jul'},
        {value: 8, text: 'Aug'},
        {value: 9, text: 'Sep'},
        {value: 10, text: 'Oct'},
        {value: 11, text: 'Nov'},
        {value: 12, text: 'Dec'},
    ]
}

export const getMonthsAsNumber = () =>{
    return [
        {value: 1, text: '01'},
        {value: 2, text: '02'},
        {value: 3, text: '03'},
        {value: 4, text: '04'},
        {value: 5, text: '05'},
        {value: 6, text: '06'},
        {value: 7, text: '07'},
        {value: 8, text: '08'},
        {value: 9, text: '09'},
        {value: 10, text: '10'},
        {value: 11, text: '11'},
        {value: 12, text: '12'},
    ]
}

export const getYearsCreditCard = () =>{
    let currentYear = new Date().getFullYear();
    let yearTo =  new Date().getFullYear() + 50;
    let years = []
    while (currentYear <= yearTo) {
        years.push({
            value: currentYear,
            text: currentYear
        })
        currentYear += 1;
    }

    return years
}

export const getLevelOptions = () =>{
    let currentNumber = 1
    let options = []
    while (currentNumber <= 7) {
        options.push({
            value: currentNumber,
            text: 'LEVEL ' + currentNumber
        })
        currentNumber += 1;
    }

    return options
}

export const getGenderOptions = () =>{
    return [
        {value:'M', text:'男性'},
        {value:'F', text:'女性'}
    ]
}

export const reservationStatusOptions = () =>{
    return [
        {value: null, text: 'Not Reserved'},
        {value: 'confirmed', text: 'Confirmed'},
        {value: 'attended', text: 'Attended'},
        {value: 'no show', text: 'No Show'},
        {value: 'cancelled', text: 'Cancelled'},
    ]
}

export const subjectUuidOptions =  async() =>{
    const response = await axios.get('/v2/subjects')
    return response.data.subjects.map((item) =>{
        return {
            value: item.uuid,
            text: item.name
        }
    })
}

export const subjectTagOptions = async() => {
    const response = await axios.get('/v2/tags')
    return response.data.map((item) =>{
        return {
            value: item.name.en || item.name.ja,
            text: item.name.en || item.name.ja
        }
    })
}

export const subjectTagIdOptions = async() => {
    const response = await axios.get('/v2/tags')
    return response.data.map((item) =>{
        return {
            value: item.id,
            text: item.name.en
        }
    })
}

export const teacherCodeOptions =  async() =>{
    const response = await axios.get('/v2/teachers')
    return response.data.map((item) =>{
        return {
            value: item.uuid,
            text: item.name_en + ' - ' + item.code
        }
    })
}

export const teacherUuidOptions =  async() =>{
    const response = await axios.get('/v2/teachers')
    return response.data.map((item) =>{
        return {
            value: item.uuid,
            text: item.name_en
        }
    })
}

export const teacherUuidWithSubjectOptions =  async() =>{
    const response = await axios.get('/v2/teachers?with_subjects=1')
    return response.data.map((item) =>{
        return {
            value: item.uuid,
            text: item.name_en
        }
    })
}

export const teacherUuidBySubjectsOptions =  async(queryParams) =>{
    const response = await axios.get('/v2/teachers', {params: queryParams})
    return response.data.map((item) =>{
        return {
            value: item.uuid,
            text: item.name_en
        }
    })
}

export const teacherIdOptions =  async() =>{
    const response = await axios.get('/v2/teachers')
    return response.data.map((item) =>{
        return {
            value: item.id,
            text: item.name_en
        }
    })
}

export const teacherIdWithSubjectOptions =  async() =>{
    const response = await axios.get('/v2/teachers?with_subjects=1')
    return response.data.map((item) =>{
        return {
            value: item.id,
            text: item.name_en
        }
    })
}

export const teacherIdBySubjectsOptions =  async(queryParams) =>{
    const response = await axios.get('/v2/teachers', {params: queryParams})
    return response.data.map((item) =>{
        return {
            value: item.id,
            text: item.name_en
        }
    })
}

export const studentIdOptions =  async() =>{
    const response = await axios.get('/v2/students')
    return response.data.map((item) =>{
        return {
            value: item.id,
            text: item.name_en
        }
    })
}

export const studentCodeOptions =  async() =>{
    const response = await axios.get('/v2/students')
    return response.data.map((item) =>{
        return {
            value: item.uuid,
            text: item.name_en + ' - ' + item.code
        }
    })
}

export const studentUuidOptions =  async() =>{
    const response = await axios.get('/v2/students')
    return response.data.map((item) =>{
        return {
            value: item.uuid,
            text: item.name_en
        }
    })
}

export const studentUuidJaOptions =  async() =>{
    const response = await axios.get('/v2/students')
    return response.data.map((item) =>{
        return {
            value: item.uuid,
            text: item.name_ja
        }
    })
}

export const studentUuidEmailOptions =  async() =>{
    const response = await axios.get('/v2/students')
    return response.data.map((item) =>{
        return {
            value: item.uuid,
            text: item.email
        }
    })
}

export const categoryOptions = async() =>{
    const response = await axios.get('/v2/categories')
    return response.data.categories.map((item) =>{
        return {
            value: item.id,
            text: item.name
        }
    })
}

export const categoryUuidOptions = async() =>{
    const response = await axios.get('/v2/categories')
    return response.data.categories.map((item) =>{
        return {
            value: item.uuid,
            text: item.name
        }
    })
}

export const categoryRestrictionOptions = async(restriction_type) =>{
    const response = await axios.get('/v2/categories?restriction_type=' + restriction_type)
    return response.data.categories.map((item) =>{
        return {
            value: item.id,
            text: item.name
        }
    })
}

export const courseIdOptions =  async() =>{
    const response = await axios.get('/v2/courses')
    return response.data.courses.map((item) =>{
        return {
            value: item.id,
            text: item.name
        }
    })
}

export const courseIdNonStudyAbroadOptions =  async() =>{
    const response = await axios.get('/v2/courses')
    return response.data.courses.filter(x => x.is_study_abroad_course === 0).map((item) =>{
        return {
            value: item.id,
            text: item.name
        }
    })
}

export const courseUidOptions =  async() =>{
    const response = await axios.get('/v2/courses')
    return response.data.courses.map((item) =>{
        return {
            value: item.uuid,
            text: item.name
        }
    })
}

export const courseIdStudyVideoOptions = async() => {
    const response = await axios.get('/v2/courses?order=DESC&study_abroad=0&restriction_type=study+video')
    return response.data.courses.map((item) =>{
        return {
            value: item.id,
            text: item.name
        }
    })
}

export const courseIdStudyAbroadOptions = async() => {
    const response = await axios.get('/v2/courses?order=ASC&study_abroad=1&restriction_type=study+video')
    return response.data.courses.map((item) =>{
        return {
            value: item.id,
            text: item.name
        }
    })
}

export const courseUuidStudyVideoOptions = async() => {
    const response = await axios.get('/v2/courses?order=DESC&study_abroad=0&restriction_type=study+video')
    return response.data.courses.map((item) =>{
        return {
            value: item.uuid,
            text: item.name
        }
    })
}

export const courseUuidStudyAbroadOptions = async() => {
    const response = await axios.get('/v2/courses?order=ASC&study_abroad=1&restriction_type=study+video')
    return response.data.courses.map((item) =>{
        return {
            value: item.uuid,
            text: item.name
        }
    })
}

export const courseByCategoryOptions = async(category_id) =>{
    const response = await axios.get('/v2/categories/' + category_id +'/courses')
    return response.data.courses.map((item) =>{
        return {
            value: item.uuid,
            text: item.name
        }
    })
}

export const courseByCategoryRestrictionOptions = async(category_id, restriction_type) =>{
    const response = await axios.get('/v2/categories/' + category_id +'/courses?restriction_type='+ restriction_type)
    return response.data.courses.map((item) =>{
        return {
            value: item.uuid,
            text: item.name
        }
    })
}

export const coursesByRestrictionOptions = async(restriction_type) =>{
    const response = await axios.get('/v2/courses?order=DESC&study_abroad=0&restriction_type='+ restriction_type)
    return response.data.courses.map((item) =>{
        return {
            value: item.uuid,
            text: item.name
        }
    })
}

export const courseStudyAbroadIdOptions = async() =>{
    const response = await axios.get('/v2/courses?order=ASC&study_abroad=1&restriction_type=study+video')
    return response.data.courses.map((item) =>{
        return {
            value: item.id,
            text: item.name
        }
    })
}

export const courseStudyVideoIdOptions = async() =>{
    const response = await axios.get('/v2/courses?order=DESC&study_abroad=0&restriction_type=study+video')
    return response.data.courses.map((item) =>{
        return {
            value: item.id,
            text: item.name
        }
    })
}

export const subjectOptions = async() => {
    const response = await axios.get('/v2/subjects')
    return response.data.subjects.map((item) =>{
        return {
            value: item.uuid,
            text: item.name
        }
    })
}

export const subjectIdOptions = async() => {
    const response = await axios.get('/v2/subjects')
    return response.data.subjects.map((item) =>{
        return {
            value: item.id,
            text: item.name,
            course_id: item.course_id
        }
    })
}

export const subjectByCourseOptions = async(course_uuid) => {
    const response = await axios.get('/v2/courses/' + course_uuid + '/subjects?with_points_cost=1')
    return response.data.subjects.map((item) =>{
        return {
            value: item.uuid,
            text: item.name
        }
    })
}

export const subjectByCourseRetrictionOptions = async(course_uuid, restriction_type) => {
    const response = await axios.get('/v2/courses/' + course_uuid + '/subjects?with_points_cost=1&restriction_type=' + restriction_type)
    return response.data.subjects.map((item) =>{
        return {
            value: item.uuid,
            text: item.name
        }
    })
}

export const accountTypeOptions =  async (params = {}) => {
    const response = await axios.get('/v2/account-types', { params })

    return response.data.accountTypes.filter(x => x.name !== 'Private Lessons (English)').map((accountType) =>{
        return {
            value: accountType.name,
            text: accountType.name
        }
    })
}

export const accountTypeIdOptions =  async () => {
    const response = await axios.get('/v2/account-types')

    return response.data.accountTypes.map((accountType) =>{
        return {
            value: accountType.id,
            text: accountType.name
        }
    })
}

export const eventCategoryOptions = async() => {
    const response = await axios.get('/v2/events/categories')

    return response.data.categories.map((item) => {
        return {
            value: item.id,
            text: item.name
        }
    })
}

export const prefectureOptions = async() => {
    const response = await axios.get('/v2/prefectures')

    return response.data.prefectures.map((item) => {
        return {
            value: item.id,
            text: item.name_en
        }
    })
}

export const restrictionTypeOptions = async() => {
    const response = await axios.get('/v2/restriction-types')

    return response.data.map((item) => {
        return {
            value: item.id,
            text: item.name
        }
    })
}

export const announcementCategoryUuidOptions = async() => {
    const response = await axios.get('/v2/announcement-categories')

    return response.data.map((item) => {
        return {
            value: item.uuid,
            text: item.name
        }
    })
}

export const topicIdOptions = async() => {
    const response = await axios.get('/v2/topics')
    return response.data.topics.map((item) =>{
        return {
            value: item.id,
            text: item.name,
            subject_id: item.subject_id
        }
    })
}

export const holidays = async() => {
    const response = await axios.get('/v2/holidays')
    return response.data.holidays
}

export const getTImePeriodList = () => {
    return [
        {value: '08:00 - 08:50', text: '08:00 - 08:50'},
        {value: '09:00 - 09:50', text: '09:00 - 09:50'},
        {value: '10:00 - 10:50', text: '10:00 - 10:50'},
        {value: '11:00 - 11:50', text: '11:00 - 11:50'},
        {value: '12:00 - 12:50', text: '12:00 - 12:50'},
        {value: '14:00 - 14:50', text: '14:00 - 14:50'},
        {value: '15:00 - 15:50', text: '15:00 - 15:50'},
        {value: '16:00 - 16:50', text: '16:00 - 16:50'},
        {value: '17:00 - 17:50', text: '17:00 - 17:50'},
        {value: '18:30 - 19:20', text: '18:30 - 19:20'},
        {value: '19:30 - 20:20', text: '19:30 - 20:20'},
        {value: '20:30 - 21:20', text: '20:30 - 21:20'},
    ]
}

export const getTimePeriodListJapan = () => {
    return [
        {value: '10:00 - 10:50', text: '10:00'},
        {value: '11:00 - 11:50', text: '11:00'},
        {value: '12:00 - 12:50', text: '12:00'},
        {value: '14:00 - 14:50', text: '14:00'},
        {value: '15:00 - 15:50', text: '15:00'},
        {value: '16:00 - 16:50', text: '16:00'},
        {value: '17:00 - 17:50', text: '17:00'},
        {value: '18:30 - 19:20', text: '18:30'},
        {value: '19:30 - 20:20', text: '19:30'},
        {value: '20:30 - 21:20', text: '20:30'},
    ]
}

export const studentAttendanceOptions =  async() =>{
    const response = await axios.get('/v2/students')
    return response.data.map((item) =>{
        return {
            value: item.id,
            text: item.name_en,
            selected: false
        }
    })
}

export const getLessonTypeOptions = () => {
    return [
        {value: 'One to One', text: 'One to One'},
        {value: 'Group', text: 'Group'},
    ]
}

export const getRatingSelectionOptions = () => {
    return [
        {value: 1, text: '1'},
        {value: 2, text: '2'},
        {value: 3, text: '3'},
        {value: 4, text: '4'},
        {value: 5, text: '5'}
    ]
}