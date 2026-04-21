import { computed, inject } from '@angular/core';
import { patchState, signalStore, withComputed, withMethods, withState } from '@ngrx/signals';

import { NotificationStore } from '../notification/notification.store';
import { TestService } from '../../services/test/test.service';

type TestState = {
  isInitialized: boolean;
};

const initialState: TestState = {
  isInitialized: false,
};

export const TestStore = signalStore(
  { providedIn: 'root' },
  withState(initialState),

  withComputed((store) => ({
  })),

  withMethods(
    (
      store,
      notificationStore = inject(NotificationStore),
      service = inject(TestService),
    ) => ({
    }),
  ),
);
