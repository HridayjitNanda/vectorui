# Component Hierarchy (Scaffold Only)

No implementation yet.

Routes:
- / -> entry/landing route
- /projects/new -> goal creation flow
- /projects/[id] -> roadmap dashboard

Placeholder components:
- GoalInput
- AIChat
- RoadmapCanvas
- TaskCard
- MilestoneCard
- RecommendationPanel

Suggested hierarchy:
- /projects/new
  - GoalInput
  - AIChat
- /projects/[id]
  - RoadmapCanvas
  - TaskCard
  - MilestoneCard
  - RecommendationPanel
