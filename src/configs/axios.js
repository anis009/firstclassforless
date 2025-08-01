import axios from 'axios'
import { getBaseURL } from '../services/helper'

export default axios.create({
  baseURL: getBaseURL(),
});