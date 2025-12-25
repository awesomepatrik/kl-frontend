import moment from 'moment'

export const creditCardNumberFormat = (value) =>{
    
    let v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '')
    let matches = v.match(/\d{4,16}/g);
    let match = matches && matches[0] || ''
    let parts = []

    for (let i=0, len=match.length; i<len; i+=4) {
        parts.push(match.substring(i, i+4))
    }

    if (parts.length) {
        return parts.join(' ')
    } else {
        return value
    }
    
}

export function generateHours({start=1,notation=24,pad=0}={}){
    return Array(notation).fill().map((each)=>{
        let padded = String(start).padStart(2,pad);
        start++;
        return padded;
    });
}

export  function setToDefaultUnNestedObject(data){
    return Object.fromEntries(Object.entries(data.value).map(([key,value])=>[key,null]));
}

export function upperCaseTextOnly(value) { 
    return value.replace(/\d/g, '').toUpperCase();
}

export function debounce(func, timeout = 300){
    let timer;
    return (...args) => {
      clearTimeout(timer);
      timer = setTimeout(() => { func.apply(this, args); }, timeout);
    };
}

export const timePast = (date) =>{

    let message = moment(date).fromNow();
    if (message.includes('seconds')) {
        message = "just now"
    } else if (message.includes("a minute ago")) {
        message = "1 minute ago"
    }
    
    return message
}

export function resizeAvatar(svg, value) { 
    return svg.replace(/"39"/gi, '"'+value+'"');
}