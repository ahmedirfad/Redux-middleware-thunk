import { createStore, applyMiddleware } from "redux";
import { counterReducer } from "./reducer";
import { thunk } from "redux-thunk";
import { logger } from "redux-logger";

export const store = createStore(
  counterReducer,
  applyMiddleware(thunk, logger)
);
