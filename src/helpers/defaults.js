export const defaultToZero = ({data = {}, key = null} = {}) => 
{
    let value = 0;
    if(data.hasOwnProperty(key)) {
        if(!! data[key]) {
            value = data[key]
        }
        
        data[key] = parseInt(value)
    }
        
    return data 
}

export const getDefaultPaymentMethod = async (customerId = null, callback) => {

    if(!!customerId) {
        let url = `${import.meta.env.VITE_STRIPE_BASE_ENDPOINT}/customers/${customerId}`;
        const payload = {
            url,
            method: 'GET',
            headers: {
                'Authorization': 'Bearer '+ import.meta.env.VITE_STRIPE_SECRET_KEY,
                'Content-type': 'application/x-www-form-urlencoded'
            },
        }

        try {
            await axios(payload).then(async (response) => {
                let defaultSource =  response.data.invoice_settings.default_payment_method ?? null

                if(!!defaultSource) {
                    payload.url = `${payload.url}/payment_methods/${defaultSource}`

                    await axios(payload).then(async (response) => {
                        callback(response.data)
                    });
                } else {
                    callback({})
                }
            });
        } catch (e) {  callback({}) }
    } else { callback({}) }
}