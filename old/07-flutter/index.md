
---

# 📚 MASTER INDEX: Complete Flutter Lead Developer Learning Path
## (Ultra-Detailed — Every Topic, Subtopic & Micro-topic Covered)

---

## 🗺️ Quick Navigation

### 📖 Main Sections
1. **[Phase 1: Dart Fundamentals](./dart-fundamentals/phase-1/1.1.1-variables-and-data-types.md)** - Start here
2. **[Phase 2: Advanced Dart Features](./dart-fundamentals/phase-2/1.4.1-pattern-matching-and-destructuring.md)**
3. **[Phase 3: Dart Ecosystem](./dart-fundamentals/phase-3/1.5.1-pub-package-manager.md)**
4. **[Phase 4: Flutter Framework Basics](./dart-fundamentals/phase-4/2.1-flutter-architecture.md)**
5. **[Phase 5: Advanced Flutter Development](./dart-fundamentals/phase-5/3.1-advanced-ui-patterns.md)**

### 🚀 Quick Links by Phase
- [Phase 1: Dart Fundamentals](./dart-fundamentals/phase-1/1.1.1-variables-and-data-types.md)
- [Phase 2: Advanced Dart Features](./dart-fundamentals/phase-2/1.4.1-pattern-matching-and-destructuring.md)
- [Phase 3: Dart Ecosystem](./dart-fundamentals/phase-3/1.5.1-pub-package-manager.md)
- [Phase 4: Flutter Framework Basics](./dart-fundamentals/phase-4/2.1-flutter-architecture.md)
- [Phase 5: Advanced Flutter Development](./dart-fundamentals/phase-5/3.1-advanced-ui-patterns.md)

---

# PART 1: DART PROGRAMMING LANGUAGE

**📍 This is the only index file in `07-flutter/`. Use the links below to open topic pages directly.**

## 1.1 Dart Language Fundamentals

### [1.1.1 Variables & Data Types](./dart-fundamentals/phase-1/1.1.1-variables-and-data-types.md)
- **Variable Declaration**
  - `var` (type inference)
  - `dynamic` (runtime type)
  - `Object` (super type)
  - `final` (single assignment)
  - `const` (compile-time constant)
  - `late` (lazy initialization)
  - `late final` (lazy + immutable)
- **Built-in Types**
  - Numbers: `int`, `double`, `num`
  - Strings: `String`, `StringBuffer`, `Runes`
  - Booleans: `bool`
  - Lists: `List`, `List<T>`, fixed-length vs growable
  - Maps: `Map`, `Map<K, V>`, `HashMap`, `LinkedHashMap`, `SplayTreeMap`
  - Sets: `Set`, `HashSet`, `LinkedHashSet`
  - Records (Dart 3+): `(int, String)`, named records `({int x, int y})`
- **Type System**
  - Static typing vs dynamic typing
  - Sound null safety (`?`, `!`, `??`, `?.`)
  - Nullable types (`String?`)
  - Non-nullable types (`String`)
  - Type promotion (flow analysis)
  - Type aliases (`typedef`)
  - Generic type parameters (`T extends SomeClass`)

### [1.1.2 Operators](./dart-fundamentals/phase-1/1.1.2-operators.md)
- **Arithmetic**: `+`, `-`, `*`, `/`, `~/`, `%`
- **Assignment**: `=`, `??=`, `+=`, `-=`, etc.
- **Comparison**: `==`, `!=`, `>`, `<`, `>=`, `<=`
- **Logical**: `&&`, `||`, `!`
- **Bitwise**: `&`, `|`, `^`, `~`, `<<`, `>>`, `>>>`
- **Conditional**: `condition ? expr1 : expr2`, `expr1 ?? expr2`
- **Cascade**: `..` (method chaining on same object)
- **Spread**: `...`, `...?` (null-aware spread)
- **If-null**: `??`, `??=`
- **Null-aware access**: `?.`, `?[]`, `?..`

### [1.1.3 Control Flow](./dart-fundamentals/phase-1/1.1.3-control-flow.md)
- **Conditionals**
  - `if-else`, `else if`
  - `switch` (traditional)
  - **Pattern matching with switch** (Dart 3+)
    - `switch (obj) { case Type(): ... }`
    - Guard clauses: `when` keyword
    - Exhaustiveness checking
- **Loops**
  - `for`, `for-in`, `for-each`
  - `while`, `do-while`
  - `break`, `continue`, `return`
  - Collection `for`: `[for (var i in list) i * 2]`

### [1.1.4 Functions](./dart-fundamentals/phase-1/1.1.4-functions.md)
- **Function Types**
  - Named functions
  - Anonymous functions (lambdas)
  - Arrow functions (`=>`)
  - Higher-order functions (functions as parameters/returns)
  - Closures (lexical scoping)
- **Parameters**
  - Positional parameters
  - Named parameters (`{required String name}`)
  - Optional positional parameters (`[String? name]`)
  - Default values
  - `required` keyword
- **Function Modifiers**
  - `async` / `await`
  - `sync*` / `yield` (sync generators)
  - `async*` / `yield` (async generators)
  - `external` (native implementation)

### [1.1.5 Error Handling](./dart-fundamentals/phase-1/1.1.5-error-handling.md)
- **Exceptions**
  - `throw`, `rethrow`
  - `try-catch-finally`
  - `on` clause for specific exception types
  - Custom exception classes
  - `Exception` vs `Error` vs `Throwable`
- **Stack Traces**
  - `StackTrace.current`
  - `StackTrace.fromString()`
  - Preserving stack traces in async code

---

## 1.2 Dart Object-Oriented Programming

### [1.2.1 Classes](./dart-fundamentals/phase-1/1.2.1-classes.md)
- **Class Declaration**
  - Instance variables (fields)
  - Instance methods
  - Constructors
  - `this` keyword
  - `new` keyword (optional)
- **Constructors**
  - Default constructor
  - Named constructors (`Class.name()`)
  - Factory constructors (`factory`)
  - Constant constructors (`const`)
  - Redirecting constructors
  - Initializer lists
  - `super` constructor calls
  - `super` parameters (shorthand)
- **Getters & Setters**
  - Implicit getters
  - Custom getters/setters
  - `late` with custom setter

### [1.2.2 Inheritance & Mixins](./dart-fundamentals/phase-1/1.2.2-inheritance-and-mixins.md)
- `extends` (single inheritance)
- `super` keyword
- Method overriding (`@override`)
- Abstract methods
- `noSuchMethod` (dynamic method handling)
- Inheritance vs composition

### [1.2.3 Abstract Classes & Interfaces](./dart-fundamentals/phase-1/1.2.3-abstract-classes-and-interfaces.md)
- `abstract` keyword
- Abstract methods
- Abstract classes with implementation
- Implicit interfaces (all classes are interfaces)
- `implements` (multiple interface implementation)
- `extends` vs `implements` vs `with`

### [1.2.4 Mixins](./dart-fundamentals/phase-1/1.2.2-inheritance-and-mixins.md)
- `mixin` keyword
- `with` keyword
- `on` keyword (mixin constraints)
- Mixin application order
- Linearization (super mixin calls)
- When to use mixins vs inheritance

### [1.2.5 Enums](./dart-fundamentals/phase-1/1.2.4-enums.md)
- Basic enums
- Enhanced enums (Dart 2.17+)
  - Enum with fields
  - Enum with methods
  - Enum constructors
- `values` property
- `index` property
- `name` property

### 1.2.6 Sealed Classes & Pattern Matching (Dart 3+)
- `sealed` keyword
- `final` class (non-subclassable)
- `base` class (only direct subclassable)
- `interface` class (only implementable)
- `mixin` class (usable as mixin)
- Pattern matching with `switch`
- Exhaustive pattern matching
- Destructuring patterns

---

## 1.3 Dart Advanced Features

### [1.3.1 Generics](./dart-fundamentals/phase-1/1.3.1-collections-advanced.md)
- Generic classes (`class Box<T>`)
- Generic methods (`T method<T>()`)
- Type bounds (`T extends Number`)
- Generic functions
- Covariance, contravariance, invariance
- `List<dynamic>` vs `List<Object>` vs `List<Object?>`

### [1.3.2 Extension Methods](./dart-fundamentals/phase-1/1.3.2-iterables-and-streams.md)
- `extension` keyword
- Extension on specific types
- Extension on generic types
- Extension methods vs wrapper classes
- Private extensions
- Extension naming conflicts

### [1.3.3 Callable Classes](./dart-fundamentals/phase-1/1.3.3-string-processing.md)
- `call()` method
- Instances as functions

### 1.3.4 Metadata & Annotations
- Built-in annotations: `@override`, `@deprecated`, `@required` (legacy)
- Custom annotations
- `meta` package: `@mustCallSuper`, `@protected`, `@visibleForTesting`, `@immutable`
- Reflection (mirrors — limited in Flutter)

### 1.3.5 Libraries & Imports
- `library` directive
- `part` / `part of` (splitting libraries)
- `import` with prefixes
- `show` / `hide` for selective imports
- `deferred` loading (lazy loading)
- `export` (library re-exporting)
- Package structure (`lib/`, `src/`)

