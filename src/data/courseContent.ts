import type { Section } from '../types/course';

export const sections: Section[] = [
  {
    "id": "section-1",
    "number": 1,
    "title": "Native Development: iOS / Swift",
    "icon": "Smartphone",
    "description": "Build the iOS depth needed for advanced React Native work. Focus on Swift, UIKit, app lifecycle, tooling, and shipping concerns so iOS stops feeling like a black box.",
    "category": "native-development",
    "subsections": [
      {
        "id": "s1-core-language",
        "title": "Core Language: Swift",
        "description": "Learn Swift syntax, types, optionals, closures, protocols, error handling, and concurrency. Focus on the subset most relevant to RN native module authoring, host component work, and production debugging.",
        "resources": [
          {
            "id": "s1-r1",
            "title": "Swift Documentation",
            "url": "https://www.swift.org/documentation/",
            "type": "docs"
          },
          {
            "id": "s1-r2",
            "title": "The Swift Programming Language",
            "url": "https://docs.swift.org/swift-book/documentation/the-swift-programming-language/",
            "type": "docs"
          },
          {
            "id": "s1-r3",
            "title": "Swift Concurrency",
            "url": "https://developer.apple.com/documentation/swift/concurrency",
            "type": "docs"
          }
        ],
        "studyQuestions": [
          {
            "id": "s1-q1",
            "question": "How do Swift optionals relate to nullable types in Kotlin and TypeScript?",
            "hint": "Think about optional chaining (?.) and nil coalescing (??)."
          },
          {
            "id": "s1-q2",
            "question": "What is a Swift protocol and how does it compare to a TypeScript interface?"
          },
          {
            "id": "s1-q3",
            "question": "How does async/await in Swift compare to JavaScript Promises and async/await?"
          }
        ],
        "outcomes": [
          "Read and write Swift functions, structs, classes, enums, and protocols",
          "Understand Swift memory management (ARC) at a conceptual level",
          "Use async/await for concurrent work in Swift"
        ]
      },
      {
        "id": "s1-ios-ui",
        "title": "iOS UI and App Model",
        "description": "Understand UIKit, scenes, the run loop, app lifecycle, foreground/background transitions, and how iOS manages UI work. SwiftUI is useful to recognize and embed when needed, but UIKit remains the core surface area for most RN native work.",
        "resources": [
          {
            "id": "s1-r4",
            "title": "UIKit Documentation",
            "url": "https://developer.apple.com/documentation/uikit",
            "type": "docs"
          },
          {
            "id": "s1-r5",
            "title": "SwiftUI Overview",
            "url": "https://developer.apple.com/swiftui/",
            "type": "docs"
          },
          {
            "id": "s1-r6",
            "title": "SwiftUI Documentation",
            "url": "https://developer.apple.com/documentation/swiftui",
            "type": "docs"
          },
          {
            "id": "s1-r7",
            "title": "UIKit App Development Overview",
            "url": "https://developer.apple.com/documentation/uikit/about-app-development-with-uikit",
            "type": "docs"
          }
        ],
        "studyQuestions": [
          {
            "id": "s1-q4",
            "question": "What is the iOS app lifecycle and how do scenes affect React Native behavior?"
          },
          {
            "id": "s1-q5",
            "question": "How does the UIKit view/controller hierarchy relate to what React Native renders?"
          },
          {
            "id": "s1-q5b",
            "question": "When is SwiftUI useful for RN work, and when is it just nice-to-know?"
          }
        ],
        "outcomes": [
          "Understand the iOS app lifecycle and scene management",
          "Navigate the UIKit view/controller hierarchy",
          "Know when UIKit is core and SwiftUI is optional-but-useful for RN work"
        ]
      },
      {
        "id": "s1-rn-mastery",
        "title": "What to Master for React Native Work",
        "description": "Focus on the iOS topics that show up constantly in RN work: app lifecycle, threading and main-thread rules, Foundation APIs (storage, files, notifications, permissions, URLSession, sensors), Xcode build settings, symbols, and Instruments.",
        "resources": [
          {
            "id": "s1-r8",
            "title": "Instruments Tutorials",
            "url": "https://docs.developer.apple.com/tutorials/instruments",
            "type": "docs"
          },
          {
            "id": "s1-r9",
            "title": "Performance and Metrics",
            "url": "https://developer.apple.com/documentation/xcode/performance-and-metrics",
            "type": "docs"
          }
        ],
        "studyQuestions": [
          {
            "id": "s1-q6",
            "question": "What are the main-thread rules in iOS and how do they affect RN native modules and views?"
          },
          {
            "id": "s1-q7",
            "question": "Which Foundation APIs will you most commonly expose to RN?"
          },
          {
            "id": "s1-q8",
            "question": "How do you read Xcode build settings, schemes, symbols, logs, and native crash reports?"
          }
        ],
        "outcomes": [
          "Trace an RN iOS issue from JS to generated glue to Swift or ObjC++ to an Apple framework",
          "Expose a small iOS API to JavaScript without guesswork",
          "Debug threading and lifecycle issues with native tools"
        ]
      },
      {
        "id": "s1-core-vs-optional",
        "title": "Core vs Optional iOS Surface Area",
        "description": "Core for RN native work:\n- Swift language fundamentals\n- UIKit and app lifecycle\n- Xcode, logs, symbols, signing, entitlements\n- Foundation APIs, permissions, background behavior\n\nOptional until a project needs it:\n- Building full SwiftUI-first app architectures\n- Deep Combine patterns\n- Advanced Metal or graphics work\n\nTreat SwiftUI as useful context for modern iOS teams, not as a prerequisite for basic RN native module work.",
        "resources": [],
        "studyQuestions": [
          {
            "id": "s1-q9",
            "question": "Which iOS topics are essential for your current RN work, and which are adjacent but not urgent?"
          }
        ],
        "outcomes": [
          "Prioritize UIKit and platform debugging before optional iOS topics",
          "Avoid confusing good-to-know iOS knowledge with must-master RN knowledge"
        ]
      },
      {
        "id": "s1-shipping",
        "title": "Shipping and Compliance on iOS",
        "description": "Advanced RN work includes shipping, not just coding. Learn privacy manifests, required-reason APIs, entitlements, background modes, dSYMs, crash reports, and symbolication so native iOS failures are actionable in production.",
        "resources": [
          {
            "id": "s1-r10",
            "title": "Privacy Manifest Files",
            "url": "https://developer.apple.com/documentation/bundleresources/privacy-manifest-files",
            "type": "docs"
          },
          {
            "id": "s1-r11",
            "title": "Describing Use of Required Reason API",
            "url": "https://developer.apple.com/documentation/bundleresources/describing-use-of-required-reason-api",
            "type": "docs"
          },
          {
            "id": "s1-r12",
            "title": "Acquiring Crash Reports and Diagnostic Logs",
            "url": "https://developer.apple.com/documentation/xcode/acquiring-crash-reports-and-diagnostic-logs",
            "type": "docs"
          },
          {
            "id": "s1-r13",
            "title": "Adding Identifiable Symbol Names to a Crash Report",
            "url": "https://developer.apple.com/documentation/xcode/adding-identifiable-symbol-names-to-a-crash-report",
            "type": "docs"
          }
        ],
        "studyQuestions": [
          {
            "id": "s1-q10",
            "question": "Which Apple APIs used by your app or SDK require declared reasons in a privacy manifest?"
          },
          {
            "id": "s1-q11",
            "question": "What do you need to keep so an iOS production crash can be symbolicated later?"
          }
        ],
        "outcomes": [
          "Ship iOS native code with the right privacy and diagnostics metadata",
          "Understand how to turn a raw production crash into a readable stack trace"
        ]
      }
    ]
  },
  {
    "id": "section-2",
    "number": 2,
    "title": "Native Development: Android / Kotlin",
    "icon": "TabletSmartphone",
    "description": "Build the Android depth needed for advanced React Native work. Focus on Kotlin, Android lifecycle, Gradle, release packaging, profiling, and failure modes like ANRs.",
    "category": "native-development",
    "subsections": [
      {
        "id": "s2-core-language",
        "title": "Core Language: Kotlin and Android Platform",
        "description": "Learn Kotlin fundamentals, Android application structure, architecture patterns, and coroutines and Flow for async work. Focus on the parts most relevant to native modules, Fabric host components, and debugging production apps.",
        "resources": [
          {
            "id": "s2-r1",
            "title": "Kotlin for Android",
            "url": "https://developer.android.com/kotlin/",
            "type": "docs"
          },
          {
            "id": "s2-r2",
            "title": "Kotlin Android Overview",
            "url": "https://kotlinlang.org/docs/android-overview.html",
            "type": "docs"
          },
          {
            "id": "s2-r3",
            "title": "Android Application Fundamentals",
            "url": "https://developer.android.com/guide/components/fundamentals",
            "type": "docs"
          },
          {
            "id": "s2-r4",
            "title": "Android App Architecture Guide",
            "url": "https://developer.android.com/topic/architecture",
            "type": "docs"
          },
          {
            "id": "s2-r5",
            "title": "Kotlin Coroutines on Android",
            "url": "https://developer.android.com/kotlin/coroutines",
            "type": "docs"
          },
          {
            "id": "s2-r6",
            "title": "Kotlin Flow on Android",
            "url": "https://developer.android.com/kotlin/flow",
            "type": "docs"
          },
          {
            "id": "s2-r7",
            "title": "Jetpack Compose Documentation",
            "url": "https://developer.android.com/develop/ui/compose/documentation",
            "type": "docs"
          }
        ],
        "studyQuestions": [
          {
            "id": "s2-q1",
            "question": "How do Kotlin coroutines compare to Swift async/await and JavaScript Promises?"
          },
          {
            "id": "s2-q2",
            "question": "What is structured concurrency and why does it matter for native modules?"
          },
          {
            "id": "s2-q3",
            "question": "How does the Android Activity and Fragment lifecycle affect RN module behavior?"
          }
        ],
        "outcomes": [
          "Write Kotlin classes, data classes, coroutines, and Flow-based APIs",
          "Understand Android app components and lifecycle boundaries",
          "Use coroutines and Flow for async operations safely"
        ]
      },
      {
        "id": "s2-rn-mastery",
        "title": "What to Master for React Native Work",
        "description": "Focus on the Android topics that keep showing up in RN work: Activity and Fragment lifecycle, configuration changes, threading with coroutines, Gradle, manifests, permissions, R8 or ProGuard basics, AAB packaging, Logcat, profiler traces, and ANRs.",
        "resources": [
          {
            "id": "s2-r8",
            "title": "Profile Your App Performance",
            "url": "https://developer.android.com/studio/profile/",
            "type": "docs"
          },
          {
            "id": "s2-r9",
            "title": "ANRs",
            "url": "https://developer.android.com/topic/performance/vitals/anr",
            "type": "docs"
          },
          {
            "id": "s2-r10",
            "title": "Diagnose and Fix ANRs",
            "url": "https://developer.android.com/topic/performance/anrs/diagnose-and-fix-anrs",
            "type": "docs"
          }
        ],
        "studyQuestions": [
          {
            "id": "s2-q4",
            "question": "What happens during an Android configuration change and how does it affect RN?"
          },
          {
            "id": "s2-q5",
            "question": "How do you navigate Gradle build files, manifests, and permissions in an RN project?"
          },
          {
            "id": "s2-q6",
            "question": "How do you use Logcat, profiler traces, and ANR reports to debug real failures?"
          }
        ],
        "outcomes": [
          "Debug a native Android issue from JS to generated spec to Kotlin or Java to the Android framework",
          "Expose a device or OS API to RN without trial-and-error fixes",
          "Reason about lifecycle, startup, and concurrency issues systematically"
        ]
      },
      {
        "id": "s2-core-vs-optional",
        "title": "Core vs Optional Android Surface Area",
        "description": "Core for RN native work:\n- Kotlin fundamentals\n- Activity and Fragment lifecycle\n- Gradle, manifests, permissions, signing\n- Logcat, profiler traces, ANRs, release builds\n\nOptional until a project needs it:\n- Building full Compose-first app architectures\n- Deep platform-specific UI frameworks unrelated to your RN integration\n- Advanced NDK work beyond shared logic or shipping constraints\n\nTreat Compose as increasingly relevant context, especially for embedded views and platform teams, but not as a blocker for core RN native module work.",
        "resources": [],
        "studyQuestions": [
          {
            "id": "s2-q7",
            "question": "Which Android topics are essential for the RN issues you actually see in production?"
          }
        ],
        "outcomes": [
          "Prioritize Android fundamentals and release tooling before optional platform topics",
          "Separate nice-to-know Compose knowledge from must-master RN platform knowledge"
        ]
      },
      {
        "id": "s2-shipping",
        "title": "Shipping and Platform Constraints on Android",
        "description": "Learn the Android release concerns senior RN teams hit in production: Android App Bundles, native symbols for crash debugging, app size, ABI and native library packaging, R8 shrinking, and 16 KB page-size compatibility for apps that ship native code.",
        "resources": [
          {
            "id": "s2-r11",
            "title": "About Android App Bundles",
            "url": "https://developer.android.com/guide/app-bundle/",
            "type": "docs"
          },
          {
            "id": "s2-r12",
            "title": "Include Native Symbols in Your Release Build",
            "url": "https://developer.android.com/build/include-native-symbols",
            "type": "docs"
          },
          {
            "id": "s2-r13",
            "title": "Support 16 KB Page Sizes",
            "url": "https://developer.android.com/guide/practices/page-sizes",
            "type": "docs"
          },
          {
            "id": "s2-r14",
            "title": "Reduce Your App Size",
            "url": "https://developer.android.com/topic/performance/reduce-apk-size",
            "type": "docs"
          }
        ],
        "studyQuestions": [
          {
            "id": "s2-q8",
            "question": "What release artifacts and symbols do you need to keep to debug native Android crashes later?"
          },
          {
            "id": "s2-q9",
            "question": "How can native libraries or SDKs break on newer Android platform constraints even when your JS code is unchanged?"
          }
        ],
        "outcomes": [
          "Ship Android native code with the packaging and symbols needed for production debugging",
          "Understand native binary constraints that can break RN apps at release time"
        ]
      }
    ]
  },
  {
    "id": "section-3",
    "number": 3,
    "title": "React Native Architecture Knowledge Base",
    "icon": "Layers",
    "description": "Build a correct mental model of modern React Native: Fabric, Turbo Modules, Codegen, Hermes, JSI, and the render pipeline. Understand the current ecosystem reality, not just the idealized architecture diagram.",
    "category": "react-native-core",
    "subsections": [
      {
        "id": "s3-high-priority-docs",
        "title": "High-Priority Documentation",
        "description": "Read and internalize the core React Native architecture documentation. These are the most important references for understanding modern RN internals and how the ecosystem got here.",
        "resources": [
          {
            "id": "s3-r1",
            "title": "Releases Overview",
            "url": "https://reactnative.dev/docs/releases",
            "type": "docs"
          },
          {
            "id": "s3-r2",
            "title": "New Architecture Landing Page",
            "url": "https://reactnative.dev/architecture/landing-page",
            "type": "docs"
          },
          {
            "id": "s3-r3",
            "title": "Architecture Overview",
            "url": "https://reactnative.dev/architecture/overview",
            "type": "docs"
          },
          {
            "id": "s3-r4",
            "title": "Architecture Glossary",
            "url": "https://reactnative.dev/architecture/glossary",
            "type": "docs"
          },
          {
            "id": "s3-r5",
            "title": "Fabric Renderer",
            "url": "https://reactnative.dev/architecture/fabric-renderer",
            "type": "docs"
          },
          {
            "id": "s3-r6",
            "title": "Render, Commit, and Mount",
            "url": "https://reactnative.dev/architecture/render-pipeline",
            "type": "docs"
          },
          {
            "id": "s3-r7",
            "title": "JavaScript Environment / Hermes",
            "url": "https://reactnative.dev/docs/javascript-environment",
            "type": "docs"
          },
          {
            "id": "s3-r8",
            "title": "React Native DevTools",
            "url": "https://reactnative.dev/docs/react-native-devtools",
            "type": "docs"
          },
          {
            "id": "s3-r9",
            "title": "The New Architecture is Here",
            "url": "https://reactnative.dev/blog/2024/10/23/the-new-architecture-is-here",
            "type": "article"
          }
        ],
        "studyQuestions": [],
        "outcomes": [
          "Know where every key architecture document lives",
          "Have a reading list you can revisit as you deepen your understanding"
        ]
      },
      {
        "id": "s3-study-questions",
        "title": "Architecture Study Questions",
        "description": "Work through these questions to test and deepen your understanding of the React Native architecture.",
        "resources": [],
        "studyQuestions": [
          {
            "id": "s3-q1",
            "question": "What changed between the legacy bridge world and the New Architecture?",
            "hint": "Think about synchronous vs asynchronous communication, less JSON serialization, JSI-based communication paths, and reduced dependence on the legacy bridge."
          },
          {
            "id": "s3-q2",
            "question": "How do Fabric, Turbo Modules, Codegen, Hermes, and JSI relate to each other?",
            "hint": "Map the dependency graph: JSI is the low-level runtime boundary, Hermes is the JS engine, Codegen generates glue, Fabric handles UI, Turbo Modules handle non-UI capabilities."
          },
          {
            "id": "s3-q3",
            "question": "What happens during render, commit, and mount?",
            "hint": "Trace the pipeline: React diff to shadow tree updates to native mutations."
          },
          {
            "id": "s3-q4",
            "question": "Which parts of the architecture are platform-specific and which are shared in C++?"
          },
          {
            "id": "s3-q5",
            "question": "What legacy knowledge is still worth keeping for maintenance, and what can be dropped?"
          }
        ],
        "outcomes": [
          "Explain the New Architecture from memory without notes",
          "Draw the full pipeline from JS to native mount"
        ]
      },
      {
        "id": "s3-mental-model",
        "title": "Mental Model to Internalize",
        "description": "The key mental model: JS declares typed specs and components, Codegen generates interfaces and glue, Fabric handles native UI rendering, Turbo Modules handle non-UI native capabilities, JSI provides the runtime boundary, Hermes runs your JS, and C++ is increasingly central. Also internalize the ecosystem reality: many apps are modernizing aggressively, but mixed architecture and legacy maintenance still exist.",
        "resources": [
          {
            "id": "s3-r10",
            "title": "Native Platform Guide",
            "url": "https://reactnative.dev/docs/native-platform",
            "type": "docs"
          },
          {
            "id": "s3-r11",
            "title": "Release 0.76: New Architecture by Default",
            "url": "https://reactnative.dev/blog/2024/10/23/release-0.76-new-architecture",
            "type": "article"
          },
          {
            "id": "s3-r12",
            "title": "React Native 0.82: A New Era",
            "url": "https://reactnative.dev/blog/2025/10/08/react-native-0.82",
            "type": "article"
          },
          {
            "id": "s3-r13",
            "title": "React Native 0.84",
            "url": "https://reactnative.dev/blog/2026/02/11/react-native-0.84",
            "type": "article"
          }
        ],
        "studyQuestions": [
          {
            "id": "s3-q6",
            "question": "Can you explain the full flow from a typed spec file to a native method call or host component render?"
          },
          {
            "id": "s3-q7",
            "question": "Where can transitional mixed-architecture assumptions still show up in a modern app?"
          }
        ],
        "outcomes": [
          "Internalize the modern RN mental model without pretending the entire ecosystem is perfectly uniform",
          "Know when a problem is a Fabric issue vs a Turbo Module issue vs a Codegen issue vs a mixed-architecture issue"
        ]
      }
    ]
  },
  {
    "id": "section-13",
    "number": 4,
    "title": "Migration and Interop: Legacy ↔ New Architecture",
    "icon": "Layers",
    "description": "Learn the messy middle: coexistence between legacy code and the New Architecture, brownfield adoption, library audits, and how to debug mixed apps without magical thinking.",
    "category": "react-native-core",
    "subsections": [
      {
        "id": "s13-coexistence",
        "title": "Coexistence Reality",
        "description": "Do not treat migration as a binary switch. Real apps often contain a mix of older libraries, partial codegen adoption, Paper-era knowledge, and new host components or Turbo Modules. Learn what still matters from the legacy world so you can maintain and migrate existing apps safely.",
        "resources": [
          {
            "id": "s13-r1",
            "title": "The New Architecture is Here",
            "url": "https://reactnative.dev/blog/2024/10/23/the-new-architecture-is-here",
            "type": "article"
          },
          {
            "id": "s13-r2",
            "title": "Release 0.76: New Architecture by Default",
            "url": "https://reactnative.dev/blog/2024/10/23/release-0.76-new-architecture",
            "type": "article"
          },
          {
            "id": "s13-r3",
            "title": "React Native 0.80",
            "url": "https://reactnative.dev/blog/2025/06/12/react-native-0.80",
            "type": "article"
          },
          {
            "id": "s13-r4",
            "title": "React Native 0.82",
            "url": "https://reactnative.dev/blog/2025/10/08/react-native-0.82",
            "type": "article"
          }
        ],
        "studyQuestions": [
          {
            "id": "s13-q1",
            "question": "Which parts of your current app or dependency graph are still tied to legacy assumptions?"
          },
          {
            "id": "s13-q2",
            "question": "What maintenance knowledge from the legacy bridge or Paper renderer is still useful today?"
          }
        ],
        "outcomes": [
          "Describe migration as an interoperability problem, not a slogan",
          "Identify legacy assumptions that still matter in real apps"
        ]
      },
      {
        "id": "s13-brownfield",
        "title": "Brownfield and Incremental Adoption",
        "description": "Study how to modernize a real app gradually: move one native capability at a time, audit dependencies, stage Codegen adoption, and preserve shipping stability while modernizing. This matters for big apps, SDKs, and multi-team environments.",
        "resources": [
          {
            "id": "s13-r5",
            "title": "Using Codegen",
            "url": "https://reactnative.dev/docs/the-new-architecture/using-codegen",
            "type": "docs"
          },
          {
            "id": "s13-r6",
            "title": "Linking Libraries",
            "url": "https://reactnative.dev/docs/linking-libraries-ios",
            "type": "docs"
          },
          {
            "id": "s13-r7",
            "title": "Troubleshooting",
            "url": "https://reactnative.dev/docs/troubleshooting",
            "type": "docs"
          }
        ],
        "studyQuestions": [
          {
            "id": "s13-q3",
            "question": "How would you migrate one legacy module or component without attempting a risky all-at-once rewrite?"
          },
          {
            "id": "s13-q4",
            "question": "Which dependencies would you audit first before turning migration work into a roadmap?"
          }
        ],
        "outcomes": [
          "Plan incremental migration work instead of relying on a big-bang rewrite",
          "Audit dependency and build-system readiness for architecture changes"
        ]
      },
      {
        "id": "s13-debugging-mixed",
        "title": "Debugging Mixed Apps",
        "description": "Learn to debug failures in mixed apps: registration errors, autolinking problems, stale generated code, Paper vs Fabric assumptions, JS-only mistakes that look native, and native issues that only surface through JS. Build a disciplined triage flow instead of guessing.",
        "resources": [
          {
            "id": "s13-r8",
            "title": "Native Platform",
            "url": "https://reactnative.dev/docs/native-platform",
            "type": "docs"
          },
          {
            "id": "s13-r9",
            "title": "Codegen CLI",
            "url": "https://reactnative.dev/docs/the-new-architecture/codegen-cli",
            "type": "docs"
          },
          {
            "id": "s13-r10",
            "title": "Troubleshooting",
            "url": "https://reactnative.dev/docs/troubleshooting",
            "type": "docs"
          }
        ],
        "studyQuestions": [
          {
            "id": "s13-q5",
            "question": "How do you distinguish a JS contract bug from a Codegen bug, an autolinking bug, and a native implementation bug?"
          },
          {
            "id": "s13-q6",
            "question": "What evidence would convince you that a failure is architecture-related instead of app-logic-related?"
          }
        ],
        "outcomes": [
          "Triage mixed-app failures with a repeatable cross-layer workflow",
          "Debug migration issues without collapsing everything into vague 'RN magic' explanations"
        ]
      }
    ]
  },
  {
    "id": "section-4",
    "number": 5,
    "title": "Turbo Modules / Codegen / Fabric",
    "icon": "Puzzle",
    "description": "Learn to build production-grade native modules and host components using Turbo Modules, Codegen, Fabric, and shared C++. This remains the core technical skill for advanced RN native work.",
    "category": "advanced-modules",
    "subsections": [
      {
        "id": "s4-turbo-modules",
        "title": "Turbo Native Modules",
        "description": "Learn the full lifecycle of building Turbo Modules: typed specs, code generation, registration, async methods, return types, errors, events, and platform-specific implementation details on Android and iOS.",
        "resources": [
          {
            "id": "s4-r1",
            "title": "Native Modules Introduction",
            "url": "https://reactnative.dev/docs/turbo-native-modules-introduction",
            "type": "docs"
          },
          {
            "id": "s4-r2",
            "title": "Turbo Modules Android",
            "url": "https://reactnative.dev/docs/turbo-native-modules-android",
            "type": "docs"
          },
          {
            "id": "s4-r3",
            "title": "Turbo Modules iOS",
            "url": "https://reactnative.dev/docs/turbo-native-modules-ios",
            "type": "docs"
          },
          {
            "id": "s4-r4",
            "title": "Use Swift in Native Modules",
            "url": "https://reactnative.dev/docs/the-new-architecture/turbo-modules-with-swift",
            "type": "docs"
          },
          {
            "id": "s4-r5",
            "title": "Emitting Events from Native Modules",
            "url": "https://reactnative.dev/docs/the-new-architecture/native-modules-custom-events",
            "type": "docs"
          },
          {
            "id": "s4-r6",
            "title": "Advanced Topics for Native Modules",
            "url": "https://reactnative.dev/docs/the-new-architecture/advanced-topics-modules",
            "type": "docs"
          }
        ],
        "studyQuestions": [
          {
            "id": "s4-q1",
            "question": "How do you write a spec file and what does Codegen generate from it?"
          },
          {
            "id": "s4-q2",
            "question": "How do async methods, return types, and error handling work in Turbo Modules?"
          },
          {
            "id": "s4-q3",
            "question": "How do events and listeners work across the native-JS boundary?"
          }
        ],
        "outcomes": [
          "Build a complete Turbo Module on both Android and iOS",
          "Understand the spec to codegen to native to JS lifecycle",
          "Handle async methods, errors, and events cleanly"
        ]
      },
      {
        "id": "s4-codegen",
        "title": "Codegen",
        "description": "Understand what Codegen is, how it discovers spec files, how generated glue is laid out, and how to use the CLI for development and debugging. Learn to inspect generated code instead of treating it as hidden magic.",
        "resources": [
          {
            "id": "s4-r7",
            "title": "What is Codegen?",
            "url": "https://reactnative.dev/docs/the-new-architecture/what-is-codegen",
            "type": "docs"
          },
          {
            "id": "s4-r8",
            "title": "Using Codegen",
            "url": "https://reactnative.dev/docs/the-new-architecture/using-codegen",
            "type": "docs"
          },
          {
            "id": "s4-r9",
            "title": "Codegen CLI",
            "url": "https://reactnative.dev/docs/the-new-architecture/codegen-cli",
            "type": "docs"
          }
        ],
        "studyQuestions": [
          {
            "id": "s4-q4",
            "question": "How does Codegen discover and process spec files?"
          },
          {
            "id": "s4-q5",
            "question": "What code does Codegen generate and where does it go on each platform?"
          }
        ],
        "outcomes": [
          "Use the Codegen CLI to generate and inspect bindings",
          "Debug code generation issues in both iOS and Android"
        ]
      },
      {
        "id": "s4-cpp-modules",
        "title": "Cross-Platform Native Code (C++)",
        "description": "Build cross-platform native modules using pure C++. Learn when shared C++ is worth the complexity, when it is not, and how custom types move across the boundary.",
        "resources": [
          {
            "id": "s4-r10",
            "title": "Cross-Platform Native Modules (C++)",
            "url": "https://reactnative.dev/docs/the-new-architecture/pure-cxx-modules",
            "type": "docs"
          },
          {
            "id": "s4-r11",
            "title": "Advanced Custom C++ Types",
            "url": "https://reactnative.dev/docs/the-new-architecture/custom-cxx-types",
            "type": "docs"
          }
        ],
        "studyQuestions": [
          {
            "id": "s4-q6",
            "question": "When should you use shared C++ instead of platform-specific Swift or Kotlin implementations?"
          },
          {
            "id": "s4-q7",
            "question": "How do custom C++ types bridge to JavaScript types?"
          }
        ],
        "outcomes": [
          "Build a pure C++ Turbo Module shared across platforms",
          "Define and use custom C++ types with Codegen"
        ]
      },
      {
        "id": "s4-fabric",
        "title": "Fabric Native Components",
        "description": "Learn to build custom native UI with Fabric using host components, generated bindings, props, events, commands, and the platform rendering lifecycle on iOS and Android. Use modern Fabric language instead of older Paper-era mental models.",
        "resources": [
          {
            "id": "s4-r12",
            "title": "Fabric Native Components Introduction",
            "url": "https://reactnative.dev/docs/fabric-native-components-introduction",
            "type": "docs"
          },
          {
            "id": "s4-r13",
            "title": "Fabric Native Components iOS",
            "url": "https://reactnative.dev/docs/fabric-native-components-ios",
            "type": "docs"
          },
          {
            "id": "s4-r14",
            "title": "Fabric Native Components Android",
            "url": "https://reactnative.dev/docs/fabric-native-components-android",
            "type": "docs"
          },
          {
            "id": "s4-r15",
            "title": "Native Commands for Fabric Components",
            "url": "https://reactnative.dev/docs/the-new-architecture/fabric-component-native-commands",
            "type": "docs"
          }
        ],
        "studyQuestions": [
          {
            "id": "s4-q8",
            "question": "When is a problem a Turbo Module problem vs a Fabric host component problem?"
          },
          {
            "id": "s4-q9",
            "question": "How do props, events, and commands work in a Fabric native component?"
          },
          {
            "id": "s4-q9b",
            "question": "What parts of the rendering lifecycle do you need to understand to debug a custom host component?"
          }
        ],
        "outcomes": [
          "Build a Fabric native component on both platforms",
          "Understand generated bindings, props, events, commands, and the host rendering lifecycle",
          "Distinguish component problems from module problems quickly"
        ]
      },
      {
        "id": "s4-mastery",
        "title": "What to Master in Production",
        "description": "Key areas to master: writing spec files correctly, registration and autolinking, inspecting generated glue, event semantics, host component lifecycle, and deciding when logic should remain platform-specific vs move into shared C++.",
        "resources": [],
        "studyQuestions": [
          {
            "id": "s4-q10",
            "question": "How does autolinking work and what can go wrong?"
          },
          {
            "id": "s4-q11",
            "question": "When should logic stay platform-specific instead of being moved into shared C++?"
          },
          {
            "id": "s4-q12",
            "question": "What would make a custom host component too expensive to maintain compared with a JS-only abstraction?"
          }
        ],
        "outcomes": [
          "Write spec files with accurate types and stable API design",
          "Debug registration and autolinking issues without guessing",
          "Make informed decisions about code-sharing strategy"
        ]
      }
    ]
  },
  {
    "id": "section-14",
    "number": 6,
    "title": "Performance Engineering and Profiling",
    "icon": "Zap",
    "description": "Treat performance as a first-class skill. Learn to profile real bottlenecks, analyze rendering and re-renders, improve startup, inspect memory, and reason about jank across JS, React, Fabric, and native layers.",
    "category": "react-native-core",
    "subsections": [
      {
        "id": "s14-mental-model",
        "title": "Performance Mental Models",
        "description": "Learn the measurement-first mindset: define a user-visible symptom, capture traces in release-like conditions, isolate whether the bottleneck is JS, rendering, layout, native main-thread work, startup, memory, or I/O, and only then optimize.",
        "resources": [
          {
            "id": "s14-r1",
            "title": "Performance Overview",
            "url": "https://reactnative.dev/docs/performance",
            "type": "docs"
          },
          {
            "id": "s14-r2",
            "title": "Profiling",
            "url": "https://reactnative.dev/docs/profiling",
            "type": "docs"
          },
          {
            "id": "s14-r3",
            "title": "React Native DevTools",
            "url": "https://reactnative.dev/docs/react-native-devtools",
            "type": "docs"
          },
          {
            "id": "s14-r4",
            "title": "Using Hermes",
            "url": "https://reactnative.dev/docs/hermes",
            "type": "docs"
          }
        ],
        "studyQuestions": [
          {
            "id": "s14-q1",
            "question": "How do you tell whether a performance issue is caused by JS work, rendering, layout, or native platform work?"
          },
          {
            "id": "s14-q2",
            "question": "Why should performance investigations start from a release-like build instead of a noisy dev build?"
          }
        ],
        "outcomes": [
          "Profile RN apps with a disciplined measurement-first workflow",
          "Map symptoms to likely layers before touching code"
        ]
      },
      {
        "id": "s14-rerenders",
        "title": "Rendering, Re-renders, Lists, and Animation Hotspots",
        "description": "Study how unnecessary renders, unstable props, bad list configuration, and animation choices create jank. Learn to inspect rerender cascades, list virtualization tradeoffs, and frame drops instead of relying on folklore.",
        "resources": [
          {
            "id": "s14-r5",
            "title": "Optimizing FlatList Configuration",
            "url": "https://reactnative.dev/docs/optimizing-flatlist-configuration",
            "type": "docs"
          },
          {
            "id": "s14-r6",
            "title": "FlatList",
            "url": "https://reactnative.dev/docs/flatlist",
            "type": "docs"
          },
          {
            "id": "s14-r7",
            "title": "Animations",
            "url": "https://reactnative.dev/docs/animations",
            "type": "docs"
          },
          {
            "id": "s14-r8",
            "title": "Animated",
            "url": "https://reactnative.dev/docs/animated",
            "type": "docs"
          },
          {
            "id": "s14-r9",
            "title": "LayoutAnimation",
            "url": "https://reactnative.dev/docs/layoutanimation",
            "type": "docs"
          }
        ],
        "studyQuestions": [
          {
            "id": "s14-q3",
            "question": "Which rerenders on a critical screen are necessary, and which are self-inflicted?"
          },
          {
            "id": "s14-q4",
            "question": "How do FlatList configuration choices trade responsiveness, memory, and blank areas?"
          },
          {
            "id": "s14-q5",
            "question": "When does an animation problem reflect too much JS work vs a native rendering problem?"
          }
        ],
        "outcomes": [
          "Diagnose rerender and list-performance problems using concrete evidence",
          "Tune common rendering hotspots without cargo-cult optimization"
        ]
      },
      {
        "id": "s14-startup-memory",
        "title": "Startup, Memory, and Native Profilers",
        "description": "Profile cold start, warm start, memory growth, leaks, and native work. Learn to use Instruments, Android Studio Profiler, Baseline Profiles, and startup traces to find work that should move off the critical path.",
        "resources": [
          {
            "id": "s14-r10",
            "title": "Instruments Tutorials",
            "url": "https://docs.developer.apple.com/tutorials/instruments",
            "type": "docs"
          },
          {
            "id": "s14-r11",
            "title": "Making Changes to Reduce Memory Use",
            "url": "https://developer.apple.com/documentation/xcode/making-changes-to-reduce-memory-use",
            "type": "docs"
          },
          {
            "id": "s14-r12",
            "title": "App Startup Time",
            "url": "https://developer.android.com/topic/performance/vitals/launch-time",
            "type": "docs"
          },
          {
            "id": "s14-r13",
            "title": "App Startup Analysis and Optimization",
            "url": "https://developer.android.com/topic/performance/appstartup/analysis-optimization",
            "type": "docs"
          },
          {
            "id": "s14-r14",
            "title": "Baseline Profiles Overview",
            "url": "https://developer.android.com/topic/performance/baselineprofiles/overview",
            "type": "docs"
          },
          {
            "id": "s14-r15",
            "title": "Create Baseline Profiles",
            "url": "https://developer.android.com/topic/performance/baselineprofiles/create-baselineprofile",
            "type": "docs"
          },
          {
            "id": "s14-r16",
            "title": "Manage Your App's Memory",
            "url": "https://developer.android.com/topic/performance/memory",
            "type": "docs"
          }
        ],
        "studyQuestions": [
          {
            "id": "s14-q6",
            "question": "What work happens during startup that is truly critical for first interaction, and what can be deferred?"
          },
          {
            "id": "s14-q7",
            "question": "How would you prove that a memory issue is a leak, retained cache, or expected growth?"
          },
          {
            "id": "s14-q8",
            "question": "How do Baseline Profiles and startup traces change the way you think about Android cold start?"
          }
        ],
        "outcomes": [
          "Profile startup and memory with native tools on both platforms",
          "Produce trace-based performance notes instead of vague impressions"
        ]
      }
    ]
  },
  {
    "id": "section-15",
    "number": 7,
    "title": "Testing Strategy for Native Modules and Components",
    "icon": "CheckCircle",
    "description": "Learn a realistic testing strategy for advanced RN systems: JS contract tests, native unit tests, integration tests, and end-to-end flows for modules and host components.",
    "category": "advanced-modules",
    "subsections": [
      {
        "id": "s15-test-pyramid",
        "title": "Test Pyramid for Advanced RN Work",
        "description": "Treat typed JS specs and APIs as contracts. Use fast JS tests for wrappers and state logic, native tests for platform semantics, integration tests for bridges and generated glue, and a smaller number of E2E tests for critical flows.",
        "resources": [
          {
            "id": "s15-r1",
            "title": "Testing Overview",
            "url": "https://reactnative.dev/docs/testing-overview",
            "type": "docs"
          },
          {
            "id": "s15-r2",
            "title": "Testing",
            "url": "https://developer.apple.com/documentation/xcode/testing",
            "type": "docs"
          },
          {
            "id": "s15-r3",
            "title": "Test Apps on Android",
            "url": "https://developer.android.com/training/testing",
            "type": "docs"
          }
        ],
        "studyQuestions": [
          {
            "id": "s15-q1",
            "question": "What should be covered by fast JS contract tests vs slower device-level tests?"
          },
          {
            "id": "s15-q2",
            "question": "Which bugs in your module or host component would only be caught on a real device or simulator?"
          }
        ],
        "outcomes": [
          "Design a balanced test strategy instead of leaning only on Jest or only on E2E",
          "Use typed APIs as a source of contract tests"
        ]
      },
      {
        "id": "s15-native-tests",
        "title": "Native Unit and Platform Tests",
        "description": "Learn to test the platform-specific behavior that JS mocks cannot validate: threading, lifecycle, persistence, permission handling, error mapping, and view behavior. Use XCTest on iOS and local plus instrumented tests on Android.",
        "resources": [
          {
            "id": "s15-r4",
            "title": "XCTest",
            "url": "https://developer.apple.com/documentation/xctest",
            "type": "docs"
          },
          {
            "id": "s15-r5",
            "title": "Fundamentals of Testing Android Apps",
            "url": "https://developer.android.com/training/testing/fundamentals",
            "type": "docs"
          },
          {
            "id": "s15-r6",
            "title": "Build Local Unit Tests",
            "url": "https://developer.android.com/training/testing/local-tests",
            "type": "docs"
          },
          {
            "id": "s15-r7",
            "title": "Build Instrumented Tests",
            "url": "https://developer.android.com/training/testing/instrumented-tests",
            "type": "docs"
          }
        ],
        "studyQuestions": [
          {
            "id": "s15-q3",
            "question": "Which parts of your native module should be tested at the platform level instead of being mocked away?"
          },
          {
            "id": "s15-q4",
            "question": "How would you test cancellation, lifecycle safety, and main-thread constraints in native code?"
          }
        ],
        "outcomes": [
          "Write native tests for core platform behavior",
          "Catch bugs that do not surface in JS-only tests"
        ]
      },
      {
        "id": "s15-integration-e2e",
        "title": "Integration and End-to-End Testing",
        "description": "Use integration and E2E tests for the seams where advanced RN work often fails: codegen output, autolinking, permissions, navigation to native views, deep links, app restarts, and release-like behavior. If you are in an Expo workflow, include development builds and EAS-compatible test paths.",
        "resources": [
          {
            "id": "s15-r8",
            "title": "Unit Testing with Jest",
            "url": "https://docs.expo.dev/develop/unit-testing/",
            "type": "docs"
          },
          {
            "id": "s15-r9",
            "title": "Testing Configuration for Expo Router",
            "url": "https://docs.expo.dev/router/reference/testing/",
            "type": "docs"
          },
          {
            "id": "s15-r10",
            "title": "Run E2E Tests on EAS Workflows with Maestro",
            "url": "https://docs.expo.dev/eas/workflows/examples/e2e-tests/",
            "type": "docs"
          }
        ],
        "studyQuestions": [
          {
            "id": "s15-q5",
            "question": "Which critical flows in your app deserve true device-level coverage?"
          },
          {
            "id": "s15-q6",
            "question": "How do you keep E2E tests valuable without turning them into a fragile wall of slow UI scripts?"
          }
        ],
        "outcomes": [
          "Cover high-value seams with integration and E2E tests",
          "Define a practical test strategy for native modules and custom host components"
        ]
      }
    ]
  },
  {
    "id": "section-16",
    "number": 8,
    "title": "Production Debugging, Observability, and Shipping",
    "icon": "Repeat",
    "description": "Learn how senior RN teams debug and ship native code in production: symbolication, ANRs, cross-layer triage, field diagnostics, and release checklists for iOS and Android.",
    "category": "advanced-modules",
    "subsections": [
      {
        "id": "s16-cross-layer",
        "title": "Cross-Layer Failure Triage",
        "description": "Build a consistent workflow for failures that cross JS, generated code, native modules, host components, and OS APIs. Learn to capture the right logs, identify the failing layer, and reproduce release-only issues without hand-wavy explanations.",
        "resources": [
          {
            "id": "s16-r1",
            "title": "React Native DevTools",
            "url": "https://reactnative.dev/docs/react-native-devtools",
            "type": "docs"
          },
          {
            "id": "s16-r2",
            "title": "Native Platform",
            "url": "https://reactnative.dev/docs/native-platform",
            "type": "docs"
          },
          {
            "id": "s16-r3",
            "title": "Troubleshooting",
            "url": "https://reactnative.dev/docs/troubleshooting",
            "type": "docs"
          }
        ],
        "studyQuestions": [
          {
            "id": "s16-q1",
            "question": "When a user reports a native failure, what evidence do you need before opening the native project?"
          },
          {
            "id": "s16-q2",
            "question": "How do you trace a bug from JS symptoms to native root cause without skipping layers?"
          }
        ],
        "outcomes": [
          "Triage cross-layer failures with a repeatable debugging playbook",
          "Separate symptom collection from root-cause analysis"
        ]
      },
      {
        "id": "s16-crashes-symbols",
        "title": "Crashes, Logs, and Symbolication",
        "description": "Learn to make production crash data useful. On iOS that means crash reports, device logs, dSYMs, and symbolication. On Android that means Play or field crash data, native symbols, and retaining the right release artifacts.",
        "resources": [
          {
            "id": "s16-r4",
            "title": "Acquiring Crash Reports and Diagnostic Logs",
            "url": "https://developer.apple.com/documentation/xcode/acquiring-crash-reports-and-diagnostic-logs",
            "type": "docs"
          },
          {
            "id": "s16-r5",
            "title": "Adding Identifiable Symbol Names to a Crash Report",
            "url": "https://developer.apple.com/documentation/xcode/adding-identifiable-symbol-names-to-a-crash-report",
            "type": "docs"
          },
          {
            "id": "s16-r6",
            "title": "Diagnosing Issues Using Crash Reports and Device Logs",
            "url": "https://developer.apple.com/documentation/xcode/diagnosing-issues-using-crash-reports-and-device-logs",
            "type": "docs"
          },
          {
            "id": "s16-r7",
            "title": "Include Native Symbols in Your Release Build",
            "url": "https://developer.android.com/build/include-native-symbols",
            "type": "docs"
          },
          {
            "id": "s16-r8",
            "title": "Android Vitals",
            "url": "https://developer.android.com/topic/performance/vitals/",
            "type": "docs"
          }
        ],
        "studyQuestions": [
          {
            "id": "s16-q3",
            "question": "What exact files and metadata must your CI or release process preserve so crashes are debuggable later?"
          },
          {
            "id": "s16-q4",
            "question": "How do you avoid treating an unsymbolicated stack trace as if it were enough evidence?"
          }
        ],
        "outcomes": [
          "Turn raw production crashes into readable, actionable reports",
          "Bake symbol retention into the release process"
        ]
      },
      {
        "id": "s16-anrs-field",
        "title": "ANRs, Memory Pressure, and Field Diagnostics",
        "description": "Learn to investigate field failures that are not clean crashes: ANRs, hangs, startup stalls, memory pressure, watchdogs, and cross-layer dead time. This is where many advanced RN teams lose time if they only know JS debugging.",
        "resources": [
          {
            "id": "s16-r9",
            "title": "ANRs",
            "url": "https://developer.android.com/topic/performance/vitals/anr",
            "type": "docs"
          },
          {
            "id": "s16-r10",
            "title": "Diagnose and Fix ANRs",
            "url": "https://developer.android.com/topic/performance/anrs/diagnose-and-fix-anrs",
            "type": "docs"
          },
          {
            "id": "s16-r11",
            "title": "Gathering Information About Memory Use",
            "url": "https://developer.apple.com/documentation/xcode/gathering-information-about-memory-use",
            "type": "docs"
          },
          {
            "id": "s16-r12",
            "title": "Manage Your App's Memory",
            "url": "https://developer.android.com/topic/performance/memory",
            "type": "docs"
          }
        ],
        "studyQuestions": [
          {
            "id": "s16-q5",
            "question": "How would you distinguish an ANR caused by main-thread native work from one caused by slow startup orchestration?"
          },
          {
            "id": "s16-q6",
            "question": "What field signals would help you debug a memory-related restart or hang?"
          }
        ],
        "outcomes": [
          "Investigate ANRs, stalls, and memory failures with native tooling and field signals",
          "Understand failure modes that do not look like classic JS exceptions"
        ]
      },
      {
        "id": "s16-shipping-checklist",
        "title": "Release and Shipping Checklist",
        "description": "Learn the release concerns that should be part of your definition of done: privacy manifests and required-reason APIs on iOS, app bundles and native symbol upload on Android, 16 KB page-size compatibility for native code, release-mode profiling, and verification on real devices.",
        "resources": [
          {
            "id": "s16-r13",
            "title": "Privacy Manifest Files",
            "url": "https://developer.apple.com/documentation/bundleresources/privacy-manifest-files",
            "type": "docs"
          },
          {
            "id": "s16-r14",
            "title": "Describing Use of Required Reason API",
            "url": "https://developer.apple.com/documentation/bundleresources/describing-use-of-required-reason-api",
            "type": "docs"
          },
          {
            "id": "s16-r15",
            "title": "About Android App Bundles",
            "url": "https://developer.android.com/guide/app-bundle/",
            "type": "docs"
          },
          {
            "id": "s16-r16",
            "title": "Support 16 KB Page Sizes",
            "url": "https://developer.android.com/guide/practices/page-sizes",
            "type": "docs"
          }
        ],
        "studyQuestions": [
          {
            "id": "s16-q7",
            "question": "What release checks should be required before shipping a new native dependency or native feature?"
          },
          {
            "id": "s16-q8",
            "question": "Which shipping concerns can break production apps even though the feature works in local debug builds?"
          }
        ],
        "outcomes": [
          "Treat release readiness as part of advanced RN engineering",
          "Ship native features with fewer last-minute platform surprises"
        ]
      }
    ]
  },
  {
    "id": "section-17",
    "number": 9,
    "title": "Expo / Expo Modules Reality",
    "icon": "Puzzle",
    "description": "Learn the Expo side of the modern RN ecosystem: Expo Modules API, native views, prebuild, development builds, and how Expo workflows affect advanced native work in 2026.",
    "category": "advanced-modules",
    "subsections": [
      {
        "id": "s17-why-expo",
        "title": "Why Expo Matters for Senior RN Teams",
        "description": "Many advanced RN teams are not pure RN CLI teams. They use Expo tooling, Prebuild, config plugins, dev clients, or Expo Modules API. Learn the workflow reality so you can reason about the tradeoffs instead of treating Expo as only a beginner tool.",
        "resources": [
          {
            "id": "s17-r1",
            "title": "Develop an App with Expo",
            "url": "https://docs.expo.dev/workflow/overview/",
            "type": "docs"
          },
          {
            "id": "s17-r2",
            "title": "Continuous Native Generation (CNG)",
            "url": "https://docs.expo.dev/workflow/continuous-native-generation/",
            "type": "docs"
          },
          {
            "id": "s17-r3",
            "title": "Add Custom Native Code",
            "url": "https://docs.expo.dev/workflow/customizing/",
            "type": "docs"
          }
        ],
        "studyQuestions": [
          {
            "id": "s17-q1",
            "question": "Where does Expo simplify native work, and where does it add its own workflow constraints?"
          },
          {
            "id": "s17-q2",
            "question": "How would you evaluate whether your current app should stay RN CLI, adopt Prebuild, or mix approaches?"
          }
        ],
        "outcomes": [
          "Explain the role Expo plays in modern advanced RN stacks",
          "Evaluate workflow choices instead of arguing from outdated assumptions"
        ]
      },
      {
        "id": "s17-modules-api",
        "title": "Expo Modules API and Native Views",
        "description": "Learn Expo's native abstraction layer for modules and views, how it relates to JSI and the broader RN architecture, and when Expo Modules API is a better fit than reaching straight for React Native core abstractions.",
        "resources": [
          {
            "id": "s17-r4",
            "title": "Expo Modules API: Overview",
            "url": "https://docs.expo.dev/modules/overview/",
            "type": "docs"
          },
          {
            "id": "s17-r5",
            "title": "Expo Modules API: Get Started",
            "url": "https://docs.expo.dev/modules/get-started/",
            "type": "docs"
          },
          {
            "id": "s17-r6",
            "title": "Module API Reference",
            "url": "https://docs.expo.dev/modules/module-api/",
            "type": "docs"
          },
          {
            "id": "s17-r7",
            "title": "Design Considerations",
            "url": "https://docs.expo.dev/modules/design/",
            "type": "docs"
          },
          {
            "id": "s17-r8",
            "title": "Tutorial: Create a Native Module",
            "url": "https://docs.expo.dev/modules/native-module-tutorial/",
            "type": "docs"
          },
          {
            "id": "s17-r9",
            "title": "Tutorial: Create a Native View",
            "url": "https://docs.expo.dev/modules/native-view-tutorial/",
            "type": "docs"
          }
        ],
        "studyQuestions": [
          {
            "id": "s17-q3",
            "question": "When would you choose Expo Modules API over a library built directly on RN core Turbo Modules?"
          },
          {
            "id": "s17-q4",
            "question": "How do Expo native views map conceptually to the host-component mental model you learned in Fabric?"
          }
        ],
        "outcomes": [
          "Build a mental comparison between Expo Modules API and RN core native APIs",
          "Understand how Expo native modules and views fit into an advanced RN toolkit"
        ]
      },
      {
        "id": "s17-dev-builds",
        "title": "Prebuild, Development Builds, and Local Native Iteration",
        "description": "If you work with native code, Expo Go is not enough. Learn Prebuild, development builds, dev clients, when native directories are generated, and how native changes affect your iteration loop, CI, and debugging strategy.",
        "resources": [
          {
            "id": "s17-r10",
            "title": "Introduction to Development Builds",
            "url": "https://docs.expo.dev/develop/development-builds/introduction/",
            "type": "docs"
          },
          {
            "id": "s17-r11",
            "title": "Create a Development Build on EAS",
            "url": "https://docs.expo.dev/develop/development-builds/create-a-build/",
            "type": "docs"
          },
          {
            "id": "s17-r12",
            "title": "Use a Development Build",
            "url": "https://docs.expo.dev/develop/development-builds/use-development-builds/",
            "type": "docs"
          },
          {
            "id": "s17-r13",
            "title": "Switch from Expo Go to a Development Build",
            "url": "https://docs.expo.dev/develop/development-builds/expo-go-to-dev-build/",
            "type": "docs"
          },
          {
            "id": "s17-r14",
            "title": "Adopt Prebuild",
            "url": "https://docs.expo.dev/guides/adopting-prebuild/",
            "type": "docs"
          },
          {
            "id": "s17-r15",
            "title": "Create a Debug Build Locally",
            "url": "https://docs.expo.dev/guides/local-app-development/",
            "type": "docs"
          }
        ],
        "studyQuestions": [
          {
            "id": "s17-q5",
            "question": "What changes force a rebuild of the native app rather than a simple Metro refresh?"
          },
          {
            "id": "s17-q6",
            "question": "How does Prebuild change the way you reason about ownership of native code and config?"
          }
        ],
        "outcomes": [
          "Understand the native iteration loop in Expo-based projects",
          "Avoid workflow confusion when adding native dependencies or custom native code"
        ]
      }
    ]
  },
  {
    "id": "section-6",
    "number": 10,
    "title": "Canonical Learning Path",
    "icon": "Route",
    "description": "One primary sequence for an advanced RN developer. Everything else in this course is either a timeboxed view or a compact view of this same path.",
    "category": "learning-strategy",
    "subsections": [
      {
        "id": "s6-progression",
        "title": "The Canonical Sequence",
        "description": "Recommended order for an experienced RN developer:\n\n1. Learn enough iOS and Android to stop treating native as a black box.\n2. Internalize the modern RN architecture and its transitional reality.\n3. Learn migration and interop so mixed apps stop feeling mysterious.\n4. Build one production-style Turbo Module on both platforms.\n5. Build one Fabric host component.\n6. Add testing strategy, profiling, and production-debugging habits.\n7. Learn the Expo / Expo Modules workflow if it exists in your stack or your target libraries.\n8. Only then specialize into Nitro / raw JSI patterns if they are genuinely relevant.",
        "resources": [],
        "studyQuestions": [
          {
            "id": "s6-q1",
            "question": "Which stage of this canonical path will create the biggest jump in your day-to-day effectiveness?"
          }
        ],
        "outcomes": [
          "Have one clear progression path from platform fluency to advanced specialization",
          "Know what to prioritize at each stage"
        ]
      },
      {
        "id": "s6-gates",
        "title": "Readiness Gates Between Stages",
        "description": "Do not move on just because you finished reading. Move on when you can prove the previous stage:\n\n- Native foundations: explain lifecycle and debug with native tools\n- Architecture: draw the pipeline from memory\n- Migration: audit one real dependency graph or app slice\n- Turbo Modules: ship one typed module\n- Fabric: ship one host component\n- Performance / testing / observability: profile one real issue, add native tests, and symbolicate one crash path\n- Expo reality: explain how your stack handles native changes\n- Nitro: compare it against core RN approaches for one real use-case",
        "resources": [],
        "studyQuestions": [
          {
            "id": "s6-q2",
            "question": "What concrete evidence will you use to prove you've completed each stage?"
          }
        ],
        "outcomes": [
          "Use deliverables, not vibes, to decide when you are ready to progress",
          "Avoid shallow reading without hands-on proof"
        ]
      }
    ]
  },
  {
    "id": "section-7",
    "number": 11,
    "title": "12-Week Improvement Plan",
    "icon": "Calendar",
    "description": "A structured 12-week plan broken into 6 two-week blocks. This is the timeboxed view of the canonical path, not a competing roadmap.",
    "category": "weekly-plan",
    "subsections": [
      {
        "id": "s7-weeks-1-2",
        "title": "Weeks 1-2: Native Debugging Fluency and Release Basics",
        "description": "iOS: Swift refresh, UIKit lifecycle, Xcode logs, symbols, crash reports, Instruments basics, privacy manifests.\nAndroid: Kotlin refresh, Activity lifecycle, Gradle and manifests, Logcat, profiler, ANRs, AAB and native symbols basics.\n\nDeliverable: a short memo explaining lifecycle, threading, debugging workflow, and release artifacts for each platform.",
        "resources": [],
        "studyQuestions": [],
        "outcomes": [
          "Comfortable with Xcode debugging, crash reports, and symbols",
          "Comfortable with Android Studio, Logcat, profiler traces, and release artifacts"
        ]
      },
      {
        "id": "s7-weeks-3-4",
        "title": "Weeks 3-4: Architecture and Migration Reality",
        "description": "Read the architecture docs and release notes. Draw your own diagram for JS to Codegen to C++ or platform to mount and update. Then audit one real app or dependency graph from a migration and interoperability perspective: what is modern, what is mixed, what is still legacy-shaped.\n\nDeliverable: a one-page architecture memo plus a migration-risk note.",
        "resources": [],
        "studyQuestions": [],
        "outcomes": [
          "Can draw the full RN architecture pipeline from memory",
          "Can explain mixed-architecture reality instead of pretending migration is always binary"
        ]
      },
      {
        "id": "s7-weeks-5-6",
        "title": "Weeks 5-6: First Production-Style Turbo Module",
        "description": "Implement one real module on both platforms, such as secure storage, filesystem metadata, app info, or permissions. Add typed JS wrappers, one event path if justified, and native unit tests for platform behavior.\n\nDeliverable: a library-quality Turbo Module repo with README, typed API, and tests.",
        "resources": [],
        "studyQuestions": [],
        "outcomes": [
          "Built and tested a Turbo Module on both platforms",
          "Understand the full spec to codegen to native to JS lifecycle"
        ]
      },
      {
        "id": "s7-weeks-7-8",
        "title": "Weeks 7-8: Fabric Host Component and Expo Reality",
        "description": "Build one small Fabric host component. If Expo matters in your stack, build or inspect the equivalent through Expo Modules API or a dev-build workflow. Add integration tests for the critical behavior and verify your native iteration loop.\n\nDeliverable: one custom native component plus a short comparison note on your workflow choices.",
        "resources": [],
        "studyQuestions": [],
        "outcomes": [
          "Built a Fabric host component on both platforms",
          "Understood how Expo-native workflows change iteration and testing"
        ]
      },
      {
        "id": "s7-weeks-9-10",
        "title": "Weeks 9-10: Profiling, Rendering, Startup, and Memory",
        "description": "Profile one real screen or feature. Analyze rerenders, list configuration, startup cost, and memory behavior in release-like conditions. Capture native traces and write down the before and after story.\n\nDeliverable: a performance investigation note with traces, measurements, and one validated fix.",
        "resources": [],
        "studyQuestions": [],
        "outcomes": [
          "Profiled a real RN bottleneck with native and RN tools",
          "Improved one concrete performance issue with evidence"
        ]
      },
      {
        "id": "s7-weeks-11-12",
        "title": "Weeks 11-12: Production Debugging and Optional Nitro Specialization",
        "description": "Practice symbolication, crash triage, ANR investigation, and release checklists. Then, if it is relevant to your work, build a small Nitro module or comparison spike and evaluate it against the official RN path.\n\nDeliverable: a production-debugging checklist plus either a Nitro spike or a written decision not to pursue Nitro yet.",
        "resources": [],
        "studyQuestions": [],
        "outcomes": [
          "Can investigate production failures across JS and native layers",
          "Can justify whether Nitro is relevant for your use-cases"
        ]
      }
    ]
  },
  {
    "id": "section-5",
    "number": 12,
    "title": "Nitro / JSI Knowledge Base",
    "icon": "Zap",
    "description": "Learn Nitro as a later specialization on top of JSI concepts. Understand Hybrid Objects, Nitrogen code generation, and when Nitro is the right choice after you already understand the official RN path.",
    "category": "advanced-modules",
    "subsections": [
      {
        "id": "s5-core-concepts",
        "title": "Core Nitro Concepts",
        "description": "Understand what Nitro is, how it relates to JSI, Hybrid Objects, and Nitrogen. Treat Nitro as a framework choice layered on top of deeper React Native runtime knowledge, not as your first stop for native learning.",
        "resources": [
          {
            "id": "s5-r1",
            "title": "Welcome to Nitro",
            "url": "https://nitro.margelo.com/",
            "type": "docs"
          },
          {
            "id": "s5-r2",
            "title": "What is Nitro?",
            "url": "https://nitro.margelo.com/docs/getting-started/what-is-nitro",
            "type": "docs"
          },
          {
            "id": "s5-r3",
            "title": "Nitro Modules",
            "url": "https://nitro.margelo.com/docs/concepts/nitro-modules",
            "type": "docs"
          },
          {
            "id": "s5-r4",
            "title": "How to Build a Nitro Module",
            "url": "https://nitro.margelo.com/docs/getting-started/how-to-build-a-nitro-module",
            "type": "docs"
          },
          {
            "id": "s5-r5",
            "title": "Entry Point",
            "url": "https://nitro.margelo.com/docs/guides/entry-point",
            "type": "docs"
          }
        ],
        "studyQuestions": [
          {
            "id": "s5-q1",
            "question": "What is a Hybrid Object in Nitro and how does it differ from a Turbo Module?"
          },
          {
            "id": "s5-q2",
            "question": "How does Nitrogen generate bindings from TypeScript interfaces?"
          },
          {
            "id": "s5-q3",
            "question": "What are the key differences between Nitro and React Native core Turbo Modules?"
          }
        ],
        "outcomes": [
          "Understand the Nitro architecture and its relationship to JSI",
          "Know what Hybrid Objects are and how they work",
          "See Nitro as a specialized tool rather than a prerequisite"
        ]
      },
      {
        "id": "s5-advanced",
        "title": "Advanced JSI and Custom Types",
        "description": "Dive into raw jsi::Runtime escape hatches, custom types, Hybrid Objects, Hybrid Views, and worklet or multi-runtime scenarios only after you understand the simpler core path.",
        "resources": [
          {
            "id": "s5-r6",
            "title": "Hybrid Objects",
            "url": "https://nitro.margelo.com/docs/concepts/hybrid-objects",
            "type": "docs"
          },
          {
            "id": "s5-r7",
            "title": "Hybrid Views",
            "url": "https://nitro.margelo.com/docs/concepts/hybrid-views",
            "type": "docs"
          },
          {
            "id": "s5-r8",
            "title": "View Components",
            "url": "https://nitro.margelo.com/docs/guides/view-components",
            "type": "docs"
          },
          {
            "id": "s5-r9",
            "title": "Worklets / Threading",
            "url": "https://nitro.margelo.com/docs/guides/worklets",
            "type": "docs"
          },
          {
            "id": "s5-r10",
            "title": "Other Hybrid Objects",
            "url": "https://nitro.margelo.com/docs/types/hybrid-objects",
            "type": "docs"
          }
        ],
        "studyQuestions": [
          {
            "id": "s5-q4",
            "question": "When would you need raw JSI-style control instead of staying with higher-level abstractions?"
          },
          {
            "id": "s5-q5",
            "question": "Which advanced Nitro capabilities actually matter for your use-case, and which are just interesting?"
          }
        ],
        "outcomes": [
          "Use advanced Nitro concepts intentionally instead of prematurely",
          "Recognize when extra runtime power is worth the complexity"
        ]
      },
      {
        "id": "s5-when-to-use",
        "title": "When to Use (and Not Use) Nitro",
        "description": "Nitro is worth learning when building libraries, chasing high-throughput native calls, working with multi-runtime or worklet-heavy systems, or wanting a different ergonomic layer on top of JSI. It is not the right first step before mastering Turbo Modules, Fabric, testing, profiling, and production debugging.",
        "resources": [],
        "studyQuestions": [
          {
            "id": "s5-q6",
            "question": "For your own apps or libraries, is Nitro worth the added abstraction and ecosystem dependency? What are the tradeoffs?"
          }
        ],
        "outcomes": [
          "Make informed decisions about when Nitro is the right tool",
          "Articulate the tradeoffs between official RN paths and Nitro-based paths"
        ]
      }
    ]
  },
  {
    "id": "section-8",
    "number": 13,
    "title": "Capstone Project Ideas",
    "icon": "Trophy",
    "description": "Hands-on projects to solidify your knowledge. These are deliberately chosen to cover modules, host components, migration, performance, and production-debugging skills.",
    "category": "project",
    "subsections": [
      {
        "id": "s8-secure-storage",
        "title": "1. Secure Storage Module",
        "description": "A strong first Turbo Module. Teaches typed specs, iOS and Android persistence APIs, permissions-adjacent thinking, error mapping, and production release behavior. Wrap Keychain on iOS and a secure Android storage path.",
        "resources": [],
        "studyQuestions": [],
        "outcomes": [
          "A working secure storage Turbo Module with typed API and platform tests"
        ]
      },
      {
        "id": "s8-image-metadata",
        "title": "2. High-Performance Image Metadata Parser",
        "description": "A good C++ candidate. Teaches shared native logic and minimal JS surface. Parse EXIF data using a shared C++ library and expose a typed JS API.",
        "resources": [],
        "studyQuestions": [],
        "outcomes": [
          "A shared C++ module demonstrating cross-platform native logic"
        ]
      },
      {
        "id": "s8-event-stream",
        "title": "3. Native Event Stream Module",
        "description": "Use network reachability, sensors, or connectivity state. Teaches events, threading, lifecycle management, and the difference between event streams that are genuinely useful and ones that create complexity for no reason.",
        "resources": [],
        "studyQuestions": [],
        "outcomes": [
          "A native event stream module with lifecycle-safe events and typed consumption"
        ]
      },
      {
        "id": "s8-fabric-component",
        "title": "4. Custom Video / Map / Chart Fabric Host Component",
        "description": "Learn generated bindings, props, events, commands, and the platform rendering lifecycle. Build a custom native view that React can render and control through a modern Fabric host component.",
        "resources": [],
        "studyQuestions": [],
        "outcomes": [
          "A custom Fabric host component with props, events, commands, and native UI behavior"
        ]
      },
      {
        "id": "s8-turbo-vs-nitro",
        "title": "5. Same Module Twice: Turbo and Nitro",
        "description": "Implement the same functionality using both frameworks and compare developer experience, performance relevance, debugging story, and maintenance cost. This is the best way to understand the tradeoffs honestly.",
        "resources": [],
        "studyQuestions": [],
        "outcomes": [
          "A direct comparison of Turbo vs Nitro for the same use-case"
        ]
      },
      {
        "id": "s8-brownfield",
        "title": "6. Brownfield Migration Slice",
        "description": "Take one real legacy-shaped capability in your app or sample project and migrate it incrementally. Keep the app shippable, document the dependency and rollout risks, and explain what still needed legacy knowledge.",
        "resources": [],
        "studyQuestions": [],
        "outcomes": [
          "A documented incremental migration from older assumptions to a modern RN path"
        ]
      },
      {
        "id": "s8-perf-debugging",
        "title": "7. Performance and Crash Triage Drill",
        "description": "Pick one slow screen or startup issue, capture traces, implement one validated improvement, and then practice symbolication or production-debug triage on a simulated failure. This capstone forces you to treat performance and observability as first-class engineering work.",
        "resources": [],
        "studyQuestions": [],
        "outcomes": [
          "A trace-backed performance fix plus a written crash or failure triage note"
        ]
      }
    ]
  },
  {
    "id": "section-9",
    "number": 14,
    "title": "What to Deliberately Ignore",
    "icon": "EyeOff",
    "description": "Focus your energy on what matters. These topics can wait until you have a solid foundation in real native RN work.",
    "category": "meta",
    "subsections": [
      {
        "id": "s9-ignore-list",
        "title": "Skip These (For Now)",
        "description": "Deliberately deprioritize:\n\n- Deep optimization folklore without a measured bottleneck\n- Raw JSI internals before you can build a clean Turbo Module or host component\n- Full SwiftUI or Compose app architecture before you can debug platform basics\n- Legacy bridge internals beyond what you need to maintain existing code\n- Benchmarks without production context\n- Overcomplicated native abstractions before you have tests, profiling, and shipping basics\n\nThese become relevant later, but only after you have the foundations.",
        "resources": [],
        "studyQuestions": [
          {
            "id": "s9-q1",
            "question": "What advanced-looking topic are you tempted to study that would actually distract you from the next high-value skill?"
          }
        ],
        "outcomes": [
          "A clear mental boundary between what to learn now vs later"
        ]
      }
    ]
  },
  {
    "id": "section-10",
    "number": 15,
    "title": "Weekly Operating Cadence",
    "icon": "Repeat",
    "description": "A sustainable weekly rhythm for consistent progress. Balance reading, building, profiling, and writing so the learning compounds.",
    "category": "learning-strategy",
    "subsections": [
      {
        "id": "s10-weekly",
        "title": "Every Week",
        "description": "Weekly sessions:\n\n- 2 native sessions split across iOS and Android\n- 1 RN internals or migration reading session\n- 1 build session on your module or host component repo\n- 1 profiling or debugging session on a real screen or failure\n- 1 testing session to add or refine coverage\n- 1 write-up session to document what you learned and what still feels fuzzy",
        "resources": [],
        "studyQuestions": [],
        "outcomes": [
          "A consistent weekly learning rhythm with technical output, not just reading"
        ]
      },
      {
        "id": "s10-biweekly",
        "title": "Every 2 Weeks",
        "description": "Biweekly checkpoints:\n\n- Ship or improve one native capability in a demo or sample app\n- Explain the full execution path out loud or in writing\n- Capture one trace, log, or crash artifact and interpret it\n- Add one native or integration test you wish you'd had earlier\n- Remove one assumption you previously had about 'React Native magic'",
        "resources": [],
        "studyQuestions": [
          {
            "id": "s10-q1",
            "question": "What assumption about 'React Native magic' did you dismantle this sprint?"
          }
        ],
        "outcomes": [
          "Regular shipping cadence, measurement habit, and reflection loop"
        ]
      }
    ]
  },
  {
    "id": "section-11",
    "number": 16,
    "title": "Completion Criteria",
    "icon": "CheckCircle",
    "description": "You are 'there' when you can do all of these without searching for a tutorial every five minutes.",
    "category": "meta",
    "subsections": [
      {
        "id": "s11-criteria",
        "title": "You're Done When You Can...",
        "description": "Completion checklist:\n\n- Explain Fabric, Turbo Modules, Codegen, Hermes, and JSI clearly\n- Explain migration and coexistence between legacy assumptions and modern RN\n- Build and publish a typed Turbo Module\n- Build a Fabric host component\n- Write Swift and Kotlin implementations confidently\n- Decide when shared C++ is worth it\n- Profile a real issue across JS and native tools\n- Add native and integration tests for a module or component\n- Symbolicate a crash and reason about an ANR or startup stall\n- Ship with platform concerns in mind: privacy manifests, symbols, release artifacts, native constraints\n- Decide when Nitro is worth the added abstraction",
        "resources": [],
        "studyQuestions": [
          {
            "id": "s11-q1",
            "question": "For each criterion, rate yourself 1-5. Which areas still feel theoretical instead of operational?"
          }
        ],
        "outcomes": [
          "A clear self-assessment of your advanced native RN development skills"
        ]
      }
    ]
  },
  {
    "id": "section-12",
    "number": 17,
    "title": "Fastest 80/20 Path",
    "icon": "Rocket",
    "description": "The compact view of the canonical path. This is not a competing roadmap, just the highest-ROI slice for an experienced RN developer.",
    "category": "learning-strategy",
    "subsections": [
      {
        "id": "s12-path",
        "title": "The 80/20 Sequence",
        "description": "If you want maximum return with minimum time:\n\n1. Swift and Kotlin fundamentals plus lifecycle and build tooling\n2. RN architecture and migration reality\n3. One Turbo Module on both platforms\n4. One Fabric host component\n5. Profiling, symbolication, and release-mode debugging basics\n6. Expo-native workflow knowledge if your stack uses it\n7. Nitro only after the previous steps prove it is relevant\n\nThat gives the best return for an experienced RN developer without skipping the production realities that senior teams face.",
        "resources": [],
        "studyQuestions": [
          {
            "id": "s12-q1",
            "question": "Which step in the 80/20 path will have the biggest impact on your current work right now?"
          }
        ],
        "outcomes": [
          "A compact, high-ROI version of the canonical path"
        ]
      }
    ]
  }
];

export const sectionMap = new Map(sections.map((s) => [s.id, s]));
