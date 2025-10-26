import { configureStore } from "@reduxjs/toolkit";

import todoReducer from "../redux/features/todo/todoSlice";
import preferDarkmood from "../redux/features/preferences/preferences";
import Preferences from "../Components/TodoList/Preferences";

const store = configureStore({
  reducer: {
    todos: todoReducer,
    preferences: preferDarkmood,
  },
});

export default store;
