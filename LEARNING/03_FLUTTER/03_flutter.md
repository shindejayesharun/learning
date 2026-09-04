```markdown
# 03_FLUTTER - Master Index

---

## 03_1_Flutter_Fundamentals

### Flutter_Architecture_Overview
- What is Flutter
  - UI Toolkit
  - Cross-platform (Mobile, Web, Desktop)
  - Single Codebase
  - Not a Framework (It's a Framework)
- Flutter Architecture Layers
  - Framework Layer (Dart)
  - Engine Layer (C++)
  - Embedder Layer (Platform-specific)
- How Flutter Renders
  - Dart → Widgets → Elements → RenderObjects → Engine → GPU
  - No Platform UI Components
  - Own Rendering Engine (Impeller/Skia)
- Flutter vs Other Frameworks
  - vs React Native
  - vs Xamarin
  - vs Kotlin Multiplatform
  - vs Ionic/Capacitor
- Dart and Flutter Relationship
  - Why Dart
  - JIT for Development
  - AOT for Production
  - Tree Shaking
- Flutter Ecosystem
  - pub.dev
  - Flutter Packages
  - Dart Packages
  - Fireflutter

### Widget_Tree_Element_Tree_RenderObject
- Three Trees
  - Widget Tree (Configuration)
  - Element Tree (Lifecycle)
  - RenderObject Tree (Layout & Paint)
- Widget
  - Immutable Configuration
  - Describes Part of UI
  - createElement()
  - Lightweight (Recreated Often)
- Element
  - Widget Instance in Tree
  - Manages Lifecycle
  - Bridges Widget ↔ RenderObject
  - createElement() → Widget
  - mount()
  - update()
  - unmount()
  - Element Types
    - ComponentElement (Stateless, Stateful)
    - RenderObjectElement
- RenderObject
  - Layout & Paint
  - performLayout()
  - paint()
  - hitTest()
  - Heavyweight (Reuse When Possible)
- Tree Reconciliation
  - canUpdate()
  - Widget Type + Key Comparison
  - Element Reuse
  - Why const Optimizes
- Debugging Trees
  - Flutter Inspector
  - Widget Tree View
  - Render Tree View
  - Select Widget Mode

### Stateless_vs_Stateful_Widgets
- StatelessWidget
  - Definition
  - build() Method
  - Immutable
  - When to Use
  - Internal State (Local Variables)
  - Cannot Change After Build
- StatefulWidget
  - Definition
  - createState()
  - State<T> Object
  - Mutable State
  - When to Use
  - Lifecycle
- State Object
  - initState()
  - didChangeDependencies()
  - build()
  - didUpdateWidget()
  - setState()
  - deactivate()
  - dispose()
- setState() Deep Dive
  - What It Does
  - Marks Widget Dirty
  - Triggers rebuild
  - Not Immediate
  - Async after setState
  - Multiple setState Calls
  - setState in dispose (Error)
- When to Use Which
  - Decision Flowchart
  - Common Mistakes
  - Overusing Stateful

### Keys
- What are Keys
  - Identity for Widgets
  - Used by Reconciliation
  - Optional but Important
- Default Behavior Without Keys
  - Position-based Matching
  - When It Fails
- Key Types
  - ValueKey
    - Based on Value
    - When to Use
  - ObjectKey
    - Based on Object Identity
    - When to Use
  - UniqueKey
    - Always Unique
    - Forces Rebuild
    - When to Use
  - GlobalKey
    - Across Widget Trees
    - Access State
    - BuildContext
    - When to Use
    - When to Avoid
- Key in Lists
  - Reordering Problem
  - State Preservation
  - Animation Preservation
- GlobalKey Deep Dive
  - GlobalKey.currentState
  - GlobalKey.currentContext
  - GlobalKey.currentWidget
  - Using with Form
  - Using with Scaffold
  - Risks and Alternatives
- Key Best Practices
  - Use ValueKey for List Items
  - Avoid GlobalKey in ListView
  - UniqueKey Sparingly
  - Key in Stateful vs Stateless

### Build_Context
- What is BuildContext
  - Handle to Widget Location in Tree
  - Element Implements BuildContext
  - Passed to build()
  - Not a Widget
- BuildContext Capabilities
  - Find Ancestor Widgets
  - Theme.of(context)
  - MediaQuery.of(context)
  - Navigator.of(context)
  - Scaffold.of(context)
  - Provider.of(context)
  - InheritedWidget Access
- Using BuildContext
  - In build() Method
  - In initState() (Error)
  - In didChangeDependencies() (OK)
  - After Async Gap (Stale Context)
- BuildContext and Lifecycle
  - When Context is Valid
  - When Context Becomes Invalid
  - mounted Property
  - Stale Context Error
- Common Mistakes
  - Saving Context for Later
  - Using Context in Async
  - Context in initState

### Widget_Lifecycle
- StatelessWidget Lifecycle
  - Constructor
  - build()
  - (No Other Lifecycle)
- StatefulWidget Lifecycle
  - Constructor (Widget)
  - createElement()
  - createState() → State Object
  - State: initState()
  - State: didChangeDependencies()
  - State: build()
  - State: didUpdateWidget(c)
  - State: setState() → build()
  - State: deactivate()
  - State: dispose()
- Lifecycle Diagram
  - Flow Chart
  - Order of Calls
  - Multiple Builds
- initState()
  - Called Once
  - Initialize State
  - Subscribe to Streams
  - Cannot Use Context for InheritedWidget
- didChangeDependencies()
  - Called When Dependency Changes
  - InheritedWidget Changes
  - First Call After initState
- didUpdateWidget()
  - Called When Parent Rebuilds with New Config
  - widget Property Updated
  - Compare old vs new
- deactivate()
  - Called When Removed from Tree
  - Might Be Reinserted
  - Cleanup Temporary Resources
- dispose()
  - Called Once Before Permanent Removal
  - Cancel Subscriptions
  - Close Controllers
  - Clean Up Resources
  - Never Called Again
- mounted Property
  - Check if Still in Tree
  - After dispose: false
  - Use Before Async Operations

### Flutter_Rendering_Pipeline
- Render Pipeline Overview
  - Build Phase
  - Layout Phase
  - Paint Phase
  - Composite Phase
- Build Phase
  - Widget.build() Called
  - Creates New Widget Tree
  - Diffing (Reconciliation)
  - Element Tree Updated
- Layout Phase
  - RenderObject.performLayout()
  - Constraints Down
  - Sizes Up
  - Parent Sets Child Position
  - BoxConstraints
    - minWidth, maxWidth
    - minHeight, maxHeight
    - Tight vs Loose
    - Unbounded
  - Layout Algorithm
    - Single Child
    - Multi Child
    - Intrinsic Dimensions
- Paint Phase
  - RenderObject.paint()
  - Painting Context
  - Paint Order (Back to Front)
  - Clip
  - Transform
  - Compositing Layers
- Composite Phase
  - Engine Takes Layers
  - GPU Compositing
  - Final Pixel Output
- Frame Timing
  - vsync Signal
  - 60fps = 16.67ms per Frame
  - Frame Budget Breakdown
- Performance Implications
  - Rebuild Cost
  - Relayout Cost
  - Repaint Cost
  - Raster Cost

---

## 03_2_Layout_Widgets

### Single_Child_Layouts
- Container
  - Properties
    - padding, margin
    - color, decoration
    - width, height
    - constraints
    - alignment
    - transform
    - clipBehavior
  - When to Use vs Not
- Padding
  - padding Property
  - EdgeInsets
    - all()
    - symmetric()
    - only()
    - fromLTRB()
    - fromWindowPadding()
  - vs Container with padding
- Align
  - alignment Property
  - Alignment Class
    - Alignment(x, y)
    - Alignment.topLeft, etc.
    - Alignment(-1, -1) to (1, 1)
  - widthFactor, heightFactor
- Center
  - Extends Align
  - alignment: Alignment.center
  - When to Use vs Align
- SizedBox
  - width, height
  - SizedBox.expand()
  - SizedBox.shrink()
  - vs Container with Size
  - Spacing Usage
- ConstrainedBox
  - constraints: BoxConstraints
  - Tight, Loose, Expand
  - Forcing Size
- UnconstrainedBox
  - Remove Parent Constraints
  - Let Child Be Natural Size
  - Use Cases
- LimitedBox
  - maxWidth, maxHeight
  - When Unconstrained
- FractionallySizedBox
  - widthFactor, heightFactor
  - Fraction of Parent
  - alignment
- AspectRatio
  - aspectRatio Property
  - Width / Height Ratio
  - Video Containers
- FittedBox
  - fit: BoxFit
  - Scale Child to Fit
  - Clipping
- IntrinsicHeight
  - Child's Intrinsic Height
  - Performance Cost
- IntrinsicWidth
  - Child's Intrinsic Width
  - Performance Cost
- Transform
  - transform: Matrix4
  - transformAlignment
  - vs RotatedBox
- OverflowBox
  - Allow Child to Overflow
  - maxWidth, maxHeight
- SizedOverflowBox
  - Size Different from Child
- Baseline
  - baseline: BaselineType
  - baselineValue
- DecoratedBox
  - decoration: BoxDecoration
  - position: DecorationPosition
  - (Usually via Container)

### Multi_Child_Layouts
- Row
  - Horizontal Layout
  - Main Axis: Horizontal
  - Cross Axis: Vertical
  - mainAxisAlignment
    - start, end, center
    - spaceBetween, spaceAround, spaceEvenly
  - crossAxisAlignment
    - start, end, center, stretch, baseline
  - mainAxisSize
    - max, min
  - TextBaseline
  - VerticalDirection
  - Children Overflow
  - Flexible/Expanded in Row
- Column
  - Vertical Layout
  - Same Properties as Row
  - Main Axis: Vertical
  - Cross Axis: Horizontal
  - Children Overflow
  - Flexible/Expanded in Column
- Stack
  - Stacked Children
  - Positioned Children
  - alignment (Default Position)
  - fit: StackFit
    - loose, expand, passThrough
  - clipBehavior
  - Stack Ordering (Last on Top)
- IndexedStack
  - Shows One Child at Index
  - Other Children Keep State
  - vs Offstage
  - Tab Views
- Wrap
  - Wrapping Layout
  - Like Row but Wraps
  - direction
  - alignment
  - spacing, runSpacing
  - crossAlignment
  - runAlignment
  - textDirection
- Flow
  - Custom Flow Layout
  - FlowDelegate
  - paintChildren()
  - shouldRepaint()
  - vs Wrap
- ListView (Basic)
  - Default Constructor
  - Children (Small Lists)
  - scrollDirection
  - reverse
  - padding
  - primary
  - physics
- GridView (Basic)
  - GridView()
  - children (Small Grids)
  - gridDelegate
  - scrollDirection
- CustomMultiChildLayout
  - MultiChildLayoutDelegate
  - performLayout()
  - shouldRelayout()
  - hasChild()
  - layoutChild()
  - positionChild()

### Slivers
- SliverList
  - delegate: SliverChildListDelegate
  - delegate: SliverChildBuilderDelegate
  - Lazy Loading
  - Item Extent
- SliverGrid
  - SliverGridDelegateWithFixedCrossAxisCount
  - SliverGridDelegateWithMaxCrossAxisExtent
  - Child Builder
- SliverAppBar
  - flexibleSpace
  - expandedHeight
  - floating
  - pinned
  - snap
  - elevation
  - backgroundColor
  - leading, actions, title
  - bottom (TabBar)
  - stretch
  - stretchTriggerOffset
  - onStretchTrigger
- SliverToBoxAdapter
  - Non-sliver Widget in CustomScrollView
  - Single Child
- SliverPadding
  - Padding Around Slivers
- SliverPersistentHeader
  - PersistentHeaderDelegate
  - minExtent, maxExtent
  - build()
  - shouldRebuild()
  - Floating vs Pinned
- SliverFillViewport
  - Each Child Full Viewport
  - PageView-like in ScrollView
- SliverAnimatedList
  - Animated Insertion/Removal
  - GlobalKey<State<SliverAnimatedListState>>
  - insertItem(), removeItem()
- CustomScrollView
  - slivers: []
  - Combining Slivers
  - scrollDirection
  - physics
  - controller
  - Primary
- NestedScrollView
  - headerSliverBuilder
  - body
  - innerScrollViewIsAttached
  - coordinate with TabBar
- Sliver Layout Prototypes
  - SliverPrototypeExtentList
- Sliver Fade Transition
  - SliverFadeTransition
- Sliver Opacity
  - SliverOpacity
- Sliver Ignore Pointer
  - SliverIgnorePointer
- Sliver Padding
  - SliverPadding
- Sliver Visibility
  - SliverVisibility

### Custom_Multi_Child_Layout
- CustomMultiChildLayout Widget
  - delegate Parameter
  - children Parameter
- MultiChildLayoutDelegate
  - Abstract Class
  - performLayout() - Implement
  - shouldRelayout() - Implement
  - hasChild() - Helper
  - layoutChild() - Helper
  - positionChild() - Helper
  - getSize() - Override Optional
- Implementing performLayout
  - Access Size Constraints
  - Layout Each Child
  - Position Each Child
  - Return Size
- Implementing shouldRelayout
  - Compare Old vs New Delegate
  - Return true to Relayout
- Practical Examples
  - Custom Flow Layout
  - Pin Positioning
  - Overlapping Layout
  - Circular Layout
  - Diagonal Layout

### LayoutBuilder_MediaQuery
- LayoutBuilder
  - builder(context, constraints)
  - BoxConstraints Parameter
  - maxWidth, maxHeight
  - minWidth, minHeight
  - hasBoundedWidth, hasBoundedHeight
  - Build Different Layouts by Size
  - Responsive Design
  - vs MediaQuery for Layout
- MediaQuery
  - MediaQuery.of(context)
  - MediaQueryData Properties
    - size (width, height)
    - devicePixelRatio
    - textScaleFactor
    - platformBrightness
    - padding (Safe Area)
    - viewInsets (Keyboard)
    - viewPadding
    - alwaysUse24HourFormat
    - accessibleNavigation
    - disableAnimations
    - boldText
    - orientation
  - MediaQuery.removePadding()
  - MediaQuery.removeViewPadding()
  - MediaQuery.removeViewInsets()
- SafeArea
  - Wraps Child
  - Applies Safe Area Padding
  - top, bottom, left, right
  - minimum Padding
  - vs MediaQuery.padding
- MediaQuery vs LayoutBuilder
  - MediaQuery: Device Info
  - LayoutBuilder: Parent Constraints
  - When to Use Which
- Responsive Design Patterns
  - Breakpoints
  - LayoutBuilder with Breakpoints
  - Adaptive Layout
  - Responsive Builder Packages

### Responsive_Adaptive_UI
- Responsive vs Adaptive
  - Responsive: Same UI, Different Sizes
  - Adaptive: Different UI per Platform
- Responsive Design
  - Breakpoint System
  - Mobile (< 600)
  - Tablet (600-1200)
  - Desktop (> 1200)
  - LayoutBuilder Pattern
  - ResponsiveGridLayout
- Adaptive Design
  - Platform Check
    - Platform.isAndroid
    - Platform.isIOS
    - Platform.isMacOS
    - Platform.isWindows
    - Platform.isLinux
    - kIsWeb
  - Conditional Widget Selection
  - Material vs Cupertino
- Material vs Cupertino
  - MaterialApp
  - CupertinoApp
  - Mixed Usage
  - Platform-aware Widgets
- Adaptive Widgets
  - AdaptiveText
  - AdaptiveIcon
  - AdaptiveButton
  - Custom Adaptive Widgets
- Responsive Packages
  - responsive_framework
  - flutter_responsive_screen
  - responsive_builder
- Practical Patterns
  - Navigation Rail (Desktop) vs Drawer (Mobile)
  - Bottom Nav (Mobile) vs Side Nav (Desktop)
  - Grid Columns Based on Width
  - Font Size Scaling
  - Spacing Scaling
- Window Manager (Desktop)
  - window_size
  - desktop_window
  - Setting Minimum Size
  - Maximize, Minimize

---

## 03_3_Navigation_Routing

### Navigator_1_0_Basics
- Navigator Fundamentals
  - Navigator Widget
  - Navigator State
  - Route Stack (LIFO)
  - push()
  - pop()
  - pushReplacement()
  - pushAndRemoveUntil()
  - popUntil()
- MaterialPageRoute
  - Creates Material Transition
  - builder Parameter
  - settings (RouteSettings)
  - maintainState
  - fullscreenDialog
  - Transition Duration
- Route
  - Route Class
  - RouteSettings
  - isCurrent
  - isFirst
  - willHandlePopInternally
- Navigator.push()
  - Returns Future
  - Await Result
  - Passing Data Forward
- Navigator.pop()
  - With Result
  - popUntil()
  - maybePop()
- Navigator.pushReplacement()
  - Replace Current Route
  - No Back to Previous
- Navigator.pushAndRemoveUntil()
  - Clear Stack
  - New Root
  - Login → Home Pattern
- Navigator.popUntil()
  - Pop Until Predicate
  - RoutePredicate
- Named Routes
  - routes: { '/': (context) => ... }
  - Navigator.pushNamed()
  - Navigator.pushReplacementNamed()
  - Arguments Parameter
  - onGenerateRoute
  - onUnknownRoute
- Modal Routes
  - fullscreenDialog: true
  - CupertinoPageRoute
  - CustomPageRoute
- Transition Animations
  - PageRouteBuilder
  - transitionsBuilder
  - slideTransition
  - fadeTransition
  - Custom Transitions

### Navigator_2_0_Deep_Dive
- Why Navigator 2.0
  - Declarative Routing
  - Full Control Over Stack
  - Deep Linking Support
  - Web URL Sync
- Core Classes
  - Router
  - RouterDelegate
  - RouteInformationParser
  - BackButtonDispatcher
- RouterDelegate
  - Abstract Methods
    - build()
    - setNewRoutePath()
    - popRoute()
  - currentConfiguration
  - _navigatorKey
  - Managing Page Stack
- RouteInformationParser
  - parseRouteInformation()
  - restoreRouteInformation()
- BackButtonDispatcher
  - Handling System Back
  - Web Back Button
  - Android Back Button
- Page Class
  - Page<T>
  - MaterialPage
  - CupertinoPage
  - TransitionBuilderPage
  - key, name, arguments
  - child
- Router Widget
  - routerDelegate
  - routeInformationParser
  - backButtonDispatcher
- Implementing Navigator 2.0
  - Step by Step
  - Page Stack Management
  - Parsing Route Info
  - Restoring Route Info
  - Handling Back
- Complex Scenarios
  - Nested Navigators
  - Bottom Navigation with State
  - Tab Navigation
  - Shell Route Pattern

### Go_Router
- GoRouter Setup
  - Installation
  - GoRouter Configuration
  - routerConfig in MaterialApp.router
  - refreshListenable
- Route Definitions
  - GoRoute
    - path
    - builder
    - redirect
    - onExit
    - pageBuilder
  - ShellRoute
    - builder
    - routes
  - StatefulShellRoute
    - builder
    - branches
- Path Parameters
  - :param Syntax
  - GoRouterState.parameters
  - pathParameters
- Query Parameters
  - GoRouterState.uri.queryParameters
- Navigation Methods
  - context.go('/path')
  - context.push('/path')
  - context.pop()
  - context.goNamed('name')
  - context.pushNamed('name')
  - Go.of(context).go()
- Named Routes
  - name Property on GoRoute
  - pathParameters in goNamed
  - queryParameters in goNamed
- Redirect
  - redirect Function
  - Guard Pattern
  - Auth Redirect
  - Route Level Redirect
  - Global Redirect
- Nested Routes
  - routes: [] Inside GoRoute
  - Parent Route with ShellRoute
  - Nested Navigation
- Shell Routes
  - ShellRoute Widget
  - Persistent UI (Bottom Nav)
  - ShellRouteContent
- Stateful Shell Routes
  - StatefulShellRoute.indexedStack
  - Branches
  - State Preservation
  - Bottom Nav with State
- Deep Linking
  - Built-in Support
  - URI Parsing
  - Web Integration
- Route Guards
  - redirect as Guard
  - Auth Guards
  - Role Guards
- Redirection
  - Redirect Function
  - Login Flow
  - Error Pages
- GoRouter.refresh()
  - Trigger Rebuild
  - Auth State Changes
  - RefreshListenable
- Error Handling
  - errorBuilder
  - errorPageBuilder
- Custom Transitions
  - pageBuilder on GoRoute
  - CustomTransitionPage
- GoRouter of Context
  - GoRouter.of(context)
  - GoRouterState.of(context)

### Deep_Linking
- What is Deep Linking
  - URL → App Screen
  - Web URLs
  - App Links (Android)
  - Universal Links (iOS)
- Android App Links
  - intent-filter in AndroidManifest.xml
  - autoVerify
  - assetlinks.json
  - Hosting Verification File
  - Testing App Links
- iOS Universal Links
  - apple-app-site-association File
  - Associated Domains in Xcode
  - Hosting AASA File
  - Testing Universal Links
- Custom URL Schemes
  - myapp://path
  - URL Scheme Registration
  - Android intent-filter
  - iOS URL Types
  - Limitations
- uni_links Package
  - getInitialLink()
  - uriLinkStream
  - Setup for Each Platform
- Deep Link in GoRouter
  - Built-in Deep Link Support
  - URI Parsing
  - Path Matching
  - Parameter Extraction
- Deep Link Testing
  - Android: adb shell am start
  - iOS: Xcode Scheme
  - Web: Direct URL
- Common Issues
  - Verification Failures
  - Multiple Apps Handling Same Link
  - Redirect Chains
  - Not Opening App

### Bottom_Navigation_Drawer
- Bottom Navigation
  - BottomNavigationBar Widget
    - items
    - currentIndex
    - onTap
    - type (fixed, shifting)
    - selectedItemColor, unselectedItemColor
    - backgroundColor
    - elevation
  - NavigationBar Widget (Material 3)
    - destinations
    - selectedIndex
    - onDestinationSelected
    - indicatorColor
    - labelBehavior
  - State Preservation
    - IndexedStack
    - PageStorage
    - StatefulShellRoute
  - with BLoC
  - with Riverpod
- Navigation Rail
  - NavigationRail Widget
  - Desktop/Tablet Pattern
  - destinations
  - selectedIndex
  - onDestinationSelected
  - trailing
  - extended (Label Always Visible)
  - Responsive: Rail vs Bottom Nav
- Navigation Drawer
  - Drawer Widget
  - DrawerHeader
  - ListView with ListTile
  - endDrawer
  - DrawerController
  - Drawer Account Header
- Drawer + Bottom Nav Combination
  - Responsive Pattern
  - Breakpoint-based Selection

---

## 03_4_State_Management

### BLoC_Cubit
- BLoC_Pattern_Fundamentals
  - Business Logic Component
  - Separation of Concerns
  - Input → Bloc → Output
  - Unidirectional Data Flow
  - Why BLoC
  - BLoC vs Other Patterns
- Events_States
  - Events (Input)
    - Base Event Class
    - Event Naming Convention
    - Event with Payload
  - States (Output)
    - Base State Class
    - State Naming Convention
    - State with Properties
    - Loading/Loaded/Error Pattern
    - Sealed Class States
- Cubit_Simple_State
  - What is Cubit
  - Simpler Than BLoC
  - Functions Instead of Events
  - emit() State
  - When to Use Cubit vs BLoC
  - State Management in Cubit
  - Testing Cubit
- BLoC_To_BLoC_Communication
  - One Bloc Listens to Another
  - Stream Subscription in Bloc
  - add() from Another Bloc
  - Shared Repository Pattern
  - Event Transformations
- BlocObserver
  - What is BlocObserver
  - onChange()
  - onTransition()
  - onError()
  - onCreate()
  - onClose()
  - Global Observer Setup
  - Custom Observer for Logging
- Hydration_Persistence
  - Hydrated Bloc
  - Hydrated Cubit
  - fromJson() / toJson()
  - Storage (Hive, Shared Preferences)
  - When to Hydrate
  - Clearing Hydration
- Bloc_Testing
  - bloc_test Package
  - blocTest() Function
  - build() - Create Bloc
  - act() - Add Events
  - expect() - Verify States
  - Initial State
  - Testing Multiple Events
  - Testing Error States
  - Testing Stream
- Best_Practices_Antipatterns
  - One Bloc Per Feature
  - Bloc Should Not Depend on UI
  - No BuildContext in Bloc
  - Sealed Classes for States
  - Freezed for Events/States
  - Naming Conventions
  - Antipattern: God Bloc
  - Antipattern: UI in Bloc
  - Antipattern: Direct Repository Access from UI

### Riverpod
- Riverpod_Concepts
  - What is Riverpod
  - Provider as Global Declaration
  - No BuildContext Needed
  - Compile-time Safety
  - Auto-dispose
  - Riverpod 2.x Changes
- Provider_Types
  - Provider (Computed/Read-only)
  - StateProvider (Simple Mutable)
  - StateNotifierProvider (Complex Mutable)
  - FutureProvider (Async Value)
  - StreamProvider (Stream Value)
  - ChangeNotifierProvider (Legacy)
  - Provider.of() (Legacy)
- Code_Generation
  - @riverpod Annotation
  - build() Method
  - Generated Providers
  - @riverpod vs @Riverpod
  - keepAlive
  - Dependencies Between Providers
  - Ref Object
    - ref.watch()
    - ref.read()
    - ref.listen()
    - ref.invalidate()
    - ref.refresh()
    - ref.onDispose()
- StateNotifier_AsyncNotifier
  - StateNotifier (StateNotifierProvider)
  - AsyncNotifier (asyncNotifierProvider)
  - build() Method
  - state Property
  - Methods to Modify State
  - When to Use Which
- State_Persistence
  - Persisting State
  - ref.onDispose()
  - ref.keepAlive()
  - Custom State Notifier with Persistence
  - Using Hive/SharedPreferences
- Riverpod_Testing
  - ProviderContainer
  - container.read()
  - container.listen()
  - Overriding Providers
  - Testing Async Providers
  - Testing State Notifiers
  - Mocking Dependencies
- Riverpod_2_vs_3
  - Riverpod 2.x Stable
  - Riverpod 3.x Preview
  - Migration Considerations
  - New Features

### Provider
- Provider_Basics
  - What is Provider (Package)
  - InheritedWidget Wrapper
  - ChangeNotifier Approach
  - Setup (MultiProvider, Provider)
- ChangeNotifier_Provider
  - ChangeNotifier
  - notifyListeners()
  - Provider.of<T>(context)
  - Consumer
  - ConsumerWidget
  - ConsumerStatefulWidget
- Migration_to_BLoC_Riverpod
  - Why Migrate
  - Common Patterns Translation
  - Step by Step Migration
- When_To_Use
  - Legacy Projects
  - Simple Apps
  - When Not to Start New

### GetX
- GetX_Basics
  - What is GetX
  - GetxController
  - Get.put() / Get.find()
  - Obx()
  - GetView
  - GetWidget
- Get_Controller
  - Extends GetxController
  - onInit(), onClose()
  - update() / ever() / once()
  - Workers
- GetX_Routing
  - Get.to() / Get.off() / Get.offAll()
  - GetPage
  - Named Routes
  - Bindings
  - Middlewares
- Why_Avoid_GetX
  - Hidden Complexity
  - Global State
  - Testing Difficulty
  - Anti-patterns
  - Community Opinion
  - flutterando vs Community

### Comparison_Choice
- BLoC_vs_Riverpod_vs_Provider
  - Feature Comparison Table
  - Learning Curve
  - Boilerplate
  - Testing
  - Scalability
  - Community
  - Flutter Team Recommendation
  - Performance
  - Ecosystem
- Decision_Matrix
  - Small App
  - Medium App
  - Large App
  - Team Experience
  - Long-term Maintenance
- Migration_Guides
  - Provider → BLoC
  - Provider → Riverpod
  - GetX → BLoC
  - GetX → Riverpod

---

## 03_5_Architecture_Patterns

### Clean_Architecture
- Clean_Arch_Overview
  - Uncle Bob's Clean Architecture
  - Dependency Rule
  - Layers (Entities, Use Cases, Interface Adapters, Frameworks)
  - Flutter Adaptation
  - Benefits
  - Drawbacks (Complexity)
- Presentation_Layer
  - Widgets
  - BLoCs/Cubits/Riverpod Notifiers
  - State Classes
  - Event Classes
  - Converters (UI Models ↔ Domain Models)
- Domain_Layer
  - Entities
    - Pure Dart Classes
    - No Flutter Dependencies
    - Business Rules
  - Use_Cases
    - Single Responsibility
    - One Use Case = One Action
    - Input/Output Pattern
    - async/await
    - Error Handling
  - Repository_Interfaces
    - Abstract Classes
    - Define Contract
    - No Implementation
- Data_Layer
  - Models
    - JSON Serialization
    - From/To Entity Conversion
    - @JsonSerializable / freezed
  - Repository_Implementations
    - Implement Domain Interface
    - Data Source Coordination
    - Error Mapping
  - Data_Sources
    - Remote Data Source (API)
    - Local Data Source (DB/Cache)
    - Abstract Classes
  - Mappers
    - Model → Entity
    - Entity → Model
- Dependency_Injection
  - get_it_Basics
    - GetIt Instance
    - registerLazySingleton()
    - registerFactory()
    - registerSingleton()
    - Get It vs Get It Async
  - injectable_Code_Gen
    - @injectable Annotation
    - @lazySingleton
    - @singleton
    - build_runner
    - Generated Injection Config
  - DI_Patterns
    - Constructor Injection
    - Service Locator Pattern
    - When to Use Which
- Feature_First_Modularization
  - Folder Structure
  - feature/
    - data/
    - domain/
    - presentation/
  - Barrel Exports
  - Feature Dependencies
  - Shared Core Package

### MVVM
- MVVM_in_Flutter
  - Model
  - View (Widget)
  - ViewModel
  - Binding (Provider, Riverpod, etc.)
  - vs BLoC
  - vs Clean Architecture
- ViewModel_Patterns
  - ChangeNotifier ViewModel
  - StateNotifier ViewModel
  - Riverpod AsyncNotifier ViewModel
  - Commands Pattern

### Monorepo
- Melos_Setup
  - What is Melos
  - melos.yaml Configuration
  - Workspace Discovery
  - melos bootstrap
  - melos run
  - melos exec
  - melos list
  - melos version
  - melos publish
- Package_Structure
  - packages/
    - core/
    - ui_kit/
    - feature_one/
    - feature_two/
    - app/
  - pubspec.yaml at Root
  - Dependency Between Packages
  - path Dependency
- Shared_Packages
  - Core Package
    - Constants
    - Extensions
    - Utils
    - Network Client
    - Error Handling
  - UI Kit Package
    - Theme
    - Shared Widgets
    - Custom Painters
    - Animations
  - Data Package
    - Models
    - Repositories Interface
  - Domain Package
    - Entities
    - Use Cases
    - Repository Interfaces
- Versioning_Publishing
  - melos version
  - Semantic Versioning
  - Version Constraints Between Packages
  - Publishing to Private Pub
  - Publishing to GitHub Packages
- Micro_Frontend_Modules
  - Flutter Module (add-to-app)
  - Melos with Modules
  - Host App + Module Apps
  - Sharing Code

### ADRs_Documentation
- Writing_ADRs
  - What is ADR
  - Architecture Decision Record
  - Template
  - Numbering
  - Status (Proposed, Accepted, Deprecated)
- Architecture_Decisions
  - State Management Choice
  - DI Approach
  - Folder Structure
  - API Client Choice
  - Database Choice
  - Testing Strategy
- Technical_Specs
  - Feature Spec Template
  - API Contract Spec
  - Data Model Spec
  - UI/UX Spec Integration

---

## 03_6_UI_Custom_Painting

### Custom_Widgets
- Creating Custom Widgets
  - StatelessWidget Composition
  - StatefulWidget for State
  - Naming Convention
  - Widget Parameters
  - Const Constructor
  - Documentation
- Reusable Widget Design
  - Single Responsibility
  - Configuration via Parameters
  - Default Values
  - Callbacks for Actions
  - Theme Integration
  - Responsive Design

### CustomPainter_Canvas
- Canvas_Basics
  - Canvas Object
  - Coordinate System
  - Size and Offset
  - Paint Object
    - color
    - strokeWidth
    - style (fill, stroke)
    - strokeCap
    - strokeJoin
    - shader
    - maskFilter
    - blendMode
    - antiAlias
- Paint_Styles
  - Fill
  - Stroke
  - Gradient (Linear, Radial, Sweep)
  - Shader (ImageShader)
  - Color Filters
  - Blend Modes
- Drawing_Shapes
  - drawRect()
  - drawRRect()
  - drawCircle()
  - drawOval()
  - drawLine()
  - drawPoints()
  - drawArc()
  - drawPath()
  - drawDRRect()
- Paths_Beziers
  - Path Object
  - moveTo(), lineTo()
  - quadraticBezierTo()
  - cubicTo()
  - arcTo()
  - addRect(), addOval(), addArc()
  - addPolygon()
  - close()
  - Path.combine()
  - Path Operations (union, intersection, xor)
- Text_Painting
  - TextPainter
  - layout()
  - paint()
  - Text Span
  - Text Style
  - Custom Text Layout
- Touch_Interaction
  - GestureDetector
  - onPanStart, onPanUpdate, onPanEnd
  - onTap, onDoubleTap
  - CustomPainter Hit Testing
  - shouldRepaint with Interaction
  - Transform Coordinates

### RenderObject
- RenderObject_Deep_Dive
  - What is RenderObject
  - When to Create Custom
  - vs CustomPainter
  - Subclassing RenderBox
  - performLayout()
  - paint()
  - hitTest()
  - size Property
  - computeMinIntrinsicWidth/Height
  - computeMaxIntrinsicWidth/Height
  - computeDryLayout()
  - setupParentData()
  - markNeedsLayout()
  - markNeedsPaint()

### Custom_Layouts
- SingleChildRenderObjectWidget
  - createRenderObject()
  - updateRenderObject()
  - SingleChildLayoutDelegate Pattern
- MultiChildRenderObjectWidget
  - ContainerRenderObjectMixin
  - ParentData
  - Layout Children
  - Position Children

### AI_Bounding_Box_Overlay_Example
- RTSP Frame Processing
- Bounding Box Data Model
- Drawing Boxes with Canvas
- Real-time Overlay
- Performance Considerations

---

## 03_7_Animations

### Implicit_Animations
- AnimatedContainer
- AnimatedPadding
- AnimatedPositioned
- AnimatedOpacity
- AnimatedDefaultTextStyle
- AnimatedSwitcher
- AnimatedCrossFade
- AnimatedPhysicalModel
- AnimatedSize
- AnimatedFractionallySizedBox
- AnimatedAlign
- AnimatedScale
- AnimatedRotation
- Curve Selection
- Duration Selection
- When to Use Implicit

### Explicit_Animations
- AnimationController
  - vsync
  - duration
  - value
  - status (AnimationStatus)
  - forward(), reverse(), repeat()
  - reset()
  - dispose()
  - addStatusListener()
  - addListener()
- Tween_Curve
  - Tween<T>
  - ColorTween
  - SizeTween
  - OffsetTween
  - Interval Tween
  - CurveTween
  - Animatable Chain
  - Curves Class
    - easeInOut
    - easeIn
    - easeOut
    - linear
    - bounceIn
    - elasticIn
    - Custom Curves
- AnimatedBuilder
  - builder Parameter
  - animation Parameter
  - child Parameter (Optimization)
  - vs setState for Animation
- Custom_Animations
  - Custom Animatable
  - Multiple Animations
  - Staggered Animations
  - Repeating Animations
  - Physics Simulations

### Hero_Animations
- Hero Widget
  - tag Property (Must Match)
  - child Property
  - flightShuttleBuilder
  - createRectTween
  - placeholderBuilder
  - transitionOnUserGestures
- Hero Flight
  - How Hero Works
  - Overlay Stack During Flight
  - Custom Flight Shuttles
- Hero Limitations
  - Same Route Only (Usually)
  - Navigator 2.0 Considerations
  - ScrollView Hero Issues
  - Nested Navigator Issues

### Staggered_Animations
- AnimationController + Interval
- Staggered List Animation
- Staggered Grid Animation
- Packages (flutter_staggered_animations)

### Lottie_Integration
- lottie Package
- Lottie.asset()
- Lottie.network()
- AnimationController with Lottie
- LottieBuilder
- Custom Properties
- Performance Considerations
- Lottie Files (.json)

### Rive_Integration
- rive Package
- RiveAnimation.asset()
- StateMachineController
- Rive Inputs
- Animations
- Runtime Control
- vs Lottie

### Performance_Optimization
- RepaintBoundary for Animation
- const Child
- shouldRepaint in CustomPainter
- saveLayer Performance
- Hardware Acceleration
- AnimationController Disposal
- vsync Importance

---

## 03_8_Platform_Integration

### Method_Channels
- Method_Channel_Basics
  - What is Method Channel
  - Asynchronous Message Passing
  - Platform Channel Types
  - Setup (Flutter Side)
  - Setup (Native Side)
- Data_Types_Serialization
  - Standard Message Codec
  - Supported Types
    - null, bool, int, double, String
    - Uint8List, Int32List, Float64List
    - List, Map
  - Unsupported Types (Custom Objects)
  - Serialization Strategies
- Error_Handling
  - PlatformException
  - MissingPluginException
  - try-catch on Flutter Side
  - throw on Native Side
- Best_Practices
  - Method Naming Convention
  - Argument Naming
  - Documentation
  - Error Messages
  - Async Handling

### Event_Channels
- Event_Channel_Streams
  - EventChannel Class
  - receiveBroadcastStream()
  - StreamSubscription
  - Cancel Subscription
- Real_Time_Data
  - Sensor Data
  - Location Updates
  - Bluetooth Events
  - Battery Events

### BasicMessageChannel
- BasicMessageChannel
  - send() Method
  - setMessageHandler()
  - StringCodec, JSONMessageCodec
  - Request-Response Pattern

### Platform_Views
- AndroidView
  - viewType
  - onPlatformViewCreated
  - creationParams
  - creationParamsCodec
  - Hybrid Composition vs Virtual Display
  - Touch Handling
  - Performance
- UiKitView
  - Same Pattern as AndroidView
  - UIView Embedding
- Hybrid_Composition
  - Android Hybrid Composition
  - How It Works
  - Performance Implications
  - When to Use
- Virtual_Display
  - Android Virtual Display
  - How It Works
  - vs Hybrid Composition
  - When to Use

### Federated_Plugins
- Federated_Architecture
  - federated Plugin
  - Platform Interface
  - Android Implementation
  - iOS Implementation
  - Web Implementation
  - Why Federated
- Platform_Interface
  - Abstract Method Channel Calls
  - Method Channel Registration
  - Error Handling Contract
- Android_Implementation
  - FlutterPlugin Interface
  - MethodCallHandler
  - Register with Flutter Engine
  - build.gradle Setup
- iOS_Implementation
  - FlutterPlugin Protocol
  - handleMethodCall
  - Register with Flutter Engine
  - podspec Setup
- Publishing
  - Plugin Publishing
  - Version Management
  - Platform Support Matrix

### RTSP_Media_Player_Example
- ExoPlayer_Platform_Channel
  - Android ExoPlayer Setup
  - SurfaceView Integration
  - Platform View for Rendering
  - RTSP URL Configuration
- AVPlayer_Platform_Channel
  - iOS AVPlayer Setup
  - AVPlayerLayer Integration
  - Platform View for Rendering
  - RTSP URL Configuration
- Frame_Processing
  - Extracting Frames
  - Dart Isolate Processing
  - AI Detection Overlay
- Custom_Overlay_Widget
  - Stack with Video + Overlay
  - CustomPainter for Bounding Boxes
  - Real-time Update

---

## 03_9_Networking

### Dio_Deep_Dive
- Interceptors
  - Interceptor Interface
  - onRequest()
  - onResponse()
  - onError()
  - Custom Interceptors
  - Interceptor Order
  - LogInterceptor
- Transformers
  - DefaultTransformer
  - Custom Transformer
  - JsonTransformer
  - Background Transformer
- Cancel_Tokens
  - CancelToken
  - cancel()
  - isCancelled
  - Timeout Cancellation
  - Multiple Requests with One Token
- Retry_Logic
  - retryOnException
  - RetryInterceptor Package
  - Exponential Backoff
  - Max Retries
- Custom_HttpClientAdapter
  - Creating Custom Adapter
  - Certificate Pinning via Adapter
  - Proxy Configuration
  - Custom Trust Manager

### Retrofit_Dart
- Setup
  - Annotations
  - @RestApi()
  - @GET, @POST, @PUT, @DELETE
  - @Body, @Query, @Path, @Header
  - @Headers
- Generated Client
  - build_runner
  - Generated Methods
  - Return Types (Future<T>)
  - Error Handling

### GraphQL_flutter
- GraphQLClient Setup
  - HttpLink
  - WebSocketLink
  - Link Combinations
- Queries
  - Query Widget
  - Query Options
  - Partial Data
- Mutations
  - Mutation Widget
  - Optimistic Response
  - Update Cache
- Subscriptions
  - Subscription Widget
  - WebSocket Link
- Cache
  - Normalized Cache
  - Cache Policies
  - Cache Invalidation

### WebSockets
- web_socket_channel
  - WebSocketChannel.connect()
  - sink.add()
  - stream.listen()
  - close()
- Socket_IO
  - socket_io_client
  - emit(), on()
  - Rooms
  - Namespaces
- Reconnection_Strategies
  - Auto Reconnect
  - Exponential Backoff
  - Max Retries
  - Connection State Tracking

### gRPC_dart
- grpc Package
  - Client Channel
  - Stub Creation
  - Unary Calls
  - Server Streaming
  - Client Streaming
  - Bidirectional Streaming
- Protobuf Definitions
  - .proto File
  - Code Generation
  - Message Types

### OAuth_2.0_JWT_Integration
- OAuth 2.0 Flow
  - Authorization Code
  - PKCE Extension
  - Token Refresh
- JWT
  - Decoding JWT
  - Expiry Check
  - Token Storage
- Dio Interceptor for Auth
  - Add Bearer Token
  - Auto Refresh
  - 401 Retry
  - ETag Caching

### Certificate_Pinning
- What is Certificate Pinning
- Implementation via Dio
- Custom HttpClientAdapter
- SHA-256 Pin
- Backup Pins
- Error Handling

---

## 03_10_Local_Storage

### SharedPreferences
- Setup
- getBool, getInt, getString, etc.
- setBool, setInt, setString, etc.
- remove(), clear()
- Async Nature
- When to Use

### Hive
- Hive_Basics
  - Open Box
  - Put, Get, Delete
  - Keys, Values
  - Close Box
- Hive_Typed_Boxes
  - HiveType Annotation
  - Type Adapters
  - @HiveField
  - HiveObject
  - Box<E>
- Hive_Encryption_AES256
  - hive_flutter Encrypted Box
  - Encryption Key
  - Security Considerations
- Hive_Lazy_Boxes
  - Lazy Loading
  - Memory Efficiency
- Hive_CE
  - Community Edition
  - vs Official Hive
  - Migration

### Drift_Moor
- Drift_Setup
  - Tables Definition
  - Database Class
  - Part Files
  - build_runner
- Tables_DAOs
  - @DataClassName
  - Column Definitions
  - Primary Key
  - Foreign Key
  - Index
  - Unique
  - DAO Class
  - @Query Annotation
  - Custom Methods
- Migrations
  - MigrationStrategy
  - fromVersion, toVersion
  - migrator.createTable()
  - migrator.addColumn()
- Type_Converters
  - TypeConverter Class
  - fromDb(), toDb()
  - Enum Converters
  - JSON Converters
- Streams_Queries
  - watch()
  - Reactive Queries
  - Stream<List<Entry>>

### Isar
- Isar_Basics
  - Isar.open()
  - IsarCollection
  - put(), get(), getAll()
  - delete()
- Isar_Queries
  - where()
  - filter()
  - sortBy()
  - limit(), offset()
  - findFirst()
- Isar_Indexes
  - @Index()
  - Index Types
  - Composite Index
  - Full-text Index

### SQLite_sqflite
- Setup
- openDatabase()
- execute(), rawQuery()
- transaction()
- Batch Operations
- Version Handling

### Flutter_Secure_Storage
- Android_Keystore
  - How It Works
  - Encryption
  - Biometric Binding
- iOS_Keychain
  - How It Works
  - Keychain Services
  - Access Control
- Biometric_Auth_Integration
  - local_auth Package
  - BiometricPrompt
  - Face ID / Touch ID
  - Secure Storage + Biometric

---

## 03_11_Background_Services

### Dart_Isolates_Background
- compute() Function
  - Syntax
  - Return Value
  - Limitations
- Isolate.spawn() for Background
  - Long-running Isolate
  - Communication Pattern
- Frame Processing in Isolate
  - Image Decoding
  - JSON Parsing
  - Crypto Operations

### Flutter_Background_Service
- Setup_Configuration
  - AndroidManifest Permissions
  - iOS Background Modes
  - Initialization
- Android_Foreground_Service
  - Notification Required
  - Service Configuration
  - Start/Stop
- iOS_Background_Modes
  - Info.plist Configuration
  - Background Fetch
  - Background Processing
  - Limitations
- Wake_Lock
  - Preventing Sleep
  - wakelock_plus Package

### WorkManager
- WorkManager_Basics
  - What is WorkManager
  - workmanager Package
  - initialize()
  - registerOneOffTask()
  - registerPeriodicTask()
- Periodic_Tasks
  - Minimum Interval (15 min)
  - Constraints
  - Task Uniqueness
- Constraints
  - Network Type
  - Charging
  - Battery Not Low
  - Storage Not Low
- Offline_Sync_Pattern
  - Queue Offline Changes
  - WorkManager Triggers Sync
  - Conflict Resolution
  - Exponential Backoff
  - Success/Failure Handling

### Background_Audio_Video
- just_audio + audio_service
  - Audio Handler
  - Background Audio
  - Lock Screen Controls
  - Media Session
- video_player Background
  - Limitations
  - Picture in Picture

---

## 03_12_Firebase

### Firebase_Setup_FlutterFire
- flutterfire_cli
- firebase init
- firebase_options.dart
- Firebase.initializeApp()
- Platform Configuration

### Firebase_Auth
- Email_Password
  - createUserWithEmailAndPassword()
  - signInWithEmailAndPassword()
  - Password Reset
- Google_Sign_In
  - google_sign_in Package
  - AuthCredential
  - signInWithCredential()
- Phone_Auth
  - verifyPhoneNumber()
  - smsCode
  - ConfirmationResult
- Custom_Token
  - signInWithCustomToken()
  - Server-side Token Generation

### Cloud_Firestore
- CRUD_Operations
  - add(), set(), update(), delete()
  - get(), getDocuments()
  - DocumentReference
- Queries
  - where()
  - orderBy()
  - limit()
  - startAfter, startAt
  - endBefore, endAt
  - Collection Group Queries
- Snapshots_Streams
  - snapshots()
  - snapshotChanges()
  - docChanges()
  - Real-time Updates
- Offline_Persistence
  - enablePersistence()
  - Cache Behavior
  - Offline Queries
- Transactions_Batch
  - runTransaction()
  - batch.write()

### Realtime_Database
- JSON Tree Structure
- set(), update(), push()
- onValue, onChildAdded
- Transactions
- Offline Support

### FCM_Push_Notifications
- FCM_Setup
  - Firebase Messaging Plugin
  - Permissions (iOS)
  - APNs Configuration
- High_Priority_Messages
  - priority: high
  - Android Notification Channel
  - Wake Device
- Background_Handler
  - @pragma('vm:entry-point')
  - FirebaseMessaging.onBackgroundMessage()
  - Background Isolate
- Local_Notifications
  - flutter_local_notifications
  - Show Notification from FCM Data
  - Custom Notification Handling
  - Action Buttons
  - Notification Sound

### Crashlytics
- Setup
- Automatic Crash Reporting
- Custom Logs
- User Identifier
- Custom Keys

### Analytics
- Log Event
- Set User Property
- Screen Tracking
- Custom Events

### Remote_Config
- Fetch and Activate
- Default Values
- Get String/Bool/Int/Double
- Config Updates
- A/B Testing Integration

### A_B_Testing
- Firebase A/B Testing Setup
- Remote Config Integration
- Variant Assignment
- Analytics Integration

### App_Distribution
- Upload APK/AAB/IPA
- Tester Management
- Release Notes
- Firebase CLI Upload

### Performance_Monitoring
- Automatic Traces
- Custom Traces
- Custom Metrics
- HTTP Metrics

### Dynamic_Links
- Create Dynamic Link
- Short vs Long Links
- Handle Incoming Links
- Deep Link Parameters

---

## 03_13_Testing

### Unit_Testing
- flutter_test_Basics
  - test() Function
  - expect() Matcher
  - group() Function
  - setUp() / tearDown()
  - Common Matchers
- Test_Widgets
  - Widget Testing Basics
  - Pump Widget
  - Finders
    - find.text()
    - find.byType()
    - find.byKey()
    - find.byWidget()
    - find.byIcon()
  - Matchers
    - expectsOne
    - findsNothing
    - findsWidgets
  - Actions
    - await tester.tap()
    - await tester.enterText()
    - await tester.drag()
    - await tester.scroll()
    - await tester.pump()
    - await tester.pumpAndSettle()
- Mockito_Mocktail
  - Mock Class Generation
  - when(), thenReturn()
  - verify()
  - any(), anyNamed()
  - throwOnMissingStub
  - Reset Mocks
- Fake_Stub_Mock
  - Differences
  - When to Use Fake
  - When to Use Mock
  - When to Use Stub

### Widget_Testing
- Widget_Test_Patterns
  - Full Widget Test
  - Test with Provider
  - Test with BLoC
  - Test with Riverpod
  - Test Navigation
- Testing_BLoC_Cubit
  - bloc_test Package
  - Testing State Changes
  - Testing Events
  - Mocking Repositories
- Testing_Riverpod
  - ProviderContainer
  - Override Providers
  - Test with pumpProvider
- Testing_Navigation
  - Mock Navigator
  - GoRouter Testing
  - Deep Link Testing

### Integration_Testing
- integration_test_setup
  - IntegrationTestWidget
  - testWidgets
  - Connection to Device
- flutter_driver
  - Legacy Driver
  - vs integration_test

### Golden_Tests
- Golden_Test_Basics
  - compareWithGolden()
  - Golden File Generation
  - Golden File Storage
- Alchemist_Package
  - Golden Test Toolkit
  - Widget Wrappers
  - Multiple Scenarios
  - Auto-generated Goldens
- Paparazzi_Bridge
  - Android Screenshot Testing
  - Pixel-perfect Comparison
- CI_Golden_Diff
  - Golden File in CI
  - Failing on Diff
  - Updating Goldens

### E2E_Testing
- Patrol_Setup
  - patrol Package
  - PatrolApp
  - PatrolTester
- Patrol_Actions
  - patrol.enterText()
  - patrol.tap()
  - patrol.scroll()
  - Native Interactions
- CI_Integration
  - Patrol in GitHub Actions
  - Cloud Testing

### BLoC_Test
- bloc_test_basics
  - blocTest() Function
  - setUp Block
  - act Block
  - expect Block
  - errors Block
  - wait Duration
- Testing_Streams_Turbine
  - turbine Package
  - expect()
  - expectInOrder()
  - expectError()

### TDD_BDD
- TDD_Workflow
  - Red → Green → Refactor
  - Write Test First
  - Minimal Implementation
  - Refactor
- BDD_Gherkin_Flutter
  - given, when, then
  - Feature Files
  - Step Definitions
  - bdd_widget_test Package
- Test_Coverage
  - --coverage Flag
  - lcov
  - coverage Badge
  - Coverage Gates

---

## 03_14_Performance

### Flutter_DevTools
- CPU_Profiler
  - Recording Profile
  - Flame Chart
  - Call Tree
  - Bottom Up
  - Finding Hot Spots
- Memory_Profiler
  - Memory Timeline
  - Heap Snapshot
  - Diff Snapshots
  - Memory Leaks
  - Allocation Tracking
- Timeline
  - Frame Analysis
  - GPU vs UI vs Raster
  - Jank Detection
  - Long Frame Analysis
- Network_Profiler
  - Request List
  - Timing
  - Response Size
- Performance_Overlay
  - WidgetsApp.showPerformanceOverlay
  - GPU Thread
  - UI Thread
  - FPS Graph

### Perfetto_Trace_Analysis
- Exporting Trace
- Perfetto UI
- Trace Events
- Frame Analysis
- Comparing Traces

### RepaintBoundary
- What It Does
- When to Add
- Overuse Issues
- Measuring Impact
- Debug Repaint

### Const_Constructors
- What Const Does
- Widget Reuse
- const in Lists
- When Not Possible
- Performance Impact

### ListView_Builder_Optimization
- vs ListView(children: [])
- itemExtent
- prototypeItem
- addAutomaticKeepAlives
- addRepaintBoundary
- cacheExtent
- Physics

### Image_Caching_Coil
- CachedNetworkImage
- Memory Cache
- Disk Cache
- FadeInImage
- vs Network Image

### Impeller_Analysis
- What is Impeller
- Skia vs Impeller
- Enabling Impeller
- Performance Comparison
- Known Issues
- Impeller on iOS vs Android

### App_Size_Optimization
- flutter_build_analyze_size
- Tree Shaking
- Deferred_Components
  - Loading Deferred Libraries
  - DeferredComponent
- Obfuscation
  - --obfuscate
  - --split-debug-info
  - Symbol Resolution

### 60fps_Optimization_Guide
- Frame Budget (16.67ms)
- Reduce Rebuilds
- Reduce Relayouts
- Reduce Repaints
- const Widgets
- ListView Builder
- Image Caching
- Isolate for Heavy Work
- Avoid saveLayer
- Avoid Opacity Animation
- Shader Warm-up

---

## 03_15_Security

### Flutter_Secure_Storage
- Setup
- Read/Write/Delete
- Platform Differences
- Key Management
- Migration

### Local_Auth_Biometrics
- BiometricPrompt_Android
  - BiometricManager
  - Can Authenticate
  - Prompt Info
  - CryptoObject
- Face_ID_Touch_ID_iOS
  - LAContext
  - evaluatePolicy
  - Device Owner Auth
- Implementation_Patterns
  - Auth on App Start
  - Auth for Sensitive Actions
  - Fallback to PIN
  - Auth State Management

### Obfuscation
- dart2native_obfuscate
  - --obfuscate Flag
  - What Gets Obfuscated
  - What Doesn't
- split_debug_info
  - --split-debug-info
  - Symbol File
  - Crash Symbolication
- R8_ProGuard
  - Android ProGuard Rules
  - Shrinking
  - Optimization

### Certificate_Pinning
- What is Certificate Pinning
- Implementation via Dio
- Custom HttpClientAdapter
- SHA-256 Pin
- Backup Pins
- Error Handling

### Play_Integrity_SafetyNet
- Play Integrity API
  - IntegrityTokenRequest
  - Cloud Project Number
  - nonce
  - verify()
- SafetyNet (Deprecated)
- Platform Channel Integration

### iOS_App_Attest
- App Attest Service
- DeviceCheck
- attestationKeys
- Key Storage

### Network_Security_Config
- Android network_security_config.xml
- Cleartext Traffic
- Certificate Pinning (Android Native)
- iOS ATS (App Transport Security)

### OWASP_Mobile_Top_10
- M1: Improper Platform Usage
- M2: Insecure Data Storage
- M3: Insecure Communication
- M4: Insecure Authentication
- M5: Insufficient Cryptography
- M6: Insecure Authorization
- M7: Client Code Quality
- M8: Code Tampering
- M9: Reverse Engineering
- M10: Extraneous Functionality

### Scoped_Storage_Compliance
- Android 11+ Scoped Storage
- MANAGE_EXTERNAL_STORAGE
- Media Store
- SAF (Storage Access Framework)
- File Provider

### Post_Quantum_Crypto_Integration
- What is Post-Quantum Cryptography
- Fortanix HSM SDK
- Platform Channel Integration
- Kyber/Dilithium Algorithms
- Hybrid Approach
- Migration Path

---

## 03_16_CI_CD_Release

### Codemagic
- Codemagic_Setup
  - Connect Repository
  - Build Settings
  - Dart/Flutter Version
- YAML_Configuration
  - codemagic.yaml
  - Scripts
  - Workflows
  - Environment Variables
  - Triggers
- Code_Signing
  - iOS Certificate Upload
  - Provisioning Profile
  - Android Keystore Upload
  - Keystore Reference
- Test_Scripts
  - flutter test
  - Coverage Gate
  - Golden Test Check
- Deployment
  - TestFlight
  - Google Play
  - Firebase App Distribution
  - Slack Notification

### GitHub_Actions
- Flutter_Workflow
  - .github/workflows/flutter.yml
  - triggers
  - checkout
  - setup-java
  - flutter-action
  - flutter pub get
  - flutter test
  - flutter build
- Matrix_Builds
  - Strategy Matrix
  - Multiple Flutter Versions
  - Multiple Platforms
- Cache_Optimization
  - actions/cache
  - pub cache
  - gradle cache
- Secrets_Management
  - Repository Secrets
  - Keystore Base64
  - Environment Files
  - Code Signing

### Fastlane
- Fastlane_Setup
  - Gemfile
  - fastlane init
  - Appfile
  - Fastfile
- Match_Code_Signing
  - match App
  - match InHouse
  - match adhoc
  - Certificate + Profile Sync
  - Passphrase
- Gym_Build
  - gym Command
  - Build Settings
  - Export Method
  - Export Options
- Deliver_Upload
  - deliver Command
  - Metadata
  - Screenshots
  - Release Notes
  - Submit for Review
- Supply_Play_Store
  - supply Command
  - Upload AAB
  - Track (internal, alpha, beta, production)
  - Release Notes
  - Whos New
- Lane_Automation
  - Custom Lanes
  - Lane Dependencies
  - before_all, after_all
  - Error Handling
  - Parallel Lanes

### Store_Management
- App_Store_Connect_TestFlight
  - App Record
  - Build Upload
  - TestFlight Groups
  - External Testing
  - Test Info
  - Review Process
- Google_Play_Console
  - AAB_Tracks
    - Internal Testing
    - Closed Testing (Alpha)
    - Open Testing (Beta)
    - Production
  - Internal_Alpha_Beta
    - Tester Lists
    - Release Notes
  - Staged_Rollout
    - Percentage Rollout
    - Halt Rollout
    - Expand Rollout
  - Release_Notes
  - In-app Billing Setup
- Firebase_App_Distribution
  - Upload via CLI
  - Upload via CI
  - Tester Groups
  - Release Notes
  - QR Code Distribution

### Shorebird_OTA
- Shorebird_Setup
  - shorebird init
  - Shorebird Account
- Code_Push_Workflow
  - shorebird patch
  - Release Number
  - Patch Number
  - Delta Generation
- Patch_Lifecycle
  - Patch Distribution
  - Patch Removal
  - Rollback
  - Base Release Update

### Release_Pipeline_Design
- Lint_Test_Build_Sign_Deploy
  - Stage 1: Lint & Format
  - Stage 2: Unit & Widget Tests
  - Stage 3: Integration & Golden Tests
  - Stage 4: Build
  - Stage 5: Code Signing
  - Stage 6: Deploy
- Coverage_Gates
  - Minimum Coverage %
  - Fail Build on Low Coverage
  - Coverage Report Upload
- Golden_Test_Diff
  - Fail on Golden Diff
  - Upload Diff Images
  - Update Goldens Command
- Automated_Changelog
  - Conventional Commits
  - semantic-release
  - Changelog Generation

---

## 03_17_Cross_Platform_Desktop

### Flutter_Web
- CanvasKit_vs_HTML
  - CanvasKit (Default)
    - WebAssembly
    - Consistent Rendering
    - Larger Download
  - HTML Renderer
    - DOM Elements
    - Smaller Download
    - Inconsistencies
  - When to Use Which
- Web_Optimizations
  - Tree Shaking
  - Deferred Loading
  - Image Optimization
  - Font Subsetting
  - --web-renderer flag
- PWA_Configuration
  - manifest.json
  - Service Worker
  - Icons
  - Theme Color
- SEO_Considerations
  - Single Page App Issues
  - URL Routing
  - Meta Tags
  - Static Rendering

### Flutter_Desktop_macOS
- macOS Setup
- Runner Configuration
- Xcode Project Settings
- Entitlements
- Sandboxing
- Notarization
- Code Signing
- DMG Distribution

### Flutter_Desktop_Windows
- Windows Setup
- Runner Configuration
- Visual Studio Project
- Code Signing
- MSIX Distribution
- Windows Store

### Flutter_Desktop_Linux
- Linux Setup
- Runner Configuration
- CMakeLists.txt
- .desktop File
- Snap/Flatpak Distribution
- Code Signing

### Compose_Multiplatform_Awareness
- What is Compose Multiplatform
- Flutter vs Compose
- Shared Logic Possibilities
- When to Consider

---

## 03_18_Native_Ecosystem

### Android_Native
- Kotlin_Basics
  - Variables, Functions
  - Classes, Inheritance
  - Null Safety
  - Coroutines (Basics)
  - Extension Functions
  - Lambdas
- Android_Architecture_Components
  - ViewModel
  - LiveData
  - Room Database
  - Repository Pattern
- Gradle_Build_System
  - build.gradle
  - Dependencies
  - Build Types
  - Product Flavors
- ProGuard_R8
  - What is R8
  - Shrinking
  - Optimization
  - Obfuscation
  - ProGuard Rules
  - Keeping Classes
- CameraX
  - Preview Use Case
  - Image Analysis Use Case
  - Camera Selector
  - Lifecycle Awareness
- ExoPlayer
  - MediaSource
  - MediaItem
  - Player Configuration
  - RTSP Support
  - SurfaceView
- WorkManager
  - (Covered in Background Services)
- Bluetooth_BLE_GATT
  - BluetoothAdapter
  - BluetoothLeScanner
  - BluetoothGatt
  - BluetoothGattCallback
  - Characteristics
  - Services
- USB_Host_API
  - UsbManager
  - UsbDevice
  - UsbDeviceConnection
  - Bulk Transfer
- JNI_Wrappers
  - External Function Interface
  - C/C++ Integration
  - CMakeLists.txt
  - NDK

### iOS_Native
- Swift_Basics
  - Variables, Functions
  - Classes, Structs, Enums
  - Protocols
  - Optionals
  - Closures
  - Async/Await
- Xcode_Project_Management
  - Project Structure
  - Build Settings
  - Schemes
  - Targets
- AVPlayer
  - AVPlayerItem
  - AVPlayerLayer
  - RTSP Support (Limited)
  - Player View Controller
- PDFRenderer
  - PDFDocument
  - PDFPage
  - PDFView
  - Rendering to Image
- Instruments_Profiling
  - Time Profiler
  - Allocations
  - Leaks
  - Network
- App_Store_Connect_API
  - JWT Authentication
  - Upload Builds
  - Manage Metadata

### Common_Native
- Deep_Linking_App_Universal_Links
  - (Covered in Navigation)
- Push_Notifications_Native
  - FCM Integration
  - APNs Configuration
  - Notification Channels (Android)
  - Notification Categories (iOS)
- In_App_Purchases
  - in_app_purchase Plugin
  - Store Configuration
  - Product Fetch
  - Purchase Flow
  - Receipt Validation
  - Subscription Management
- App_Review_API
  - in_app_review Plugin
  - Request Review
  - Rate Limit

### Hardware_Integration
- GPS_FusedLocation
  - geolocator Package
  - Position
  - Location Settings
  - Background Location
  - Permission Handling
- Camera_Plugin
  - camera Package
  - CameraController
  - Image Capture
  - Video Recording
  - Flash, Zoom
- Bluetooth_flutter_blue_plus
  - flutter_blue_plus Package
  - Scan
  - Connect
  - Discover Services
  - Read/Write Characteristics
  - Notify
- Sensors
  - sensors_plus Package
  - Accelerometer
  - Gyroscope
  - Magnetometer
  - Light Sensor
```