# Angular RxJS Interview Playground

A comprehensive Angular 21 playground for mastering Angular core concepts and RxJS patterns, specifically designed for FAANG/MAANG machine-coding interview preparation.

## 🎯 Project Goals

- Master Angular internals and advanced concepts
- Master RxJS operators and reactive patterns
- Build machine-coding confidence
- Write clean, interview-quality code
- Focus on concepts, not business logic

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm start

# Or use safe mode (with polling to avoid Windows file lock issues)
npm run start:safe

# Clean cache and start
npm run clean:start

# Build for production
npm run build
```

Navigate to the URL shown in the terminal (usually `http://localhost:4200/` or `http://localhost:64431/`).

## ⚠️ Windows File Lock Warnings

If you see `EPERM: operation not permitted` errors, these are **non-critical** Vite HMR cache warnings. The app works fine - you may just need to refresh the browser after making changes instead of relying on hot module replacement.

**Solutions:**
- Use `npm run start:safe` (uses polling instead of native file watching)
- Use `npm run clean:start` (clears cache first)
- Ignore the warnings - the app is fully functional

## 📚 Project Structure

```
src/app
├── core/              # Core utilities, interceptors, guards
│   ├── interceptors/  # HTTP interceptors
│   ├── guards/        # Route guards
│   ├── error-handler.ts
│   └── rxjs-utils.ts
├── shared/            # Shared components, directives, pipes
│   ├── components/    # Reusable components (playground-layout, custom-toggle)
│   ├── directives/    # Custom directives (highlight)
│   ├── pipes/         # Custom pipes (truncate)
│   └── operators/     # Custom RxJS operators (log-operator)
├── playground/        # All playground modules
│   ├── rxjs-*         # RxJS playgrounds
│   ├── angular-*      # Angular core playgrounds
│   └── machine-coding-* # Machine coding scenarios
├── app.routes.ts      # Route configuration
├── app.component.ts  # Main app with navigation
└── app.config.ts      # App configuration
```

## 🎓 Playground Modules

### RxJS Playgrounds

#### 1. RxJS Basics
**Location:** `/playground/rxjs-basics`

**Concepts:**
- Observable creation (`of`, `from`, `interval`)
- Subscription lifecycle
- Cold vs Hot observables
- Unsubscribe patterns

**Interview Questions:**
- What's the difference between `of()` and `from()`?
- Explain cold vs hot observables
- How do you prevent memory leaks with observables?
- When should you manually unsubscribe?

#### 2. RxJS Operators
**Location:** `/playground/rxjs-operators`

**Concepts:**
- Transformation: `map`, `filter`, `tap`
- Time-based: `debounceTime`, `throttleTime`
- Higher-order: `switchMap`, `mergeMap`, `concatMap`, `exhaustMap`
- Filtering: `take`, `first`, `takeUntil`
- Sharing: `shareReplay`

**Interview Questions:**
- When to use `switchMap` vs `mergeMap` vs `concatMap`?
- What's the difference between `debounceTime` and `throttleTime`?
- Explain `shareReplay` and its memory implications
- How does `takeUntil` help with cleanup?

#### 3. RxJS Subjects
**Location:** `/playground/rxjs-subjects`

**Concepts:**
- `Subject` - No initial value, no replay
- `BehaviorSubject` - Has initial value, replays last
- `ReplaySubject` - Replays N previous values
- `AsyncSubject` - Emits only on completion

**Interview Questions:**
- When would you use `Subject` vs `BehaviorSubject`?
- Explain the difference between `BehaviorSubject` and `ReplaySubject`
- What's a real-world use case for `AsyncSubject`?
- How do subjects differ from observables?

#### 4. Higher-Order Observables
**Location:** `/playground/rxjs-higher-order`

**Concepts:**
- `Observable<Observable<T>>` pattern
- Flattening strategies
- Cancellation behavior

**Interview Questions:**
- What is a higher-order observable?
- When does `switchMap` cancel previous requests?
- Explain the backpressure handling in `concatMap`
- When would you use `exhaustMap`?

#### 5. Error Handling
**Location:** `/playground/rxjs-error-handling`

**Concepts:**
- `catchError` operator
- `retry` and `retryWhen`
- Fallback strategies
- Error isolation

**Interview Questions:**
- How do you handle errors in RxJS streams?
- When would you use `retry` vs `retryWhen`?
- How do you prevent one error from breaking the entire stream?
- Explain error isolation with `forkJoin`

#### 6. Performance & Memory
**Location:** `/playground/rxjs-performance`

**Concepts:**
- Memory leak detection
- `shareReplay` pitfalls
- Subscription explosion
- Best practices

