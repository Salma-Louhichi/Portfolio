import { configureStore } from '@reduxjs/toolkit'
import { appReducer } from './reducers/app'
import Cookies from 'js-cookie'

export const makeStore = () => {
  const store = configureStore({
    reducer: {
      app: appReducer,
    },
    devTools: process.env.NODE_ENV === 'development'
  });
  if (typeof window !== "undefined") {
    store.subscribe(() => {
      const lang = store.getState().app.language
      if (typeof lang !== "string") return;
      Cookies.set("lang", lang, { path: "/", expires: 365, sameSite: "lax" });
    });
  }
  return store;
}

// Infer the type of makeStore
export type AppStore = ReturnType<typeof makeStore>
// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<AppStore['getState']>
export type AppDispatch = AppStore['dispatch']