import { configureStore } from "@reduxjs/toolkit";
import { setupListeners } from "@reduxjs/toolkit/query";
import { demo_api } from "./rtk/demo_api";

export const store = configureStore({
  reducer: {
    [demo_api.reducerPath]: demo_api.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(demo_api.middleware),
});

setupListeners(store.dispatch);
