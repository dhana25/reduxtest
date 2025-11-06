import { combineReducers, configureStore } from "@reduxjs/toolkit";
import { Ownerreducer } from "./Ownerreducer";
import logger from "redux-logger";

const rootreducer = combineReducers({owner:Ownerreducer})
const store = configureStore({reducer:rootreducer,middleware:(getDefaultMiddleware) => 
      getDefaultMiddleware({serialiableCheck:false}).concat(logger)
})

export default store;