**Interview Questions:**
- How do you detect memory leaks in Angular?
- What's the issue with `shareReplay(1)` without `refCount`?
- How do you prevent subscription explosions?
- Best practices for subscription cleanup

### Angular Core Playgrounds

#### 7. Angular Signals
**Location:** `/playground/angular-signals`

**Concepts:**
- `signal()`, `computed()`, `effect()`
- Signals vs BehaviorSubject
- RxJS ↔ Signals interop

**Interview Questions:**
- What are Angular signals and why were they introduced?
- When should you use signals vs observables?
- How do signals improve performance?
- Explain `toSignal()` and `toObservable()`

#### 8. Change Detection
**Location:** `/playground/change-detection`

**Concepts:**
- Default vs OnPush strategy
- `markForCheck()` vs `detectChanges()`
- Signals impact on change detection
- Zoneless Angular

**Interview Questions:**
- Explain Angular's change detection mechanism
- When should you use OnPush?
- What's the difference between `markForCheck()` and `detectChanges()`?
- How do signals affect change detection?

#### 9. Dependency Injection
**Location:** `/playground/di-playground`

**Concepts:**
- `providedIn: 'root'`
- Component-level providers
- `InjectionToken`
- Injection modifiers (`@Self`, `@SkipSelf`, `@Host`)

**Interview Questions:**
- Explain Angular's DI hierarchy
- What's the difference between `providedIn: 'root'` and component providers?
- When would you use `InjectionToken`?
- Explain `@Self`, `@SkipSelf`, and `@Host` modifiers

#### 10. Routing
**Location:** `/playground/routing-playground`

**Concepts:**
- Lazy loading with `loadComponent`
- Route guards
- Route resolvers
- Route-level providers

**Interview Questions:**
- How does lazy loading work in Angular?
- Explain route guards and their types
- When would you use a route resolver?
- How do you pass data between routes?

#### 11. Forms
**Location:** `/playground/forms-playground`

**Concepts:**
- Template-driven forms
- Reactive forms
- `FormArray`
- Signals + forms
- Custom `ControlValueAccessor`

**Interview Questions:**
- When to use template-driven vs reactive forms?
- How do you create dynamic forms with `FormArray`?
- Explain form validation strategies
- How do signals integrate with forms?
- How do you create a custom form control with `ControlValueAccessor`?
- What methods must `ControlValueAccessor` implement?

#### 12. Async Patterns
**Location:** `/playground/async-patterns`

**Concepts:**
- `async` pipe
- Manual subscription
- `takeUntilDestroyed`
- Effect cleanup

**Interview Questions:**
- When should you use `async` pipe vs manual subscription?
- How does `takeUntilDestroyed` work?
- Explain memory leak prevention patterns
- Best practices for async data handling

### Machine Coding Scenarios

Each scenario is designed to be solvable in 30-45 minutes, matching typical interview expectations.

#### Scenario 1: Debounced Search
**Location:** `/playground/machine-coding/debounced-search`

**Requirements:**
- Input field with debounce (500ms)
- Cancel previous requests on new search
- Loading and error states
- Display results

**Key Concepts:**
- `debounceTime`
- `switchMap` for cancellation
- Error handling
- Loading state management

**Interview Focus:**
- RxJS operator selection
- State management
- Error handling patterns

#### Scenario 2: Infinite Scroll
**Location:** `/playground/machine-coding/infinite-scroll`

**Requirements:**
- Detect scroll to bottom
- Load next page of data
- Prevent duplicate loads
- Handle loading and errors

**Key Concepts:**
- `concatMap` for sequential loading
- Scroll detection
- Pagination
- Backpressure handling

**Interview Focus:**
- Performance optimization
- State accumulation
- Race condition prevention

#### Scenario 3: Auto-Save Form
**Location:** `/playground/machine-coding/auto-save-form`

**Requirements:**
- Auto-save on value changes
- Debounce to avoid excessive saves
- Only save when value changed
- Save status and error handling

**Key Concepts:**
- `valueChanges` observable
- `debounceTime`
- `distinctUntilChanged`
- Form state management

**Interview Focus:**
- Form handling
- Optimization strategies
- User experience patterns

#### Scenario 4: Notification System
**Location:** `/playground/machine-coding/notification-system`

**Requirements:**
- Subject-based event bus
- Replay on refresh
- Auto-dismiss
- Multiple notification types

**Key Concepts:**
- `BehaviorSubject` for state
- Service-based architecture
- Event bus pattern

**Interview Focus:**
- Architecture patterns
- State management
- Service design

#### Scenario 5: Dashboard Data Stream
**Location:** `/playground/machine-coding/dashboard-data-stream`

