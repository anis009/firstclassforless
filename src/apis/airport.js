import axios from '../configs/axios'

const reqConfig = {
  headers: {
    'Content-Type': 'application/json',
  }
}

export const getAirports = async (term = 'SYD') => {
  const _url = '/airport/autocomplete'
  const _body = {
    term,
    limit: '10'
  }

  try {
    const { data } = await axios.post(_url, _body, reqConfig)
    

    console.log('getAirports data: ', data?.data)
    return data?.data?.airports || []
  } catch (error) {
    console.log('getAirports error: ', error)
    return []
  }
  
}

export const getFlightSearch = async (_body) => {
  const _url = '/airport/flightsearch'
  // const _body = {
  //   originLocationCode: 'SYD',
  //   destinationLocationCode: 'BKK',
  //   departureDate: '2024-02-21',
  //   adults: '2'
  // }

  console.log('getFlightSearch body: ', _body)

  try {
    const { data } = await axios.post(_url, _body, reqConfig)
    

    console.log('getFlightSearch data: ', data?.data)
    return data?.data || []
  } catch (error) {
    console.log('getFlightSearch error: ', error)
    return []
  }
  
}