### 1.3.6 Asynchronous Programming
- **Futures**
  - `Future<T>`
  - `Future.value()`, `Future.error()`
  - `then()`, `catchError()`, `whenComplete()`
  - `Future.wait()`, `Future.any()`, `Future.forEach()`
  - Chaining futures
- **Streams**
  - `Stream<T>`
  - Single-subscription vs broadcast streams
  - `StreamController`
  - `StreamBuilder` (Flutter)
  - `listen()`, `map()`, `where()`, `expand()`, `take()`, `skip()`
  - `asyncExpand`, `asyncMap`
  - `StreamTransformer`
  - `BehaviorSubject`, `PublishSubject` (rxdart)
- **Async/Await**
  - `async` functions
  - `await` expressions
  - `await for` (stream iteration)
  - `Future<void>` vs `void`
  - Error handling in async code
- **Generators**
  - Synchronous generators (`sync*`, `yield`)
  - Asynchronous generators (`async*`, `yield`)
  - `yield*` (yielding from another generator)

### 1.3.7 Isolates & Concurrency
- **Isolate Basics**
  - What is an isolate (separate memory heap)
  - `Isolate.run()` (Dart 2.19+)
  - `Isolate.spawn()`
  - `compute()` function (Flutter)
- **Communication**
  - `ReceivePort`
  - `SendPort`
  - `RawReceivePort`
  - Passing messages (must be sendable)
- **Isolate Groups**
  - Shared memory within isolate groups
- **Performance**
  - When to use isolates
  - JSON parsing in isolate
  - Image processing in isolate
  - Worker isolate patterns

### 1.3.8 FFI (Foreign Function Interface)
- `dart:ffi` library
- C interop
- Structs, pointers, arrays
- Memory management
- Platform-specific code

---

## 1.4 Dart Tooling & Ecosystem

### 1.4.1 Pub Package Manager
- `pubspec.yaml` structure
- Dependencies vs dev_dependencies
- Version constraints (`^`, `>=`, `<=`, `any`)
- Dependency overrides
- Pub workspaces (Dart 3.5+)
- Publishing packages

### 1.4.2 Code Generation
- `build_runner`
- `source_gen`
- `json_serializable`
- `freezed`
- `riverpod_generator`
- `drift_dev`
- Custom code generators

### 1.4.3 Analysis & Linting
- `analysis_options.yaml`
- `flutter_lints`
- `very_good_analysis`
- Custom lint rules
- `dart analyze`
- `dart fix`

### 1.4.4 Dart Dev Tools
- `dart format`
- `dart doc`
- `dart test`
- `dart compile` (AOT, JIT, exe, js)
- Observatory (debugger)

---

# PART 2: FLUTTER FRAMEWORK CORE

## 2.1 Flutter Architecture & Rendering

### 2.1.1 Flutter Engine Architecture
- **Layered Architecture**
  - Embedder (platform-specific: Android/iOS/Windows/macOS/Linux/Web)
  - Engine (C++: Skia/Impeller, Dart VM, text rendering)
  - Framework (Dart: widgets, rendering, gestures, animation)
- **Rendering Pipeline**
  - Widget Tree → Element Tree → Render Tree
  - Build phase
  - Layout phase (constraints, sizes)
  - Painting phase
  - Compositing phase
  - Rasterization (GPU)
- **Impeller vs Skia**
  - Impeller architecture (precompiled shaders)
  - When Impeller is used
  - Performance implications

### 2.1.2 Widget Tree
- **Widget Types**
  - StatelessWidget
  - StatefulWidget
  - InheritedWidget
  - ProxyWidget
  - RenderObjectWidget
  - LeafRenderObjectWidget
  - SingleChildRenderObjectWidget
  - MultiChildRenderObjectWidget
- **Widget Lifecycle**
  - `createState()`
  - `initState()`
  - `didChangeDependencies()`
  - `build()`
  - `didUpdateWidget()`
  - `deactivate()`
  - `dispose()`
  - `setState()`
- **Keys**
  - `LocalKey` (ValueKey, ObjectKey, UniqueKey)
  - `GlobalKey`
  - When to use keys
  - Performance impact of keys

### 2.1.3 Element Tree
- `Element` class
- `ComponentElement` (StatelessElement, StatefulElement)
- `RenderObjectElement`
- Element lifecycle
- Element reuse (GlobalKey)
- `update()` vs `mount()`

### 2.1.4 Render Tree
- `RenderObject` class
- `RenderBox` (2D layout)
- `RenderSliver` (scrolling)
- `performLayout()`
- `paint()`
- `hitTest()`
- `describeSemanticsConfiguration()`

### 2.1.5 Constraints & Layout
- **Constraint System**
  - Constraints go down
  - Sizes go up
  - Parent sets position
  - BoxConstraints (min/max width/height)
  - SliverConstraints
- **Layout Models**
  - Box model
  - Sliver model
  - Custom layout delegates

---

## 2.2 Widget Deep Dive

### 2.2.1 Layout Widgets
- **Single Child**
  - `Container` (decoration, constraints, padding, margin, transform)
  - `Padding`
  - `Center`, `Align`, `FractionallySizedBox`
  - `FittedBox`, `AspectRatio`
  - `ConstrainedBox`, `UnconstrainedBox`
  - `LimitedBox`, `OverflowBox`, `SizedOverflowBox`
  - `Transform`, `RotatedBox`
  - `Baseline`
  - `Offstage`, `Opacity` (opacity widget)
- **Multi Child**
  - `Row`, `Column` (mainAxis, crossAxis, MainAxisSize, CrossAxisAlignment)
  - `Stack`, `Positioned`, `Align` within Stack
  - `Wrap`, `Flow`
  - `CustomMultiChildLayout`
  - `LayoutBuilder`
  - `Builder`

### 2.2.2 Scrolling Widgets
- `SingleChildScrollView`
- `ListView` (ListView.builder, ListView.separated)
- `GridView` (GridView.builder, GridView.count, GridView.extent)
- `CustomScrollView`
- **Slivers**
  - `SliverAppBar`
  - `SliverList`, `SliverGrid`
  - `SliverToBoxAdapter`
  - `SliverFillRemaining`
  - `SliverPadding`
  - `SliverPersistentHeader`
  - `SliverAnimatedList`
  - `SliverOverlapInjector`
- `NestedScrollView`
- `ScrollController`
- `NotificationListener<ScrollNotification>`
- `ScrollPhysics` (Bouncing, Clamping, AlwaysScrollable, NeverScrollable)

### 2.2.3 Input & Forms
- `TextField`
  - `TextEditingController`
  - `FocusNode`, `FocusScope`
  - `InputDecoration`
  - `TextInputType`, `TextInputAction`
  - `TextCapitalization`
  - `TextAlign`, `TextDirection`
  - `obscureText`, `maxLines`, `minLines`
  - `onChanged`, `onSubmitted`, `onEditingComplete`
  - `TextInputFormatter` (masking, validation)
- `TextFormField`
- `Form`, `FormState`, `GlobalKey<FormState>`
- `FormField`, `FormFieldState`
- `AutofillGroup`
- `EditableText` (low-level)
- `RawKeyboardListener`

### 2.2.4 Material Design Widgets
- `Scaffold`
  - `AppBar`, `SliverAppBar`
  - `Drawer`, `EndDrawer`
  - `BottomNavigationBar`, `BottomAppBar`
  - `FloatingActionButton`, `FloatingActionButtonLocation`
  - `SnackBar`, `SnackBarAction`
  - `BottomSheet`, `ModalBottomSheet`
  - `PersistentBottomSheetController`
- `MaterialApp`, `MaterialPageRoute`
- `Card`, `ListTile`, `Divider`
- `Chip`, `ActionChip`, `FilterChip`, `ChoiceChip`
- `DataTable`, `PaginatedDataTable`
- `Stepper`, `TabBar`, `TabBarView`
- `AlertDialog`, `SimpleDialog`, `Dialog`
- `PopupMenuButton`
- `CircularProgressIndicator`, `LinearProgressIndicator`
- `Tooltip`, `InkWell`, `InkResponse`
- `MaterialBanner`, `MaterialBannerTheme`

### 2.2.5 Cupertino (iOS-style) Widgets
- `CupertinoApp`, `CupertinoPageRoute`
- `CupertinoNavigationBar`
- `CupertinoTabBar`, `CupertinoTabScaffold`
- `CupertinoButton`
- `CupertinoTextField`
- `CupertinoPicker`, `CupertinoDatePicker`
- `CupertinoActionSheet`, `CupertinoAlertDialog`
- `CupertinoSlidingSegmentedControl`
- `CupertinoSliverNavigationBar`
- `CupertinoContextMenu`

### 2.2.6 Adaptive Widgets
- `Switch.adaptive`
- `Checkbox.adaptive`
- `Radio.adaptive`
- `CircularProgressIndicator.adaptive`
- `Slider.adaptive`
- Platform-adaptive design patterns

### 2.2.7 Text & Typography
- `Text`
  - `TextStyle`
  - `TextSpan`, `InlineSpan`
  - `RichText`
  - `DefaultTextStyle`
  - `TextTheme` (Material)
  - `Typography` (Cupertino)
- Font loading (`pubspec.yaml` fonts)
- Custom fonts, Google Fonts
- `TextPainter`
- `TextHeightBehavior`
- `StrutStyle`