**Requirements:**
- Multiple API calls
- Combine observables
- Error isolation
- Loading states

**Key Concepts:**
- `forkJoin` vs `combineLatest`
- Error isolation
- Multiple stream handling

**Interview Focus:**
- Observable combination
- Error handling strategies
- Data aggregation

## 🎯 Interview Preparation Guide

### Angular Interview Questions by Topic

#### Change Detection
1. How does Angular's change detection work?
2. What's the difference between Default and OnPush?
3. When would you use `markForCheck()` vs `detectChanges()`?
4. How do signals improve change detection performance?

#### Dependency Injection
1. Explain Angular's DI system
2. What's the difference between `providedIn: 'root'` and component providers?
3. When would you use `InjectionToken`?
4. Explain the DI hierarchy and injection modifiers

#### Routing
1. How does lazy loading work?
2. Explain route guards and their execution order
3. When would you use a resolver?
4. How do you handle route data and query params?

#### Forms
1. Template-driven vs reactive forms - when to use each?
2. How do you create dynamic forms?
3. Explain form validation strategies
4. How do you handle form arrays?

#### Signals
1. What are signals and why were they introduced?
2. When should you use signals vs observables?
3. How do signals improve performance?
4. Explain RxJS interop with signals

### RxJS Interview Questions by Topic

#### Basics
1. What's the difference between `of()` and `from()`?
2. Explain cold vs hot observables
3. How do you prevent memory leaks?
4. When should you manually unsubscribe?

#### Operators
1. When to use `switchMap` vs `mergeMap` vs `concatMap`?
2. What's the difference between `debounceTime` and `throttleTime`?
3. Explain `shareReplay` and memory implications
4. How does `takeUntil` help with cleanup?

#### Subjects
1. When would you use `Subject` vs `BehaviorSubject`?
2. Explain `ReplaySubject` vs `BehaviorSubject`
3. What's a real-world use case for `AsyncSubject`?
4. How do subjects differ from observables?

#### Error Handling
1. How do you handle errors in RxJS streams?
2. When would you use `retry` vs `retryWhen`?
3. How do you prevent one error from breaking the entire stream?
4. Explain error isolation with `forkJoin`

#### Performance
1. How do you detect memory leaks?
2. What's the issue with `shareReplay(1)` without `refCount`?
3. How do you prevent subscription explosions?
4. Best practices for subscription cleanup

### Machine Coding Expectations

#### Time Management
- **30-45 minutes** per scenario
- Focus on working solution first
- Add optimizations if time permits
- Clean, readable code > clever code

#### Code Quality
- Use modern Angular patterns (standalone, signals, inject)
- Proper error handling
- Loading states
- Memory leak prevention
- Type safety

#### Common Patterns to Master
1. **Debounced Search**: `debounceTime` + `switchMap`
2. **Infinite Scroll**: `concatMap` + scroll detection
3. **Auto-Save**: `valueChanges` + `debounceTime` + `distinctUntilChanged`
4. **Event Bus**: `Subject`/`BehaviorSubject` in service
5. **Data Aggregation**: `forkJoin`/`combineLatest` with error isolation

## 🛠️ Technology Stack

- **Angular 21**: Latest version with standalone APIs
- **RxJS 7.8**: Reactive programming
- **TypeScript 5.9**: Strict typing
- **Zoneless Angular**: Experimental zoneless change detection
- **Signals**: Angular's new reactivity system

## 📝 Coding Standards

- ✅ Use `inject()` instead of constructors
- ✅ Prefer `async` pipe when possible
- ✅ Explicit cleanup with `takeUntilDestroyed`
- ✅ Comment WHY, not WHAT
- ✅ No unnecessary abstractions
- ✅ Interview-ready code

## 🎓 Learning Path

1. **Start with RxJS Basics** - Understand observables and subscriptions
2. **Master Operators** - Learn transformation, filtering, and higher-order operators
3. **Understand Subjects** - Learn when and how to use different subject types
4. **Explore Angular Core** - Signals, change detection, DI, routing, forms
5. **Practice Machine Coding** - Solve scenarios under time constraints
6. **Review Interview Questions** - Map concepts to common interview questions

## 🤝 Contributing

This is a learning playground. Feel free to:
- Add more examples
- Improve explanations
- Add more machine-coding scenarios
- Fix bugs or improve code quality

## 📄 License

This project is for educational purposes.

## 🙏 Acknowledgments

Built for FAANG/MAANG Angular interview preparation. Focus on clarity, simplicity, and interview readiness.

---

**Remember:** In interviews, clarity > completeness, simplicity > cleverness. Master the fundamentals, understand the patterns, and write clean, maintainable code.
