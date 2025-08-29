import { configureStore } from '@reduxjs/toolkit';
import createSagaMiddleware from 'redux-saga';
import emailReducer from './email/emailSlice';
import emailSaga from './email/emailSaga';


const sagaMiddleware = createSagaMiddleware();


const store = configureStore({
  reducer: {
    email: emailReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(sagaMiddleware),
});


sagaMiddleware.run(emailSaga);

export default store;
