import type { TwoWeekBlock } from '../types/course';

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

function makeDays(weekId: string, objectives: { desc: string; mins: number; section?: string }[][]) {
  return objectives.map((dayObjs, i) => ({
    id: `${weekId}-d${i + 1}`,
    dayNumber: i + 1,
    label: DAYS[i],
    objectives: dayObjs.map((obj, j) => ({
      id: `${weekId}-d${i + 1}-obj${j + 1}`,
      description: obj.desc,
      estimatedMinutes: obj.mins,
      relatedSectionId: obj.section,
    })),
  }));
}

export const weeklyPlan: TwoWeekBlock[] = [
  {
    id: 'block-1',
    blockNumber: 1,
    title: 'Weeks 1-2: Native Debugging Fluency',
    weeks: [
      {
        id: 'week-1',
        weekNumber: 1,
        title: 'iOS / Swift Foundations',
        theme: 'Swift language, Xcode, iOS project structure',
        days: makeDays('w1', [
          [
            { desc: 'Read Swift Language Tour from official docs', mins: 90, section: 'section-1' },
            { desc: 'Set up Xcode and create a blank iOS project', mins: 30, section: 'section-1' },
          ],
          [
            { desc: 'Study Swift optionals, closures, and protocols', mins: 60, section: 'section-1' },
            { desc: 'Practice Swift Playground exercises', mins: 45, section: 'section-1' },
          ],
          [
            { desc: 'Read Swift concurrency docs (async/await, actors)', mins: 60, section: 'section-1' },
            { desc: 'Write async Swift code samples', mins: 45, section: 'section-1' },
          ],
          [
            { desc: 'Study UIKit app lifecycle and scene management', mins: 60, section: 'section-1' },
            { desc: 'Read UIKit documentation overview', mins: 30, section: 'section-1' },
          ],
          [
            { desc: 'Build a tiny iOS utility: storage + networking', mins: 90, section: 'section-1' },
            { desc: 'Practice Xcode breakpoints and memory graph', mins: 30, section: 'section-1' },
          ],
          [{ desc: 'Continue iOS utility: add a background task', mins: 60, section: 'section-1' }],
          [{ desc: 'Review and document iOS debugging workflow', mins: 45, section: 'section-1' }],
        ]),
      },
      {
        id: 'week-2',
        weekNumber: 2,
        title: 'Android / Kotlin Foundations',
        theme: 'Kotlin language, Android Studio, Android lifecycle',
        days: makeDays('w2', [
          [
            { desc: 'Read Kotlin for Android docs', mins: 60, section: 'section-2' },
            { desc: 'Set up Android Studio and create a blank project', mins: 30, section: 'section-2' },
          ],
          [
            { desc: 'Study Kotlin coroutines and structured concurrency', mins: 60, section: 'section-2' },
            { desc: 'Read Android Application Fundamentals', mins: 45, section: 'section-2' },
          ],
          [
            { desc: 'Study Activity/Fragment lifecycle and configuration changes', mins: 60, section: 'section-2' },
            { desc: 'Practice Logcat and Android profiler', mins: 30, section: 'section-2' },
          ],
          [
            { desc: 'Read Kotlin Flow documentation', mins: 45, section: 'section-2' },
            { desc: 'Study Android app architecture guide', mins: 45, section: 'section-2' },
          ],
          [
            { desc: 'Build a tiny Android utility: persistence + async data flow', mins: 90, section: 'section-2' },
            { desc: 'Practice Gradle navigation and build debugging', mins: 30, section: 'section-2' },
          ],
          [{ desc: 'Continue Android utility: add lifecycle-aware components', mins: 60, section: 'section-2' }],
          [{ desc: 'Write platform comparison note: iOS vs Android lifecycle, threading, debugging', mins: 60, section: 'section-2' }],
        ]),
      },
    ],
    deliverables: [
      {
        id: 'block-1-d1',
        title: 'Platform Comparison Note',
        description: 'A short private note explaining the lifecycle, threading model, and debugging workflow for each platform.',
        type: 'document',
      },
      {
        id: 'block-1-d2',
        title: 'iOS Utility App',
        description: 'A tiny iOS-only utility using storage + networking + one background task.',
        type: 'code',
      },
      {
        id: 'block-1-d3',
        title: 'Android Utility App',
        description: 'A tiny Android-only utility using persistence + one async data flow.',
        type: 'code',
      },
    ],
  },
  {
    id: 'block-2',
    blockNumber: 2,
    title: 'Weeks 3-4: React Native Architecture',
    weeks: [
      {
        id: 'week-3',
        weekNumber: 3,
        title: 'New Architecture Deep Dive',
        theme: 'Fabric, Turbo Modules, Codegen, Hermes, JSI',
        days: makeDays('w3', [
          [
            { desc: 'Read New Architecture landing page and overview', mins: 60, section: 'section-3' },
            { desc: 'Read Architecture glossary', mins: 30, section: 'section-3' },
          ],
          [
            { desc: 'Read Fabric renderer documentation', mins: 60, section: 'section-3' },
            { desc: 'Read Render, Commit, and Mount pipeline docs', mins: 45, section: 'section-3' },
          ],
          [
            { desc: 'Read Hermes / JavaScript environment docs', mins: 45, section: 'section-3' },
            { desc: 'Read Native Platform guide', mins: 30, section: 'section-3' },
          ],
          [
            { desc: 'Study: What changed from legacy bridge to New Architecture', mins: 60, section: 'section-3' },
            { desc: 'Map how Fabric, Turbo Modules, Codegen, Hermes, JSI relate', mins: 45, section: 'section-3' },
          ],
          [
            { desc: 'Draw your own architecture diagram: JS → Codegen → C++ → mount', mins: 60, section: 'section-3' },
          ],
          [{ desc: 'Compare legacy bridge vs New Architecture mental models', mins: 45, section: 'section-3' }],
          [{ desc: 'Review week, note gaps in understanding', mins: 30, section: 'section-3' }],
        ]),
      },
      {
        id: 'week-4',
        weekNumber: 4,
        title: 'Architecture Consolidation',
        theme: 'Deepen understanding, write architecture memo',
        days: makeDays('w4', [
          [
            { desc: 'Re-read sections with gaps from week 3 review', mins: 60, section: 'section-3' },
            { desc: 'Answer study questions from Section 3', mins: 45, section: 'section-3' },
          ],
          [
            { desc: 'Study: which parts are platform-specific vs shared C++', mins: 45, section: 'section-3' },
            { desc: 'Study: what legacy knowledge to keep vs drop', mins: 30, section: 'section-3' },
          ],
          [
            { desc: 'Read Releases overview and recent changelog entries', mins: 45, section: 'section-3' },
          ],
          [
            { desc: 'Start writing your one-page architecture memo', mins: 60, section: 'section-3' },
          ],
          [
            { desc: 'Finish and polish architecture memo', mins: 45, section: 'section-3' },
            { desc: 'Explain the architecture to someone (or rubber duck)', mins: 30, section: 'section-3' },
          ],
          [{ desc: 'Review memo and fill any remaining gaps', mins: 30, section: 'section-3' }],
          [{ desc: 'Reflect: what assumptions about RN have you dropped?', mins: 30, section: 'section-3' }],
        ]),
      },
    ],
    deliverables: [
      {
        id: 'block-2-d1',
        title: 'Architecture Memo',
        description: 'A one-page architecture memo in your own words covering the full New Architecture pipeline.',
        type: 'document',
      },
      {
        id: 'block-2-d2',
        title: 'Architecture Diagram',
        description: 'Your own diagram showing JS → Codegen → C++/platform → mount/update flow.',
        type: 'document',
      },
    ],
  },
  {
    id: 'block-3',
    blockNumber: 3,
    title: 'Weeks 5-6: First Production-Style Turbo Module',
    weeks: [
      {
        id: 'week-5',
        weekNumber: 5,
        title: 'Turbo Module Fundamentals',
        theme: 'Spec files, Codegen, basic module on both platforms',
        days: makeDays('w5', [
          [
            { desc: 'Read Native Modules introduction', mins: 60, section: 'section-4' },
            { desc: 'Read What is Codegen and Using Codegen docs', mins: 45, section: 'section-4' },
          ],
          [
            { desc: 'Read Turbo Modules iOS documentation', mins: 60, section: 'section-4' },
            { desc: 'Set up a new RN project with New Architecture enabled', mins: 30, section: 'section-4' },
          ],
          [
            { desc: 'Write your first spec file for a simple module', mins: 45, section: 'section-4' },
            { desc: 'Run Codegen and inspect the generated output', mins: 30, section: 'section-4' },
          ],
          [
            { desc: 'Implement the iOS side of your Turbo Module', mins: 90, section: 'section-4' },
          ],
          [
            { desc: 'Read Turbo Modules Android documentation', mins: 45, section: 'section-4' },
            { desc: 'Implement the Android side of your Turbo Module', mins: 90, section: 'section-4' },
          ],
          [{ desc: 'Test basic module functionality from JS on both platforms', mins: 60, section: 'section-4' }],
          [{ desc: 'Debug any issues, review Codegen output', mins: 45, section: 'section-4' }],
        ]),
      },
      {
        id: 'week-6',
        weekNumber: 6,
        title: 'Production-Quality Module',
        theme: 'Events, error handling, typed API, documentation',
        days: makeDays('w6', [
          [
            { desc: 'Read Emitting Events from Native Modules docs', mins: 45, section: 'section-4' },
            { desc: 'Add event emitter to your module (both platforms)', mins: 60, section: 'section-4' },
          ],
          [
            { desc: 'Read Swift in Native Modules documentation', mins: 45, section: 'section-4' },
            { desc: 'Refactor iOS side to use Swift adapters', mins: 45, section: 'section-4' },
          ],
          [
            { desc: 'Add proper error handling and typed return values', mins: 60, section: 'section-4' },
            { desc: 'Read Advanced Topics for Native Modules', mins: 30, section: 'section-4' },
          ],
          [
            { desc: 'Write typed JS API wrapper with proper types', mins: 60, section: 'section-4' },
          ],
          [
            { desc: 'Create example app demonstrating all module features', mins: 60, section: 'section-4' },
            { desc: 'Write README documentation', mins: 30, section: 'section-4' },
          ],
          [{ desc: 'Test edge cases and error paths', mins: 45, section: 'section-4' }],
          [{ desc: 'Final review and cleanup of module repo', mins: 30, section: 'section-4' }],
        ]),
      },
    ],
    deliverables: [
      {
        id: 'block-3-d1',
        title: 'Turbo Module Repository',
        description: 'A library-quality Turbo Module repo with README, typed API, and example app. Works on both iOS and Android.',
        type: 'code',
      },
    ],
  },
  {
    id: 'block-4',
    blockNumber: 4,
    title: 'Weeks 7-8: Swift/Kotlin Deepening',
    weeks: [
      {
        id: 'week-7',
        weekNumber: 7,
        title: 'iOS/Swift Refinement',
        theme: 'Cleaner Swift, better patterns, error mapping',
        days: makeDays('w7', [
          [
            { desc: 'Review iOS module code for Swift improvements', mins: 45, section: 'section-1' },
            { desc: 'Study Swift error handling best practices', mins: 45, section: 'section-1' },
          ],
          [
            { desc: 'Refactor iOS side with proper Swift patterns', mins: 90, section: 'section-1' },
          ],
          [
            { desc: 'Add cancellation handling and lifecycle safety', mins: 60, section: 'section-1' },
            { desc: 'Improve error mapping from native to JS', mins: 45, section: 'section-1' },
          ],
          [
            { desc: 'Study Foundation APIs commonly exposed to RN', mins: 60, section: 'section-1' },
          ],
          [
            { desc: 'Test improved iOS module thoroughly', mins: 45, section: 'section-1' },
            { desc: 'Document iOS-specific patterns learned', mins: 30, section: 'section-1' },
          ],
          [{ desc: 'Review and polish Swift code', mins: 45, section: 'section-1' }],
          [{ desc: 'Rest / catch up on any missed objectives', mins: 0 }],
        ]),
      },
      {
        id: 'week-8',
        weekNumber: 8,
        title: 'Android/Kotlin Refinement',
        theme: 'Cleaner Kotlin, coroutines/Flow, lifecycle safety',
        days: makeDays('w8', [
          [
            { desc: 'Review Android module code for Kotlin improvements', mins: 45, section: 'section-2' },
            { desc: 'Study Kotlin coroutine patterns for native modules', mins: 45, section: 'section-2' },
          ],
          [
            { desc: 'Refactor Android side with coroutines/Flow where appropriate', mins: 90, section: 'section-2' },
          ],
          [
            { desc: 'Add cancellation handling and lifecycle safety', mins: 60, section: 'section-2' },
            { desc: 'Improve error mapping from native to JS', mins: 45, section: 'section-2' },
          ],
          [
            { desc: 'Study ProGuard/R8 rules for native modules', mins: 45, section: 'section-2' },
            { desc: 'Test with release builds on Android', mins: 30, section: 'section-2' },
          ],
          [
            { desc: 'Compare iOS and Android implementations side by side', mins: 45, section: 'section-4' },
            { desc: 'Document API design improvements', mins: 30, section: 'section-4' },
          ],
          [{ desc: 'Final testing on both platforms', mins: 60, section: 'section-4' }],
          [{ desc: 'Write retrospective on native code quality improvements', mins: 30, section: 'section-4' }],
        ]),
      },
    ],
    deliverables: [
      {
        id: 'block-4-d1',
        title: 'Improved Module (v2)',
        description: 'A second iteration of the module with better API design, error mapping, cancellation, and native ergonomics on both platforms.',
        type: 'code',
      },
    ],
  },
  {
    id: 'block-5',
    blockNumber: 5,
    title: 'Weeks 9-10: Fabric + Shared C++',
    weeks: [
      {
        id: 'week-9',
        weekNumber: 9,
        title: 'Fabric Native Component',
        theme: 'Custom native UI component on both platforms',
        days: makeDays('w9', [
          [
            { desc: 'Read Fabric Native Components introduction', mins: 60, section: 'section-4' },
            { desc: 'Read Fabric Native Components iOS docs', mins: 45, section: 'section-4' },
          ],
          [
            { desc: 'Read Fabric Native Components Android docs', mins: 45, section: 'section-4' },
            { desc: 'Plan your Fabric component (e.g., custom chart or map)', mins: 30, section: 'section-4' },
          ],
          [
            { desc: 'Write component spec and run Codegen', mins: 45, section: 'section-4' },
            { desc: 'Implement iOS native view', mins: 60, section: 'section-4' },
          ],
          [
            { desc: 'Implement Android native view', mins: 90, section: 'section-4' },
          ],
          [
            { desc: 'Read Native Commands docs', mins: 30, section: 'section-4' },
            { desc: 'Add native commands to your component', mins: 45, section: 'section-4' },
          ],
          [{ desc: 'Test component on both platforms, fix issues', mins: 60, section: 'section-4' }],
          [{ desc: 'Document the Fabric component implementation', mins: 30, section: 'section-4' }],
        ]),
      },
      {
        id: 'week-10',
        weekNumber: 10,
        title: 'Shared C++ Module',
        theme: 'Cross-platform C++ logic, custom types',
        days: makeDays('w10', [
          [
            { desc: 'Read Cross-Platform Native Modules (C++) docs', mins: 60, section: 'section-4' },
            { desc: 'Read Advanced Custom C++ Types docs', mins: 45, section: 'section-4' },
          ],
          [
            { desc: 'Plan a C++ module (e.g., data processing, algorithms)', mins: 30, section: 'section-4' },
            { desc: 'Set up C++ module structure with Codegen spec', mins: 45, section: 'section-4' },
          ],
          [
            { desc: 'Implement core C++ logic', mins: 90, section: 'section-4' },
          ],
          [
            { desc: 'Implement custom C++ types if applicable', mins: 60, section: 'section-4' },
            { desc: 'Build and test on iOS', mins: 30, section: 'section-4' },
          ],
          [
            { desc: 'Build and test on Android', mins: 45, section: 'section-4' },
            { desc: 'Compare C++ approach vs platform-specific approach', mins: 30, section: 'section-4' },
          ],
          [{ desc: 'Polish and document the C++ module', mins: 45, section: 'section-4' }],
          [{ desc: 'Reflect: when is shared C++ worth the complexity?', mins: 30, section: 'section-4' }],
        ]),
      },
    ],
    deliverables: [
      {
        id: 'block-5-d1',
        title: 'Fabric Native Component',
        description: 'A small Fabric Native Component working on both iOS and Android with props and native commands.',
        type: 'code',
      },
      {
        id: 'block-5-d2',
        title: 'Shared C++ Module',
        description: 'A pure C++ Turbo Module proof of concept with shared logic across platforms.',
        type: 'code',
      },
    ],
  },
  {
    id: 'block-6',
    blockNumber: 6,
    title: 'Weeks 11-12: Nitro / JSI Specialization',
    weeks: [
      {
        id: 'week-11',
        weekNumber: 11,
        title: 'Nitro Module Development',
        theme: 'Nitro concepts, Hybrid Objects, building a module',
        days: makeDays('w11', [
          [
            { desc: 'Read What is Nitro and Nitro Modules concept', mins: 60, section: 'section-5' },
            { desc: 'Read Comparison with other frameworks', mins: 30, section: 'section-5' },
          ],
          [
            { desc: 'Read How to Build a Nitro Module', mins: 60, section: 'section-5' },
            { desc: 'Read Entry Point documentation', mins: 30, section: 'section-5' },
          ],
          [
            { desc: 'Set up Nitro development environment', mins: 30, section: 'section-5' },
            { desc: 'Start building a small Nitro Module', mins: 60, section: 'section-5' },
          ],
          [
            { desc: 'Continue Nitro Module: implement Hybrid Objects', mins: 90, section: 'section-5' },
          ],
          [
            { desc: 'Test Nitro Module on both platforms', mins: 60, section: 'section-5' },
          ],
          [{ desc: 'Read Awesome Nitro Modules for inspiration', mins: 30, section: 'section-5' }],
          [{ desc: 'Polish Nitro Module implementation', mins: 45, section: 'section-5' }],
        ]),
      },
      {
        id: 'week-12',
        weekNumber: 12,
        title: 'Turbo vs Nitro Comparison',
        theme: 'Advanced JSI, comparison, final evaluation',
        days: makeDays('w12', [
          [
            { desc: 'Read raw jsi::Value / jsi::Runtime docs', mins: 45, section: 'section-5' },
            { desc: 'Read Custom Types and JSIConverter docs', mins: 45, section: 'section-5' },
          ],
          [
            { desc: 'Implement the same use-case with Turbo (if not done already)', mins: 90, section: 'section-5' },
          ],
          [
            { desc: 'Compare implementations: developer experience', mins: 45, section: 'section-5' },
            { desc: 'Compare implementations: code complexity', mins: 30, section: 'section-5' },
          ],
          [
            { desc: 'Compare implementations: performance (if measurable)', mins: 45, section: 'section-5' },
            { desc: 'Evaluate: when is Nitro worth it for your apps/libs?', mins: 45, section: 'section-5' },
          ],
          [
            { desc: 'Write comparison document: Turbo vs Nitro', mins: 90, section: 'section-5' },
          ],
          [{ desc: 'Review all completion criteria from Section 11', mins: 45, section: 'section-11' }],
          [{ desc: 'Final self-assessment and next steps planning', mins: 60, section: 'section-11' }],
        ]),
      },
    ],
    deliverables: [
      {
        id: 'block-6-d1',
        title: 'Nitro Module',
        description: 'A working Nitro Module demonstrating Hybrid Objects and Nitrogen code generation.',
        type: 'code',
      },
      {
        id: 'block-6-d2',
        title: 'Turbo vs Nitro Comparison',
        description: 'A written comparison of Turbo vs Nitro for your use-cases, covering DX, complexity, and performance.',
        type: 'document',
      },
    ],
  },
];
