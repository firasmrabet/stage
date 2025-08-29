import { all } from 'redux-saga/effects';
import emailSaga from './email/emailSaga';

export default function* rootSaga() {
  yield all([emailSaga()]);
}
