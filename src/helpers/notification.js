export const TYPES = {
    STUDENT_RESERVED: "App\\Notifications\\ReserveOnlineLesson",
    STUDENT_RESERVED_CANCELLED: "App\\Notifications\\StudentCancelOnlineLesson",
    TEACHER_RESERVED_CANCELLED: "App\\Notifications\\TeacherCancelOnlineLesson",
    ADMIN_STUDENT_RESERVED_LESSON: "App\\Notifications\\Admin\\StudentReservedLesson",
    ADMIN_STUDENT_CANCELLED_LESSON : "App\\Notifications\\Admin\\StudentCancelledLesson",
    ADMIN_TEACHER_CANCELLED_LESSON: "App\\Notifications\\Admin\\TeacherCancelledLesson",
}

export const FEEDBACK = {
    TEACHER: "App\\Notifications\\TeacherFeedback",
    STUDENT: "App\\Notifications\\StudentFeedback"
}

export const privateNotification = (userId, callback) => {
    window.Echo.private(`App.Models.User.${userId}`)
    .notification((notification) => {
        callback(notification)
    });
}

export const applicationEvents = (userId, eventName, callback) => {
    window.Echo.private(`App.Models.User.${userId}`)
    .listen(eventName, (event) => {
        callback(event)
    });
}

export const unreadNotifications = async (callback, types = []) => { 
    await axios.get(`/v2/notifications/unread/`)
        .then( (response) => {
           let {data = []} = response
           let entries = {};
            data.map( ({id, type, data}) => {
                if (types.includes(type)) {
                    entries = createUpdateByIndex({...entries}, data.reservation_id, id)
                }
            });
            callback(entries);
        })
        .catch( () => {})
}

export const all = async (callback, types = []) => { 
    await axios.get(`/v2/notifications`)
        .then( (response) => {
           let {data = []} = response
            callback(data);
        })
        .catch( () => {})
}


export const paginate = async (callback, params) => {
    await axios.get(`/v2/notifications/paginate`, {params})
        .then( (response) => {
           let {data = []} = response
            callback(data);
        })
        .catch( () => {})
}

export const chunk = async (url, params, callback) => {
    await axios.get(url, {params})
        .then( (response) => {
           let {data = []} = response
            callback(data);
        })
        .catch( () => {})
}

export const markAsRead = async (uuids = null) => {
    await axios.post(`/v2/notifications/mark-as-read`,{uuids})
    .catch( () => {})
}

export const addNewNotification = (lists, incoming) => {
    return createUpdateByIndex({...lists}, incoming.reservation_id, incoming.id)
}

function createUpdateByIndex(obj, key, value)
{ 
    if (obj.hasOwnProperty(key)) {
        obj[key].push(value);
    } else {
        obj[key] = [value];
    } 
    return obj;
}