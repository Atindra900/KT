import { combineReducers } from 'redux';

import monstersReducer from './monsters/monstersreducer';

export const rootReducer = combineReducers({
  mons: monstersReducer,
});
