import React, { ReactNode } from 'react';
import { Provider } from 'react-redux';

// projects-imports
import { store } from '../store/store';

//------------------------------------------ StoreProvider -------------------------------------------

export function StoreProvider({ children }: { children: ReactNode }) {
  return <Provider store={store}>{children}</Provider>;
}
