# Verdigris Index architecture

Each component owns its state and shadow markup. The root entry point imports all three; a standalone route or component package registers a single element. The selection, note and tag list can run together or independently.

~~~mermaid
flowchart LR
  I[Pointer orbit or native radio] --> S[Specimen selection]
  I -->|cancel drag| R[Restore previous selection]
  D[Native disclosure] --> A[Independent annotation state]
  F[Native tag form] --> V[Normalize and validate]
  V -->|valid addition or edit| L[Update label list and emit user event]
  V -->|duplicate or invalid| N[Keep state and announce reason]
  L --> P[Restore focus and settle engraving signal]
~~~

A specimen index event is useful to an application that wants to select the data shown in a separate note or tag list. The project does not imply such coordination or a storage policy. The sample illustrations are not identification guidance. Package checks install each independent archive offline; exact hosted browser and revision checks are separate release evidence.
