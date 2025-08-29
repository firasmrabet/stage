import { call, put, takeLatest } from 'redux-saga/effects';
import { sendEmailRequest, sendEmailSuccess, sendEmailFailure } from './emailSlice';
import { send } from '../services/api';

function* sendEmailSaga(action) {
  try {
    const response = yield call(send, action.payload);

    yield put(sendEmailSuccess(response?.data));
  } catch (error) {
    yield put(sendEmailFailure(error.response?.data?.message || error.message));
  }
}

export default function* emailSaga() {
  yield takeLatest(sendEmailRequest.type, sendEmailSaga);
}
