import { createStore } from "redux";
import counterReducer1 from "./reducer";
import counterReducer from "../redux/counterSlice";
import { configureStore } from "@reduxjs/toolkit";
import userReducer from "../redux/userSlice";

// const store = createStore(counterReducer1);

const store = configureStore({
  reducer: {
    counter: counterReducer,
    users:userReducer,
  },
});

export default store;