### 2.2.8 Images & Icons
- `Image` widget
  - `Image.asset`
  - `Image.network`
  - `Image.file`
  - `Image.memory`
- `FadeInImage`
- `CachedNetworkImage` (package)
- `Icon`, `IconTheme`
- `ImageIcon`
- `ColorFiltered`
- `ShaderMask`
- SVG support (`flutter_svg`)

### 2.2.9 Animation Widgets
- **Implicit Animations**
  - `AnimatedContainer`
  - `AnimatedOpacity`
  - `AnimatedPadding`
  - `AnimatedAlign`
  - `AnimatedPositioned`
  - `AnimatedCrossFade`
  - `AnimatedSwitcher`
  - `AnimatedDefaultTextStyle`
  - `AnimatedPhysicalModel`
  - `TweenAnimationBuilder`
- **Explicit Animations**
  - `AnimationController`
  - `Animation`, `Tween`, `CurveTween`
  - `CurvedAnimation`
  - `TweenSequence`
  - `AnimatedBuilder`
  - `AnimatedWidget`
  - `FadeTransition`, `ScaleTransition`, `SlideTransition`
  - `RotationTransition`, `SizeTransition`
  - `DecoratedBoxTransition`
  - `RelativePositionedTransition`
  - `Hero` widget
- **Staggered Animations**
  - `Interval` curves
  - `AnimationInterval`

### 2.2.10 Custom Painters
- `CustomPaint`
- `CustomPainter`
  - `paint()` method
  - `shouldRepaint()`
- `Canvas` API
  - `drawLine`, `drawRect`, `drawCircle`, `drawOval`
  - `drawArc`, `drawPath`
  - `drawImage`, `drawParagraph`
  - `clipRect`, `clipPath`, `clipRRect`
- `Path` API
  - `moveTo`, `lineTo`, `quadraticBezierTo`, `cubicTo`
  - `arcTo`, `addRect`, `addOval`
  - `close`
- `Paint` object (stroke, fill, shader, blend mode)
- `Gradient` (Linear, Radial, Sweep)
- `ShaderMask`

### 2.2.11 Gesture Handling
- `GestureDetector`
  - `onTap`, `onDoubleTap`, `onLongPress`
  - `onPanStart`, `onPanUpdate`, `onPanEnd`
  - `onScaleStart`, `onScaleUpdate`, `onScaleEnd`
  - `onVerticalDrag`, `onHorizontalDrag`
- `InkWell`, `InkResponse`
- `Dismissible`
- `LongPressDraggable`
- `Draggable`, `DragTarget`
- `Listener` (raw pointer events)
- `RawGestureDetector`
- `GestureArena` (gesture disambiguation)
- `GestureRecognizer` (custom)

---

## 2.3 Navigation & Routing

### 2.3.1 Navigator 1.0 (Imperative)
- `Navigator` widget
- `push()`, `pop()`, `pushReplacement()`
- `pushAndRemoveUntil()`, `popUntil()`
- `Route` class
- `MaterialPageRoute`, `CupertinoPageRoute`
- `PageRouteBuilder` (custom transitions)
- `ModalRoute`, `PopupRoute`
- `RouteSettings`
- `RouteObserver`, `RouteAware`
- `WillPopScope` / `PopScope` (back button handling)

### 2.3.2 Navigator 2.0 / Router (Declarative)
- `Router` widget
- `RouteInformationParser`
- `RouterDelegate`
- `RouteInformationProvider`
- `BackButtonDispatcher`
- `PlatformRouteInformationProvider`
- Deep linking with Router API

### 2.3.3 go_router (Recommended)
- `GoRouter` configuration
- `GoRoute`
- `ShellRoute`
- `StatefulShellRoute`
- `GoRoute` with path parameters
- `GoRoute` with query parameters
- `extra` parameter for passing objects
- `redirect` (guards)
- `refreshListenable`
- `GoRouterState`
- `context.go()`, `context.push()`, `context.pop()`
- `GoRouter.of(context)`, `GoRouterState.of(context)`
- Deep linking configuration
- Web URL handling

### 2.3.4 Deep Linking
- **Android**
  - App Links (HTTPS)
  - Deep links (custom scheme)
  - `AndroidManifest.xml` intent filters
  - `assetlinks.json` (domain verification)
- **iOS**
  - Universal Links
  - Custom URL schemes
  - `Info.plist` configuration
  - `apple-app-site-association` file
- **Flutter**
  - `uni_links` package
  - `app_links` package
  - Handling incoming links
  - Programmatic navigation from links

---

## 2.4 State Management

### 2.4.1 InheritedWidget & InheritedModel
- `InheritedWidget` (manual propagation)
- `InheritedModel` (selective rebuilds)
- `dependOnInheritedWidgetOfExactType()`
- `getElementForInheritedWidgetOfExactType()`

### 2.4.2 Provider (Foundation)
- `ChangeNotifier`
- `ChangeNotifierProvider`
- `ValueNotifier`, `ValueListenableBuilder`
- `Provider`, `MultiProvider`
- `Consumer`, `Selector`
- `ProxyProvider`
- `StreamProvider`, `FutureProvider`
- `ChangeNotifierProxyProvider`

### 2.4.3 Bloc / Cubit (Enterprise Standard)
- **Cubit**
  - `Cubit<State>`
  - `emit()`
  - `BlocObserver`
- **Bloc**
  - `Bloc<Event, State>`
  - `Event` classes
  - `State` classes
  - `on<Event>()`
  - `mapEventToState()` (legacy)
  - `BlocBuilder`
  - `BlocListener`
  - `BlocConsumer`
  - `BlocSelector`
  - `RepositoryProvider`
  - `BlocProvider`
  - `MultiBlocProvider`
  - `BlocObserver` (global monitoring)
  - `HydratedBloc` (persistent state)
  - `ReplayBloc` (undo/redo)
- **flutter_bloc**
  - `BlocBuilder` (rebuild on state change)
  - `BlocListener` (side effects)
  - `BlocConsumer` (builder + listener)
  - `BlocSelector` (selective rebuilds)
  - `BlocProvider` (dependency injection)
  - `RepositoryProvider`
  - `MultiBlocProvider`, `MultiRepositoryProvider`
  - `BuildContext` extensions (`context.read()`, `context.watch()`, `context.select()`)

### 2.4.4 Riverpod (Modern)
- **Providers**
  - `Provider`
  - `StateProvider`
  - `StateNotifierProvider`
  - `FutureProvider`
  - `StreamProvider`
  - `ChangeNotifierProvider`
  - `AutoDispose` variants
- **Riverpod 2.x (Notifiers)**
  - `AsyncNotifier`
  - `StateNotifier` (legacy)
  - `Family` modifier
  - `AutoDispose` modifier
  - `ProviderScope`
  - `WidgetRef`
  - `ConsumerWidget`, `ConsumerStatefulWidget`
  - `ref.watch()`, `ref.read()`, `ref.listen()`
  - `ref.invalidate()`
  - `ProviderObserver`
- **Code Generation**
  - `@riverpod` annotation
  - `riverpod_generator`
  - `riverpod_lint`

### 2.4.5 GetX (Alternative)
- `GetxController`
- `Obx`, `GetBuilder`
- `Get.put()`, `Get.find()`
- `Get.to()`, `Get.back()`
- `GetX` navigation
- `GetStorage`
- Pros/cons for enterprise use

### 2.4.6 MobX
- `Observable`
- `Action`
- `Computed`
- `Observer` widget
- `Store` classes
- `mobx_codegen`

### 2.4.7 Redux
- `Store`
- `Reducer`
- `Action`
- `Middleware`
- `StoreProvider`
- `flutter_redux`

### 2.4.8 State Management Selection Criteria
- App complexity
- Team size and expertise
- Testing requirements
- Performance needs
- Maintainability

---

## 2.5 Dependency Injection

### 2.5.1 Manual DI
- Constructor injection
- Factory patterns
- Service locator pattern
- `GetIt` package

### 2.5.2 Provider-based DI
- `Provider`, `ProxyProvider`
- `RepositoryProvider`
- `MultiProvider`

### 2.5.3 Riverpod DI
- Provider composition
- `ProviderScope` overrides
- Family providers for parameterized injection

### 2.5.4 Injectable / get_it + injectable
- `@injectable`, `@singleton`, `@lazySingleton`
- `@preResolve`
- `@module`
- `@testEnvironment`
- Code generation

---

## 2.6 Networking & API Integration

### 2.6.1 HTTP Clients
- **`http` package**
  - `get`, `post`, `put`, `delete`, `patch`
  - Headers, body encoding
  - Multipart requests
- **`dio` package** (Recommended)
  - Base options
  - Interceptors
    - Request interceptor
    - Response interceptor
    - Error interceptor
  - `CancelToken`
  - `FormData`
  - File upload/download
  - `Transformer`
  - `Adapter` (HTTP client customization)
  - Certificate pinning
  - Retry logic
- **`chopper` package**
  - Code generation for REST APIs
  - Converter, Interceptor, ErrorConverter

### 2.6.2 JSON Serialization
- **Manual parsing**
  - `jsonDecode`, `jsonEncode`
  - `fromJson`, `toJson`
- **Code generation**
  - `json_serializable`
  - `freezed` (immutable + serialization)
  - `built_value`
  - `dart_mappable`

