import { configureStore, combineReducers } from "@reduxjs/toolkit";
import  loginSlice  from "./slices/loginSlice";
import storage from "redux-persist/lib/storage";
import { persistReducer } from "redux-persist";

const setup = {
    key : 'logedIn',
    version : 1,
    storage : storage,
}

const slices = combineReducers({
    loginSlice
})

const store = configureStore({
    reducer : persistReducer(setup, slices),
    devTools : true,
    middleware : (config) => config({
        serializableCheck : false
    }) 
})

export default store 