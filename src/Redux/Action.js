import axios from "axios"
import { ADD_OWNER, DELETE_USER, EDIT_OWNER, FAIL_REQUEST, GET_OWNER_OBJ, GET_USER_LIST, MAKE_REQUEST } from "./Actiontype"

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

export const deleteUser = () => {
    return {
        type:DELETE_USER
    }
}

export const addOwner = () => {
    return {
        type:ADD_OWNER
    }
}

export const editOwner =() => {
    return {
        type:EDIT_OWNER
    }
}


export const getOwnerObj  =(ownerobj) => {
    return {
        type:GET_OWNER_OBJ,
        payload:ownerobj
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


export const addownerdata =(ownerdata) => {
    return (dispatch) => {
        dispatch(makeRequest())
        axios.post('http://localhost:8000/owner',ownerdata).then((rep) => {
            dispatch(addOwner())
        }).catch((err) => {
            dispatch(failRequest(err.message))
        })
    }
}

export const getObjown = (id) => {
    return (dispatch) => {
        dispatch(makeRequest())
        axios.get('http://localhost:8000/owner/'+id).then((rep) => {
            const own_data = rep.data;
           // console.log("def",own_data)
             dispatch(getOwnerObj(own_data))
        }).catch((err)  => {
            dispatch(failRequest(err.message))
        })
    }
}

export const editownerdata = (ownerdata,id) => {
    return(dispatch) => {
        dispatch(makeRequest())
        axios.put('http://localhost:8000/owner/'+id,ownerdata).then((rep) => {
             dispatch(editOwner())
        }).catch((err) => {
            dispatch(failRequest(err.message))
        })
    }
}


export const removeUserdata = (id) => {
    return (dispatch) => {
        dispatch(makeRequest())
        axios.delete('http://localhost:8000/owner/'+id).then((rep) => {
                dispatch(deleteUser())
        }).catch((err) => {
            failRequest(err.message)
        })
    }
}