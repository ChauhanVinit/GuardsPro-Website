import guardMap from './guard'
import clientData from './client'

const dataMap = {
    ...(guardMap || {}),
    [clientData.slug]: clientData,
}

export default dataMap