### 2.6.3 API Architecture Patterns
- Repository pattern
- Data source pattern (remote, local, mock)
- DTO (Data Transfer Object) vs Entity
- API response wrapper
- Error handling strategies
- Retry mechanisms (exponential backoff)
- Circuit breaker pattern
- Offline-first architecture

### 2.6.4 Authentication
- Token-based auth (JWT)
- OAuth 2.0 / OpenID Connect
- Session-based auth
- Biometric auth (local_auth)
- Secure storage (flutter_secure_storage)
- Token refresh strategies
- Auth interceptors

### 2.6.5 GraphQL
- `graphql_flutter` package
- Queries, mutations, subscriptions
- `Query` widget, `Mutation` widget, `Subscription` widget
- `GraphQLClient`
- Cache policies
- Fragments
- Variables

### 2.6.6 WebSockets
- `web_socket_channel`
- `IOWebSocketChannel`
- `HtmlWebSocketChannel`
- Connection management
- Reconnection logic
- Heartbeat/ping-pong

### 2.6.7 gRPC
- `grpc` package
- Protocol Buffers
- `.proto` files
- Code generation
- Streaming RPCs

---

## 2.7 Local Storage & Persistence

### 2.7.1 SharedPreferences
- `shared_preferences` package
- `getString`, `setString`, `getInt`, `setBool`, etc.
- `SharedPreferencesAsync` (new API)
- Limitations (small data, primitive types)

### 2.7.2 Hive
- `hive` package
- Type adapters
- `Hive.openBox()`
- `Box.put()`, `Box.get()`, `Box.delete()`
- `HiveList`
- Lazy boxes
- Encryption
- Performance characteristics

### 2.7.3 SQLite
- `sqflite` package
- `openDatabase()`
- `rawQuery`, `insert`, `update`, `delete`
- `Batch` operations
- Migrations
- `sqflite_common_ffi` (desktop)

### 2.7.4 Drift (formerly Moor)
- `drift` package
- Type-safe SQL
- Tables, queries, joins
- Migrations
- DAOs (Data Access Objects)
- `drift_dev` code generation
- `drift_db_viewer`

### 2.7.5 ObjectBox
- `objectbox` package
- NoSQL database
- Relations (ToOne, ToMany, Backlinks)
- Queries
- Sync capabilities
- Code generation

### 2.7.6 Sembast
- `sembast` package
- NoSQL on top of SQLite
- Transactions
- Finders, filters, sorters

### 2.7.7 File Storage
- `path_provider`
  - `getApplicationDocumentsDirectory()`
  - `getTemporaryDirectory()`
  - `getExternalStorageDirectory()`
- `path` package
- File operations (`dart:io`)

### 2.7.8 Secure Storage
- `flutter_secure_storage`
- Keychain (iOS)
- Keystore (Android)
- Biometric-protected storage

---

## 2.8 Testing

### 2.8.1 Unit Testing
- `flutter_test` package
- `test` package
- `setUp`, `tearDown`
- `group`, `test`
- `expect`, `matcher` library
- `throwsA`, `throwsException`
- `isA<Type>()`
- `completion()` for futures
- `emits()` for streams
- `pumpAndSettle()` (widget test)

### 2.8.2 Mocking
- `mockito` package
  - `@GenerateMocks`
  - `when()`, `thenReturn()`, `thenAnswer()`
  - `verify()`, `verifyNever()`, `verifyInOrder()`
  - `any`, `anyNamed`, `captureAny`
- `mocktail` package (null-safe, simpler)
- `build_runner` for mock generation

### 2.8.3 Widget Testing
- `WidgetTester`
- `pumpWidget()`
- `pump()`, `pumpAndSettle()`
- `tap()`, `enterText()`, `drag()`
- `find` (finder API)
  - `find.byType()`, `find.byKey()`, `find.text()`
  - `find.byIcon()`, `find.byTooltip()`
  - `find.descendant()`, `find.ancestor()`
  - `find.bySemanticsLabel()`
- `tester.widget()`, `tester.widgetList()`
- `tester.state()`, `tester.element()`
- `tester.ensureVisible()`
- `tester.scrollUntilVisible()`
- Custom finders

### 2.8.4 Integration Testing
- `integration_test` package
- `IntegrationTestWidgetsFlutterBinding`
- Device interaction
- Performance testing
- Screenshot capture
- `flutter drive`

### 2.8.5 Golden Testing
- `matchesGoldenFile()`
- `flutter test --update-goldens`
- `alchemist` package
- Cross-platform golden file management

### 2.8.6 Performance Testing
- `TimelineSummary`
- `traceAction()`
- `PerformanceOverlay`
- `RepaintBoundary` analysis
- DevTools performance tab

### 2.8.7 Test Coverage
- `flutter test --coverage`
- `lcov` report generation
- `genhtml` for HTML reports
- Coverage thresholds in CI
- `codecov` integration

### 2.8.8 Testing Strategies
- TDD (Test-Driven Development)
- BDD (Behavior-Driven Development)
- Given-When-Then pattern
- Test pyramid
- Testing Clean Architecture layers
- Widget test vs integration test trade-offs

---

## 2.9 Platform Integration

### 2.9.1 Platform Channels
- **MethodChannel**
  - `invokeMethod()`
  - `setMethodCallHandler()`
  - Binary messenger
- **EventChannel**
  - Stream-based native communication
- **BasicMessageChannel**
  - Custom codecs
- **Platform Views**
  - `AndroidView`
  - `UiKitView`
  - `PlatformViewLink`
  - Hybrid composition
  - Virtual display

### 2.9.2 Platform-Specific Code
- `dart:io` (`Platform.isAndroid`, `Platform.isIOS`)
- `dart:html` (web)
- Conditional imports
- `flutter_platform_widgets`

### 2.9.3 Plugins
- Plugin architecture
- Federated plugins
- Endorsed plugins
- Creating custom plugins
- `pigeon` for type-safe platform channels

### 2.9.4 Native Modules
- Android (Kotlin/Java)
  - Activity, Fragment integration
  - Native views
  - Services, BroadcastReceivers
- iOS (Swift/Objective-C)
  - ViewController integration
  - Native views
  - AppDelegate methods

---

## 2.10 Flutter Web

### 2.10.1 Web-Specific Considerations
- Renderer selection (HTML vs CanvasKit)
- `flutter build web --web-renderer`
- URL strategy (hash vs path)
- `setUrlStrategy(PathUrlStrategy())`
- PWA support
- Service workers
- Web-specific packages
- CORS handling
- Browser compatibility

### 2.10.2 Web Performance
- Tree shaking
- Deferred loading
- Code splitting
- Image optimization for web
- WASM compilation (experimental)

---

## 2.11 Flutter Desktop

### 2.11.1 Windows
- `window_manager` package
- Native window controls
- Menu bars
- File associations

### 2.11.2 macOS
- Menu bars
- Window management
- Sandbox entitlements
- File system access

### 2.11.3 Linux
- GTK integration
- Window management
- Package distribution (snap, flatpak)

---

# PART 3: SOFTWARE ARCHITECTURE & DESIGN PATTERNS

## 3.1 Clean Architecture

### 3.1.1 Layered Architecture
- **Presentation Layer**
  - UI widgets
  - State management (Bloc/ViewModel)
  - UI logic
- **Domain Layer**
  - Entities (business objects)
  - Use cases (interactors)
  - Repository interfaces (abstract)
  - Domain services
- **Data Layer**
  - Repository implementations
  - Data sources (remote, local, cache)
  - Models (DTOs)
  - Mappers (Model ↔ Entity)

### 3.1.2 Dependency Rule
- Inner layers know nothing about outer layers
- Dependency inversion (interfaces in inner layers)
- Use cases depend on repository interfaces, not implementations

### 3.1.3 SOLID Principles in Flutter
- **S**ingle Responsibility (one widget/class, one reason to change)
- **O**pen/Closed (extension over modification)
- **L**iskov Substitution (subtypes must be substitutable)
- **I**nterface Segregation (small, focused interfaces)
- **D**ependency Inversion (depend on abstractions)

### 3.1.4 Folder Structure
```
lib/
├── main.dart
├── app.dart                    # MaterialApp, routing, theme
├── core/                       # Shared across all features
│   ├── constants/
│   │   ├── api_constants.dart
│   │   ├── app_constants.dart
│   │   └── asset_constants.dart
│   ├── errors/
│   │   ├── exceptions.dart
│   │   ├── failures.dart
│   │   └── error_handler.dart
│   ├── usecases/
│   │   └── usecase.dart        # Base UseCase class
│   ├── utils/
│   │   ├── extensions/
│   │   ├── helpers/
│   │   └── validators/
│   ├── network/
│   │   ├── network_info.dart
│   │   └── dio_client.dart
│   └── theme/
│       ├── app_theme.dart
│       ├── app_colors.dart
│       └── app_typography.dart
├── features/
│   ├── authentication/
│   │   ├── data/
│   │   │   ├── datasources/
│   │   │   │   ├── auth_remote_datasource.dart
│   │   │   │   └── auth_local_datasource.dart
│   │   │   ├── models/
│   │   │   │   ├── user_model.dart
│   │   │   │   └── token_model.dart
│   │   │   └── repositories/
│   │   │       └── auth_repository_impl.dart
│   │   ├── domain/
│   │   │   ├── entities/
│   │   │   │   └── user.dart
│   │   │   ├── repositories/
│   │   │   │   └── auth_repository.dart
│   │   │   └── usecases/
│   │   │       ├── login.dart
│   │   │       ├── logout.dart
│   │   │       └── get_current_user.dart
│   │   └── presentation/
│   │       ├── bloc/
│   │       │   ├── auth_bloc.dart
│   │       │   ├── auth_event.dart
│   │       │   └── auth_state.dart
│   │       ├── pages/
│   │       │   ├── login_page.dart
│   │       │   └── register_page.dart
│   │       └── widgets/
│   │           ├── login_form.dart
│   │           └── social_login_buttons.dart
│   └── quote/
│       ├── data/
│       ├── domain/
│       └── presentation/
└── injection_container.dart    # Dependency injection setup
```

