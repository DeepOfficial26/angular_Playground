import { Routes } from '@angular/router';

export const appRoutes: Routes = [
  {
    path: '',
    redirectTo: '/playground/rxjs-basics',
    pathMatch: 'full'
  },
  {
    path: 'playground',
    children: [
      {
        path: 'rxjs-basics',
        loadComponent: () => import('./playground/rxjs-basics/rxjs-basics.component').then(m => m.RxjsBasicsComponent)
      },
      {
        path: 'rxjs-operators',
        loadComponent: () => import('./playground/rxjs-operators/rxjs-operators.component').then(m => m.RxjsOperatorsComponent)
      },
      {
        path: 'rxjs-subjects',
        loadComponent: () => import('./playground/rxjs-subjects/rxjs-subjects.component').then(m => m.RxjsSubjectsComponent)
      },
      {
        path: 'rxjs-higher-order',
        loadComponent: () => import('./playground/rxjs-higher-order/rxjs-higher-order.component').then(m => m.RxjsHigherOrderComponent)
      },
      {
        path: 'rxjs-error-handling',
        loadComponent: () => import('./playground/rxjs-error-handling/rxjs-error-handling.component').then(m => m.RxjsErrorHandlingComponent)
      },
      {
        path: 'rxjs-performance',
        loadComponent: () => import('./playground/rxjs-performance/rxjs-performance.component').then(m => m.RxjsPerformanceComponent)
      },
      {
        path: 'angular-signals',
        loadComponent: () => import('./playground/angular-signals/angular-signals.component').then(m => m.AngularSignalsComponent)
      },
      {
        path: 'change-detection',
        loadComponent: () => import('./playground/change-detection/change-detection.component').then(m => m.ChangeDetectionComponent)
      },
      {
        path: 'di-playground',
        loadComponent: () => import('./playground/di-playground/di-playground.component').then(m => m.DiPlaygroundComponent)
      },
      {
        path: 'routing-playground',
        loadComponent: () => import('./playground/routing-playground/routing-playground.component').then(m => m.RoutingPlaygroundComponent)
      },
      {
        path: 'forms-playground',
        loadComponent: () => import('./playground/forms-playground/forms-playground.component').then(m => m.FormsPlaygroundComponent)
      },
      {
        path: 'async-patterns',
        loadComponent: () => import('./playground/async-patterns/async-patterns.component').then(m => m.AsyncPatternsComponent)
      },
      {
        path: 'machine-coding',
        children: [
          {
            path: 'debounced-search',
            loadComponent: () => import('./playground/machine-coding-scenarios/debounced-search/debounced-search.component').then(m => m.DebouncedSearchComponent)
          },
          {
            path: 'infinite-scroll',
            loadComponent: () => import('./playground/machine-coding-scenarios/infinite-scroll/infinite-scroll.component').then(m => m.InfiniteScrollComponent)
          },
          {
            path: 'auto-save-form',
            loadComponent: () => import('./playground/machine-coding-scenarios/auto-save-form/auto-save-form.component').then(m => m.AutoSaveFormComponent)
          },
          {
            path: 'notification-system',
            loadComponent: () => import('./playground/machine-coding-scenarios/notification-system/notification-system.component').then(m => m.NotificationSystemComponent)
          },
          {
            path: 'dashboard-data-stream',
            loadComponent: () => import('./playground/machine-coding-scenarios/dashboard-data-stream/dashboard-data-stream.component').then(m => m.DashboardDataStreamComponent)
          }
        ]
      }
    ]
  }
];
