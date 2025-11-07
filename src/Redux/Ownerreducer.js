import { ADD_OWNER, DELETE_USER, EDIT_OWNER, FAIL_REQUEST, GET_OWNER_OBJ, GET_USER_LIST, MAKE_REQUEST } from "./Actiontype"

const InitObj =  {
    loading:true,
    ownerdata:[],
    ownerObj:{},
    error:''
}

export const Ownerreducer = (state=InitObj,action) => {
    switch(action.type){
        case MAKE_REQUEST:return {
            ...state,
             loading:true
        }

        case FAIL_REQUEST:return {
             ...state,
             loading:false,
             error:action.payload
        }

        case GET_USER_LIST:return {
             loading:false,
             ownerdata:action.payload,
             ownerObj:{}
        }

        case DELETE_USER : return {
            ...state,
            loading:false,
        }

        case ADD_OWNER : return {
            ...state,
            loading:false,
        }

        case EDIT_OWNER : return {
              ...state,
            loading:false,
        }

        case GET_OWNER_OBJ : return {
            ...state,
             loading:false,
             ownerObj:action.payload
        }

        default : return state
    }
}