---

## 3.2 Design Patterns in Flutter

### 3.2.1 Creational Patterns
- **Singleton** (`GetIt`, `Riverpod` singleton)
- **Factory Method** (widget factories)
- **Abstract Factory** (platform-specific widgets)
- **Builder** (Flutter's `Builder` widget, `DialogBuilder`)
- **Prototype** (clone patterns)

### 3.2.2 Structural Patterns
- **Adapter** (converting data models)
- **Decorator** (`DecoratedBox`, widget composition)
- **Facade** (simplifying complex APIs)
- **Proxy** (lazy loading, access control)
- **Bridge** (abstraction/implementation separation)

### 3.2.3 Behavioral Patterns
- **Observer** (`Stream`, `ChangeNotifier`, `Bloc`)
- **Strategy** (different algorithms for same task)
- **Command** (encapsulating requests)
- **State** (state machine pattern)
- **Chain of Responsibility** (interceptor chains)
- **Mediator** (Bloc as mediator)
- **Memento** (state restoration)

### 3.2.4 Flutter-Specific Patterns
- **BLoC Pattern** (Business Logic Component)
- **MVVM** (Model-View-ViewModel)
- **MVP** (Model-View-Presenter)
- **MVI** (Model-View-Intent)
- **Repository Pattern**
- **Unit of Work**
- **Data Mapper**

---

## 3.3 Domain-Driven Design (DDD)

### 3.3.1 Core Concepts
- **Bounded Context**
- **Entities** (identity matters)
- **Value Objects** (immutable, no identity)
- **Aggregates** (cluster of entities/VOs)
- **Aggregate Roots**
- **Domain Events**
- **Domain Services**
- **Application Services**
- **Repositories** (collection-like interface)

### 3.3.2 DDD in Flutter
- Feature modules as bounded contexts
- Shared kernel for common types
- Anti-corruption layers
- Event-driven communication between features

---

## 3.4 Micro-Frontends / Modular Architecture

### 3.4.1 Package-Based Modularity
- Internal packages (`packages/feature_auth/`)
- `melos` for monorepo management
- Package dependencies and constraints
- Independent versioning

### 3.4.2 Dynamic Features
- Deferred components (Android)
- Dynamic feature modules
- Code splitting strategies

---

## 3.5 Reactive Programming

### 3.5.1 Streams & RxDart
- `Stream` fundamentals
- `StreamController` (broadcast vs single-subscription)
- `BehaviorSubject`, `PublishSubject`, `ReplaySubject`
- `CombineLatestStream`, `MergeStream`, `ZipStream`
- `debounceTime`, `throttleTime`, `distinct`
- `switchMap`, `flatMap`, `concatMap`

### 3.5.2 Reactive State Management
- `StreamBuilder`
- `ValueListenableBuilder`
- `AnimatedBuilder` (reactive animation)
- `Bloc` as reactive pattern

---

# PART 4: FIREBASE & GOOGLE CLOUD PLATFORM (GCP)

## 4.1 Firebase Core

### 4.1.1 Firebase Setup
- `firebase_core`
- `firebase_options.dart` (FlutterFire CLI)
- `Firebase.initializeApp()`
- Environment-specific configurations (dev, staging, prod)
- `firebase.json` configuration

### 4.1.2 Firebase Authentication
- **Email/Password**
  - `createUserWithEmailAndPassword()`
  - `signInWithEmailAndPassword()`
  - `sendPasswordResetEmail()`
- **Phone Authentication**
  - `verifyPhoneNumber()`
  - OTP verification
  - Auto-retrieval timeout
- **Social Providers**
  - Google Sign-In (`google_sign_in`)
  - Apple Sign-In (`sign_in_with_apple`)
  - Facebook, Twitter, GitHub
- **Anonymous Auth**
- **Custom Auth Tokens**
- **User Management**
  - `FirebaseAuth.instance.currentUser`
  - `User.updateProfile()`
  - `User.updatePassword()`
  - `User.delete()`
  - `User.reload()`
  - `idToken` refresh
- **Auth State**
  - `authStateChanges()`
  - `userChanges()`
  - `idTokenChanges()`

### 4.1.3 Cloud Firestore
- **Data Model**
  - Collections, documents, subcollections
  - Document references
  - Field types (String, Number, Boolean, Timestamp, GeoPoint, Reference, Array, Map, Blob)
- **CRUD Operations**
  - `collection().add()`
  - `doc().set()`, `doc().get()`, `doc().update()`, `doc().delete()`
  - `collection().get()`, `collection().snapshots()`
  - Batched writes (`WriteBatch`)
  - Transactions
- **Queries**
  - `where()`, `orderBy()`, `limit()`, `startAfter()`
  - Compound queries
  - Index management
  - Query cursors (pagination)
- **Real-time**
  - `snapshots()` (real-time listeners)
  - `listen()` cancellation
- **Offline Persistence**
  - `enablePersistence()`
  - Cache size limits
  - Offline behavior
- **Security Rules**
  - `allow read, write`
  - `request.auth`
  - `resource.data`
  - `get()`, `exists()`
  - Custom claims
- **Data Modeling**
  - Normalization vs denormalization
  - One-to-many, many-to-many
  - Counters (distributed)

### 4.1.4 Firebase Realtime Database
- JSON tree structure
- `onValue`, `onChildAdded`, `onChildChanged`
- `push()`, `set()`, `update()`, `remove()`
- Offline capabilities
- Security rules
- Firestore vs RTDB comparison

### 4.1.5 Firebase Cloud Messaging (FCM)
- **Setup**
  - `firebase_messaging`
  - APNS setup (iOS)
  - Android notification channels
- **Message Types**
  - Notification messages (displayed by system)
  - Data messages (handled by app)
  - Mixed messages
- **Receiving Messages**
  - Foreground: `onMessage`
  - Background: `onBackgroundMessage`
  - Terminated: `getInitialMessage`
- **Local Notifications**
  - `flutter_local_notifications`
  - Notification channels
  - Scheduled notifications
- **Topics**
  - `subscribeToTopic()`
  - `unsubscribeFromTopic()`
- **Device Tokens**
  - `getToken()`
  - `onTokenRefresh`
  - Token management

### 4.1.6 Firebase Cloud Storage
- `firebase_storage`
- `putFile()`, `putData()`, `putString()`
- `getDownloadURL()`
- `ref().child()`
- Metadata
- Upload/download progress
- Resumable uploads
- Security rules

### 4.1.7 Firebase Crashlytics
- `firebase_crashlytics`
- `recordError()`
- `recordFlutterError()`
- `setCustomKey()`
- `setUserIdentifier()`
- `isCrashlyticsCollectionEnabled`
- Force crash testing
- Symbol upload for obfuscated builds

### 4.1.8 Firebase Analytics
- `firebase_analytics`
- `logEvent()`
- `setUserProperty()`
- `setUserId()`
- `setAnalyticsCollectionEnabled`
- Screen tracking
- Custom events
- E-commerce events
- Debug view
- Audience creation

### 4.1.9 Firebase Remote Config
- `firebase_remote_config`
- `fetchAndActivate()`
- `getString()`, `getBool()`, `getInt()`, `getDouble()`
- Parameter groups
- Conditions (platform, app version, user properties)
- A/B testing integration
- Real-time updates

### 4.1.10 Firebase Performance Monitoring
- `firebase_performance`
- `Trace` (custom traces)
- `HttpMetric` (network monitoring)
- Automatic screen rendering traces
- Custom attributes
- Performance dashboard

### 4.1.11 Firebase App Check
- `firebase_app_check`
- SafetyNet (Android)
- Device Check (iOS)
- Custom providers
- Enforcing App Check

### 4.1.12 Firebase Dynamic Links
- `firebase_dynamic_links`
- Creating links
- Receiving links
- Short links
- Custom domains
- UTM parameters

### 4.1.13 Firebase ML
- `firebase_ml_model_downloader`
- Custom model deployment
- On-device inference

---

## 4.2 Google Cloud Platform (GCP)

### 4.2.1 GCP Core Services for Flutter
- **Cloud Run**
  - Containerized backend deployment
  - HTTP/2, gRPC
  - Auto-scaling
  - Serverless containers
- **Cloud Functions**
  - HTTP functions
  - Callable functions (Firebase)
  - Event-driven functions
  - Triggers (Firestore, Storage, Pub/Sub)
- **Cloud Storage**
  - Buckets
  - Signed URLs
  - Lifecycle management
- **Cloud Pub/Sub**
  - Topics, subscriptions
  - Push/pull models
  - Message ordering
- **Cloud Tasks**
  - Async task queues
  - Retry policies
  - Rate limiting
- **Cloud Scheduler**
  - Cron jobs
  - HTTP targets
- **Secret Manager**
  - Secret versioning
  - Access control
- **Cloud Monitoring & Logging**
  - `googleapis` package
  - Structured logging
  - Error reporting

### 4.2.2 GCP Authentication in Flutter
- Service accounts
- OAuth 2.0 client IDs
- API keys (restricted)
- Identity-Aware Proxy (IAP)

### 4.2.3 GCP SDKs for Dart/Flutter
- `googleapis` package
- `googleapis_auth`
- Auto-generated API clients
- Custom API integration

---

## 4.3 Firebase + GCP Integration

### 4.3.1 Firebase + Cloud Functions
- Callable functions from Flutter
- Firestore triggers
- Auth triggers
- Storage triggers
- FCM sending from functions

### 4.3.2 Firebase + BigQuery
- Analytics export
- Custom queries
- Data warehouse integration

### 4.3.3 Firebase + Vertex AI
- Gemini API integration
- Generative AI features
- RAG (Retrieval-Augmented Generation)
- Vector search

---

# PART 5: CI/CD, DEVOPS & RELEASE MANAGEMENT

## 5.1 Version Control (Git)

### 5.1.1 Git Fundamentals
- Branching strategies (GitFlow, GitHub Flow, trunk-based)
- Feature branches
- Pull request workflow
- Code review practices
- Merge strategies (merge, squash, rebase)
- Tagging and versioning (semantic versioning)
- `.gitignore` for Flutter

### 5.1.2 Git Advanced
- `git rebase -i`
- `git cherry-pick`
- `git stash`
- `git reflog`
- Submodules / Subtrees
- Monorepo with `melos`

---

## 5.2 CI/CD Pipelines

### 5.2.1 GitHub Actions
- Workflow syntax (`on`, `jobs`, `steps`, `runs-on`)
- Matrix builds
- Caching (`actions/cache` for Flutter)
- Secrets management
- Artifact upload/download
- Conditional jobs
- Reusable workflows
- Composite actions

### 5.2.2 GitLab CI
- `.gitlab-ci.yml`
- Stages, jobs, pipelines
- Runners (shared, specific, Docker)
- Caching
- Artifacts
- Environments

### 5.2.3 Bitrise
- Flutter-specific workflows
- Step library
- Code signing
- Deploy to stores

### 5.2.4 Codemagic
- Flutter-first CI/CD
- YAML configuration
- Code signing
- Publishing automation

### 5.2.5 Azure DevOps
- Pipelines
- Build agents
- Tasks
- Releases

### 5.2.6 Jenkins
- Pipeline as code (Jenkinsfile)
- Flutter plugin
- Node management

---

## 5.3 Build & Release

### 5.3.1 Android Build
- **APK**
  - `flutter build apk`
  - `--release`, `--debug`, `--profile`
  - `--split-per-abi`
  - `--target-platform`
- **AAB (App Bundle)**
  - `flutter build appbundle`
  - Dynamic delivery
  - Play Feature Delivery
- **Signing**
  - Keystore creation (`keytool`)
  - `key.properties`
  - `build.gradle` signing config
  - Play App Signing
- **ProGuard / R8**
  - Rules configuration
  - Flutter-specific rules
- **NDK / CMake**
  - Native code compilation

### 5.3.2 iOS Build
- **Xcode Build**
  - `flutter build ios`
  - `flutter build ipa`
  - Archive, export
  - `.xcworkspace`, `.xcodeproj`
- **Signing & Provisioning**
  - Apple Developer account
  - Certificates (development, distribution)
  - Provisioning profiles
  - `match` (Fastlane)
  - Automatic signing
- **App Store Connect**
  - App Store submission
  - TestFlight
  - Beta testing
  - App review guidelines
- **CocoaPods**
  - `Podfile`
  - `pod install`
  - Pod dependencies

### 5.3.3 Web Build
- `flutter build web`
- `--release`, `--profile`
- Renderer selection
- Hosting (Firebase Hosting, GitHub Pages, AWS S3, Cloudflare)

### 5.3.4 Desktop Build
- `flutter build windows`
- `flutter build macos`
- `flutter build linux`
- Code signing (Windows, macOS)
- Notarization (macOS)
- Installer creation (MSI, DMG, Snap)

### 5.3.5 Fastlane
- `Fastfile` configuration
- Lanes (build, test, deploy)
- `match` (code signing)
- `supply` (Google Play)
- `deliver` (App Store)
- `snapshot` (screenshots)
- `frameit` (device frames)

---

## 5.4 App Store Deployment

### 5.4.1 Google Play Store
- Play Console
- App signing
- Internal testing, closed testing, open testing, production
- Staged rollouts
- Release tracks
- In-app updates
- Review process
- Content ratings
- Data safety form

### 5.4.2 Apple App Store
- App Store Connect
- App information, pricing, availability
- TestFlight (internal, external)
- App review
- App Store Optimization (ASO)
- In-app purchase configuration
- App privacy details

### 5.4.3 Over-the-Air Updates
- Code Push (App Center)
- Shorebird
- Custom update mechanisms

---

## 5.5 Monitoring & Analytics

### 5.5.1 Crash Reporting
- Firebase Crashlytics
- Sentry (`sentry_flutter`)
- Bugsnag
- Instabug

### 5.5.2 Performance Monitoring
- Firebase Performance
- Sentry performance
- Custom metrics
- ANR detection

### 5.5.3 User Analytics
- Firebase Analytics
- Mixpanel
- Amplitude
- Segment

### 5.5.4 Logging
- `logger` package
- `talker` package
- Structured logging
- Log levels
- Remote logging

---

# PART 6: PERFORMANCE OPTIMIZATION

## 6.1 Build Performance

### 6.1.1 Widget Build Optimization
- `const` constructors
- `const` widgets
- `const` collections
- `const` `EdgeInsets`, `BorderRadius`, etc.
- `const` `TextStyle`
- `const` `ThemeData`
- `const` `Icon`
- `const` `SizedBox`
- `const` `Container` (when possible)

### 6.1.2 Rebuild Optimization
- `shouldRebuild` in `InheritedWidget`
- `Selector` (Provider)
- `BlocSelector` (Bloc)
- `memo` (functional)
- `ValueKey` for list items
- `AutomaticKeepAliveClientMixin`

### 6.1.3 List Optimization
- `ListView.builder` (lazy loading)
- `ListView.separated`
- `SliverList` with `SliverChildBuilderDelegate`
- `findChildIndexCallback`
- `addAutomaticKeepAlives`
- `addRepaintBoundaries`
- `CacheExtent`
- `itemExtent` (fixed height optimization)

---

## 6.2 Rendering Performance

### 6.2.1 Repaint Boundaries
- `RepaintBoundary` widget
- When to use
- When NOT to use
- Performance impact

### 6.2.2 Layer Optimization
- `Opacity` vs `FadeTransition`
- `Transform` vs `AnimatedBuilder`
- `BackdropFilter` performance
- `ShaderMask` performance

### 6.2.3 Image Optimization
- `CachedNetworkImage`
- Image resizing before display
- `ResizeImage` provider
- WebP format
- `precacheImage()`
- Image cache management
- `ImageCache` configuration

### 6.2.4 Custom Painter Optimization
- `shouldRepaint()` logic
- `RepaintBoundary` around custom painters
- `CacheExtent` for scrollable painters

---

## 6.3 Memory Optimization

### 6.3.1 Memory Leaks
- `dispose()` pattern
- `CancelToken` for HTTP requests
- `StreamSubscription` cancellation
- `Timer` cancellation
- `AnimationController` disposal
- `TextEditingController` disposal
- `FocusNode` disposal
- `PageController` disposal
- `ScrollController` disposal

### 6.3.2 Image Memory
- `ImageCache` size limit
- `ImageCache.clear()`
- `PaintingBinding.instance.imageCache`
- `Image.memory` with `gaplessPlayback`

### 6.3.3 Large Data Handling
- Pagination
- Lazy loading
- `StreamBuilder` for large lists
- Database cursors
- Isolates for heavy processing

---

## 6.4 Startup Performance

### 6.4.1 App Startup
- `flutter_native_splash`
- Deferred initialization
- `SchedulerBinding.instance.addPostFrameCallback`
- Preloading critical data
- `SharedPreferences` preloading
- `Firebase.initializeApp()` optimization

### 6.4.2 Bundle Size
- `--split-debug-info`
- `--obfuscate`
- Tree shaking
- `dart-define` for conditional compilation
- Asset optimization
- Font subsetting
- `flutter build apk --split-per-abi`

---

## 6.5 Network Performance

### 6.5.1 Request Optimization
- Request batching
- Request deduplication
- Caching strategies (Cache-Control, ETag)
- HTTP/2 multiplexing
- Connection pooling
- Request prioritization

### 6.5.2 Response Optimization
- JSON parsing optimization
- Partial response parsing
- Response compression (gzip, brotli)
- Image optimization (WebP, responsive images)

---

## 6.6 Battery & Resource Optimization

### 6.6.1 Background Execution
- `workmanager` package
- Background fetch
- iOS background modes
- Android background services
- Foreground services

### 6.6.2 Location Optimization
- `geolocator` package
- Location accuracy settings
- Background location
- Geofencing

### 6.6.3 Sensor Optimization
- Accelerometer, gyroscope
- Sampling rates
- Batch processing

---

# PART 7: SECURITY

## 7.1 Data Security

### 7.1.1 Secure Storage
- `flutter_secure_storage`
- Keychain (iOS)
- Keystore/EncryptedSharedPreferences (Android)
- Biometric-locked storage

### 7.1.2 Encryption
- `encrypt` package (AES)
- `pointycastle` (comprehensive crypto)
- Key derivation (PBKDF2, Argon2)
- Encrypted databases (SQLCipher)
- End-to-end encryption

### 7.1.3 Certificate Pinning
- `dio` certificate pinning
- `SecurityContext`
- `HttpOverrides`
- Public key pinning
- Certificate transparency

---

## 7.2 Network Security

### 7.2.1 TLS/SSL
- TLS 1.3
- Certificate validation
- Self-signed certificates (dev only)
- Certificate transparency

### 7.2.2 API Security
- OAuth 2.0 / OpenID Connect
- JWT token management
- Refresh token rotation
- Token expiration handling
- PKCE (Proof Key for Code Exchange)
- API rate limiting
- API versioning

### 7.2.3 Deep Link Security
- URL validation
- Intent verification (Android)
- Universal Link validation (iOS)

---

## 7.3 Code Security

### 7.3.1 Code Obfuscation
- `flutter build --obfuscate`
- `--split-debug-info`
- Symbol mapping
- ProGuard/R8 rules

### 7.3.2 Reverse Engineering Protection
- Root/jailbreak detection
- Debugger detection
- Emulator detection
- Tamper detection
- Code integrity checks

### 7.3.3 Secrets Management
- Environment variables
- `dart-define`
- `.env` files (never commit)
- CI/CD secrets
- Remote config for secrets

---

## 7.4 Compliance

### 7.4.1 Data Privacy
- GDPR (EU)
- CCPA (California)
- PIPL (China)
- DPDP (India)
- Consent management
- Data retention policies
- Right to deletion
- Data portability

### 7.4.2 Accessibility
- `Semantics` widget
- `MergeSemantics`
- `ExcludeSemantics`
- Screen reader support
- TalkBack (Android)
- VoiceOver (iOS)
- Accessibility testing
- WCAG compliance

---

# PART 8: AI & MACHINE LEARNING INTEGRATION

## 8.1 On-Device ML

### 8.1.1 TensorFlow Lite
- `tflite_flutter` package
- Model conversion
- Model quantization
- Inference
- Image classification
- Object detection
- Text classification

### 8.1.2 Firebase ML
- `firebase_ml_model_downloader`
- Custom model deployment
- On-device inference

### 8.1.3 ONNX Runtime
- `onnxruntime` package
- Cross-platform ML

---

## 8.2 Cloud AI Integration

### 8.2.1 Vertex AI / Gemini
- `google_generative_ai` package
- Text generation
- Chat conversations
- Image understanding
- Embedding generation
- RAG (Retrieval-Augmented Generation)
- Vector search

### 8.2.2 OpenAI Integration
- `dart_openai` package
- GPT models
- DALL-E
- Whisper

### 8.2.3 AWS Bedrock / Azure OpenAI
- REST API integration
- Streaming responses

---

## 8.3 AI-Assisted Development (JD-Specific)

### 8.3.1 AI Coding Assistants
- GitHub Copilot
- Cursor IDE
- Gemini Code Assist
- Amazon CodeWhisperer
- Tabnine

### 8.3.2 AI Code Review
- Automated PR review
- Code quality analysis
- Security vulnerability detection

### 8.3.3 AI Documentation
- Automated doc generation
- Code explanation

### 8.3.4 AI Testing
- Test generation
- Test case suggestion
- Fuzzing

---

## 8.4 RAG Implementation

### 8.4.1 Vector Databases
- Pinecone
- Weaviate
- Chroma
- Firebase Vector Search (Vertex AI)

### 8.4.2 RAG Pipeline
- Document chunking
- Embedding generation
- Vector storage
- Similarity search
- Context injection
- Response generation

### 8.4.3 RAG in Flutter
- Chat UI for RAG
- Streaming responses
- Source attribution
- Citation display

---

# PART 9: INSURANCE DOMAIN SPECIFICS

## 9.1 Insurance Workflows

### 9.1.1 Quote Generation
- Product selection (health, motor, travel)
- Risk assessment
- Coverage selection
- Add-ons/riders
- Premium calculation
- Quote comparison
- Quote expiration

### 9.1.2 Proposal & Underwriting
- Proposal form
- Medical underwriting
- Risk evaluation
- Approval/rejection
- Counter-offer

### 9.1.3 Payment
- Premium payment
- Payment gateway integration
- EMI options
- Auto-debit setup
- Payment receipt

### 9.1.4 Policy Issuance
- Policy document generation
- PDF generation
- Digital signature
- Policy delivery
- Policy verification

### 9.1.5 Policy Management
- Policy viewing
- Policy download
- Policy endorsement
- Policy renewal
- Policy cancellation
- Policy surrender

### 9.1.6 Claims
- Claim intimation
- Claim registration
- Document upload
- Claim tracking
- Claim approval
- Claim settlement
- Cashless vs reimbursement

### 9.1.7 Customer Service
- Chatbot integration
- Ticket raising
- FAQ
- Document requests

---

## 9.2 Insurance Data Models

### 9.2.1 Policy Entity
```dart
class Policy {
  final String policyNumber;
  final PolicyType type; // health, motor, travel
  final DateTime startDate;
  final DateTime endDate;
  final double sumInsured;
  final double premium;
  final PolicyStatus status;
  final List<Coverage> coverages;
  final List<Rider> riders;
  final Insured insured;
  final Nominee nominee;
  final List<Claim> claims;
}
```

### 9.2.2 Quote Entity
```dart
class Quote {
  final String quoteId;
  final DateTime validUntil;
  final double basePremium;
  final double gst;
  final double totalPremium;
  final List<CoverageOption> options;
  final List<Discount> discounts;
}
```

---

## 9.3 Regulatory Compliance

### 9.3.1 IRDAI (India)
- Regulatory guidelines
- Consumer protection
- Data privacy requirements
- Grievance redressal

### 9.3.2 Data Security Standards
- ISO 27001
- SOC 2
- PCI DSS (for payments)

---

## 9.4 ONDC Integration (JD Mentioned)

### 9.4.1 ONDC Protocol
- Beckn protocol
- Buyer app integration
- Seller app integration
- Gateway integration
- API specifications

### 9.4.2 Insurance on ONDC
- Product catalog
- Order management
- Fulfillment
- Cancellation/return

---

# PART 10: LEADERSHIP & SOFT SKILLS

## 10.1 Technical Leadership

### 10.1.1 Architecture Decision Making
- Architecture Decision Records (ADRs)
- Trade-off analysis
- Proof of concepts (POCs)
- Spikes
- Technology evaluation

### 10.1.2 Code Standards
- Style guides (Effective Dart, Flutter style)
- Lint rules configuration
- Code review guidelines
- PR templates
- Commit message conventions

### 10.1.3 Technical Debt Management
- Identifying technical debt
- Prioritization
- Refactoring strategies
- Boy scout rule
- Strangler fig pattern

---

## 10.2 Team Management

### 10.2.1 Mentoring
- Junior developer onboarding
- Pair programming
- Code review as teaching
- Knowledge sharing sessions
- Documentation culture

### 10.2.2 Performance Management
- 1:1 meetings
- Goal setting (OKRs)
- Feedback delivery
- Career development planning

### 10.2.3 Team Building
- Cross-functional collaboration
- Retrospectives
- Team norms
- Psychological safety

---

## 10.3 Project Management

### 10.3.1 Agile/Scrum
- Sprint planning
- Daily standups
- Sprint review
- Sprint retrospective
- Backlog refinement
- Story points estimation
- Velocity tracking

### 10.3.2 Kanban
- WIP limits
- Flow metrics
- Continuous delivery

### 10.3.3 Release Management
- Release planning
- Feature flags
- Canary releases
- Blue-green deployment
- Rollback strategies

---

## 10.4 Communication

### 10.4.1 Technical Communication
- Architecture diagrams
- API documentation
- README files
- Wiki maintenance
- Technical presentations

### 10.4.2 Stakeholder Management
- Executive updates
- Progress reporting
- Risk communication
- Expectation management

---

## 10.5 Documentation

### 10.5.1 Code Documentation
- DartDoc comments (`///`)
- `dart doc` generation
- README per package
- Architecture Decision Records

### 10.5.2 API Documentation
- OpenAPI/Swagger
- Postman collections
- GraphQL schema documentation

### 10.5.3 User Documentation
- In-app help
- User guides
- FAQ
- Video tutorials

---

# PART 11: ADDITIONAL TOOLS & ECOSYSTEM

## 11.1 Development Tools

### 11.1.1 Flutter DevTools
- Widget inspector
- Layout explorer
- Performance view
- CPU profiler
- Memory view
- Network view
- Logging view
- App size tool

### 11.1.2 IDE Setup
- VS Code extensions
  - Flutter, Dart
  - Bracket Pair Colorizer
  - GitLens
  - Error Lens
- Android Studio plugins
- IntelliJ IDEA setup

### 11.1.3 Debugging
- Breakpoints
- Conditional breakpoints
- Logpoints
- Expression evaluation
- Hot reload / Hot restart
- `debugPrint()`
- `print()` vs `log()`
- `FlutterError.onError`

---

## 11.2 Popular Packages Ecosystem

### 11.2.1 UI/UX
- `flutter_screenutil` (responsive design)
- `flutter_staggered_grid_view`
- `shimmer` (loading effects)
- `flutter_slidable`
- `flutter_animate`
- `lottie` (animations)
- `rive` (interactive animations)
- `flutter_svg`

### 11.2.2 State Management
- `flutter_bloc`
- `riverpod`
- `provider`
- `get`
- `mobx`
- `redux`

### 11.2.3 Networking
- `dio`
- `http`
- `retrofit` (code generation)
- `chopper`
- `graphql_flutter`

### 11.2.4 Storage
- `hive`
- `sqflite`
- `drift`
- `objectbox`
- `shared_preferences`
- `flutter_secure_storage`

### 11.2.5 Testing
- `mockito`
- `mocktail`
- `alchemist`
- `integration_test`
- `golden_toolkit`

### 11.2.6 Utilities
- `freezed` (immutable + copyWith + serialization)
- `json_serializable`
- `build_runner`
- `intl` (internationalization)
- `equatable`
- `dartz` (functional programming)
- `get_it` (service locator)
- `injectable`
- `go_router`
- `auto_route`

### 11.2.7 Maps & Location
- `google_maps_flutter`
- `flutter_map` (OpenStreetMap)
- `geolocator`
- `geocoding`

### 11.2.8 Payments
- `razorpay_flutter`
- `stripe_flutter`
- `pay` (Google Pay, Apple Pay)

### 11.2.9 Social
- `share_plus`
- `url_launcher`
- `image_picker`
- `file_picker`

---

## 11.3 Internationalization (i18n)

### 11.3.1 `flutter_localizations`
- `MaterialLocalizations`
- `CupertinoLocalizations`
- `GlobalMaterialLocalizations.delegate`

### 11.3.2 `intl` Package
- `DateFormat`
- `NumberFormat`
- `BidiFormatter`
- `MessageFormat`

### 11.3.3 ARB Files
- `.arb` (Application Resource Bundle)
- `intl_translation` / `intl_utils`
- `flutter_gen` for code generation
- Pluralization
- Gender formatting
- Placeholders
- Select messages

### 11.3.4 RTL Support
- `Directionality` widget
- `TextDirection`
- RTL layout testing
- Arabic, Hebrew support

---

## 11.4 Accessibility

### 11.4.1 Screen Readers
- `Semantics` widget
- `SemanticsProperties`
- `label`, `hint`, `value`
- `button`, `header`, `textField`
- `sortKey`
- `hidden`

### 11.4.2 Visual Accessibility
- `MediaQueryData.accessibleNavigation`
- High contrast mode
- Large text mode
- Color blindness support
- Focus indicators

### 11.4.3 Motor Accessibility
- `FocusNode` management
- Keyboard navigation
- Switch control support
- Voice control

---

## 11.5 Flutter for Embedded & Other Platforms

### 11.5.1 Flutter Embedded
- Raspberry Pi
- Custom Linux embedders
- Automotive (Flutter Automotive)

### 11.5.2 Flutter for Wearables
- Wear OS (Android)
- watchOS (Apple Watch — limited)

### 11.5.3 Flutter for TV
- Android TV
- Apple TV (limited)

---

# PART 12: EMERGING TRENDS & FUTURE

## 12.1 Flutter 3.x+ Features
- Impeller (rendering engine)
- Material 3 (Material You)
- Dart 3 records, patterns, sealed classes
- Fragment shaders
- WASM compilation
- Super apps architecture
- Multi-window support (desktop)

## 12.2 AI/ML Trends
- On-device LLMs
- Edge AI
- Federated learning
- AI-powered UI generation
- Predictive analytics

## 12.3 Cross-Platform Evolution
- Flutter vs React Native
- Flutter vs Kotlin Multiplatform
- Flutter vs SwiftUI/Jetpack Compose
- WebAssembly future

---

# 📋 QUICK REFERENCE: JD MAPPING

| JD Requirement | Relevant Sections |
|--------------|-----------------|
| Flutter & Dart (7-9 years) | Parts 1, 2, 3 |
| State Management (Bloc, Riverpod, etc.) | 2.4, 3.1 |
| Cloud-native GCP | Parts 4, 5 |
| REST APIs, GraphQL | 2.6 |
| Firebase | 4.1 |
| CI/CD | Part 5 |
| AI-assisted development | 8.3 |
| RAG solutions | 8.4 |
| General Insurance domain | Part 9 |
| ONDC, PMBY, SARTHI | 9.4 |
| Performance optimization | Part 6 |
| Security | Part 7 |
| Leadership & mentoring | Part 10 |
| Testing | 2.8 |

---

This is your **master index**. Each item above can be expanded into deep-dive tutorials, code examples, and hands-on exercises. 

---

# 📚 Learning Resources & Navigation

## 🔗 Quick Access Links

### Core Learning Paths
- **[Phase 1: Dart Fundamentals](./dart-fundamentals/phase-1/1.1.1-variables-and-data-types.md)** - Start here
  - [Phase 2: Advanced Dart Features](./dart-fundamentals/phase-2/1.4.1-pattern-matching-and-destructuring.md)
  - [Phase 3: Dart Ecosystem](./dart-fundamentals/phase-3/1.5.1-pub-package-manager.md)

### Flutter Development
- [Phase 4: Flutter Framework Basics](./dart-fundamentals/phase-4/2.1-flutter-architecture.md)
- [Phase 5: Advanced Flutter Development](./dart-fundamentals/phase-5/3.1-advanced-ui-patterns.md)

---

## 🎯 Learning Path Recommendation

### Beginner (Start Here)
```
Week 1-2:  Dart Fundamentals (Phase 1)
Week 3:    Advanced Dart Features (Phase 2)
Week 4:    Dart Ecosystem (Phase 3)
Week 5-7:  Flutter Framework Basics (Phase 4)
Week 8-9:  Advanced Flutter Development (Phase 5)
```

### Intermediate
- Focus on state management patterns
- Build 3-5 complete Flutter apps
- Master async programming

### Advanced
- Performance optimization
- Custom widgets and animations
- Platform integration
- Enterprise patterns

---

## 📖 How to Use This Index

1. **Start with Dart**: Begin in [Phase 1: Variables & Data Types](./dart-fundamentals/phase-1/1.1.1-variables-and-data-types.md)
2. **Follow Phases**: Each phase builds on the previous one
3. **Read Detailed Guides**: Each MD file has comprehensive examples and explanations
4. **Practice Code**: Execute all code examples provided
5. **Build Projects**: Apply learning by building real applications

---

## 🔍 Find Topics Quickly

**By Category:**
- Variables & Types: [1.1.1](./dart-fundamentals/phase-1/1.1.1-variables-and-data-types.md)
- Functions: [1.1.4](./dart-fundamentals/phase-1/1.1.4-functions.md)
- Classes & OOP: [1.2.1](./dart-fundamentals/phase-1/1.2.1-classes.md)
- Async Programming: [1.4.2](./dart-fundamentals/phase-2/1.4.2-futures-and-async-await.md)
- State Management: [2.3](./dart-fundamentals/phase-4/2.3-state-management.md)
- Testing: [1.5.3](./dart-fundamentals/phase-3/1.5.3-documentation-and-testing.md)

---

## 📊 Progress Tracking

Track your progress through each phase:
- [ ] Phase 1: Dart Fundamentals
- [ ] Phase 2: Advanced Dart Features
- [ ] Phase 3: Dart Ecosystem
- [ ] Phase 4: Flutter Framework Basics
- [ ] Phase 5: Advanced Flutter Development

---

## 🆘 Getting Help

### Common Questions
- **"Where do I start?"** → [Phase 1: Variables & Data Types](./dart-fundamentals/phase-1/1.1.1-variables-and-data-types.md)
- **"How do I handle async code?"** → [Futures & Async-Await](./dart-fundamentals/phase-2/1.4.2-futures-and-async-await.md)
- **"What state management should I use?"** → [State Management](./dart-fundamentals/phase-4/2.3-state-management.md)
- **"How do I test my code?"** → [Documentation & Testing](./dart-fundamentals/phase-3/1.5.3-documentation-and-testing.md)

---

## 🌐 External Resources

- [Official Dart Documentation](https://dart.dev)
- [Official Flutter Documentation](https://flutter.dev)
- [Effective Dart Guide](https://dart.dev/guides/language/effective-dart)
- [Flutter Cookbook](https://flutter.dev/docs/cookbook)
- [Pub Package Repository](https://pub.dev)

---

**Last Updated:** 2026-06-25  
**Status:** 🚀 Framework structure complete with comprehensive guides  

**Ready to start learning? Begin with [Phase 1: Variables & Data Types](./dart-fundamentals/phase-1/1.1.1-variables-and-data-types.md)!**