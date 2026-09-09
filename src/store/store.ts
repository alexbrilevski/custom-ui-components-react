import { combineReducers, createStore } from "redux";
import { loadingReducer } from "../components/Preloader/bll/loadingReducer";
import { themeReducer } from "../components/ThemeSelector/bll/themeReducer";

const reducers = combineReducers({
  loading: loadingReducer,
  theme: themeReducer,
});

const store = createStore(reducers);

export default store;

export type AppStateType = ReturnType<typeof reducers>;
