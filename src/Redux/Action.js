import axios from "axios"
import { FAIL_REQUEST, GET_USER_LIST, MAKE_REQUEST } from "./Actiontype"

export const makeRequest = () => {
    return {
        type:MAKE_REQUEST
    }
}

export const failRequest = (error) => {
    return {
        type:FAIL_REQUEST,
        payload : error
    }
}

export const getUser = (ownerdata) => {
    return {
        type:GET_USER_LIST,
        payload:ownerdata
    }
}

export const fetchOwnerdata = () => {
    return (dispatch) => {
         dispatch(makeRequest())
         axios.get('http://localhost:8000/owner').then((rep) => {
             const own_data = rep.data;
             dispatch(getUser(own_data))
         }).catch((err) => {
            dispatch(failRequest(err.message))
         })
    }
}