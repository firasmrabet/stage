import { combineReducers } from 'redux';
import emailReducer from './email/emailSlice';

const rootReducer = combineReducers({
  email: emailReducer,
});

export default rootReducer;
