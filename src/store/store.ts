import { loadingReducer } from "../components/Preloader/bll/loadingReducer";
import { combineReducers, createStore } from "redux";

const reducers = combineReducers({
  loading: loadingReducer,
});

const store = createStore(reducers);

export default store;

export type AppStateType = ReturnType<typeof reducers>;
