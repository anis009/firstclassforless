export const getBaseURL = () => {
  const _url = `${process.env.ENVIRONMENT === 'DEV'
  ? process.env.API_URL_DEV
  : process.env.ENVIRONMENT === 'PROD'
    ? process.env.API_URL_PROD
    : process.env.API_URL_DEV
    }`
  
  return _url
}