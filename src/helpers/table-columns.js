const columnSet = {
    //add your new set here
    admin_teacher_schedules: [
        { name: 'code', text: 'Code' },
        { name: 'id', text: 'ID' },
        { name: 'teacher_name', text: 'Teacher Name' },
        { name: 'teacher_email',text: 'Teacher Email' },
        { name: 'student_name', text: 'Student' },
        { name: null, text: 'Account Type' },
        { name: 'category_name', text: 'Course Category' },
        { name: 'course_name', text: 'Course' },
        { name: 'subject_name', text: 'Subject' },
        { name: 'start', text: 'Start Time' },
        { name: 'created_at', text: 'Time Created' },
        { name: null, text: 'Status' },
        { name: null, text: 'Actions'}
    ],
    reserved_lesson_schedule: [
        { name: 'start', text: 'Time & Date'},
        { name: 'ref', text: 'Reservation Code'},
        { name: 'name', text: 'Subject' },
        { name: null, text: 'Actions'}
    ],
    admin_point_transactions: [
        { name: 'created_at', text: 'Date'},
        { name: null, text: 'Description'},
        { name: null, text: 'Amount' },
        { name: 'current', text: 'Balance' },
        { name: null, text: 'Actions'},
    ],
    student_point_transactions: [
        { name: 'created_at', text: 'Date'},
        { name: null, text: 'Description'},
        { name: null, text: 'Amount' },
        { name: 'current', text: 'Balance' },
        { name: null, text: 'Actions'}
    ],
    study_plan_online_lesson: [
        { name: null, text: 'コース名'},
        { name: null, text: '日付'},
        { name: null, text: 'サブジェクト' },
        { name: null, text: '担当講師' },
        { name: null, text: 'レッスンメモ&復習'}
    ],
    lesson_history: [
        { name: null, text: '#' },
        { name: null, text: 'Date' },
        { name: null, text: 'Period' },
        { name: null, text: 'Original Teacher' },
        { name: null, text: 'Course' },
        { name: null, text: 'Subject' },
        { name: null, text: 'Topic' },
        { name: null, text: 'Action' },
    ],
    topic_list: [
        { name: null, text: '#' },
        { name: null, text: 'Topic Name' },
        { name: null, text: 'Subject Name' },
        { name: null, text: 'Date Created' },
        { name: null, text: '' }
    ],
    online_cancelled_lesson: [
        { name: null, text: 'Reservation Code' },
        { name: null, text: 'Student ID & Email' },
        { name: null, text: 'English & Japanese Name' },
        { name: null, text: 'Subject' },
        { name: 'schedule_start', text: 'Scheduled Date' },
        { name: 'cancelled_at', text: 'Cancelled Date' },
        { name: 'created_at', text: 'Reserved Date' },
    ],
    student_survey: [
        { name: null, text: '#' },
        { name: null, text: 'Date' },
        { name: null, text: 'Time' },
        { name: null, text: 'Teacher' },
        { name: null, text: 'Course' },
        { name: null, text: 'Lesson Ratings' },
        { name: null, text: 'Curriculum Ratings' },
        { name: null, text: 'Student' },
        { name: null, text: 'Action' },
    ],    
}

export const columnHeaders = () => {
    addSort(columnSet)
    return columnSet
}

function addSort(columns){
    Object.keys(columns).forEach((key) =>{
        columns[key].forEach(item => {
            if(item.name){
                item.sort = {
                    selected: false,
                    asc: {
                        selected: false,
                        dir: 'ASC'
                    },
                    desc: {
                        selected: false,
                        dir: 'DESC'
                    }
                }
            }else{
                item.sort = null
            }
        })
    })
}

