# Entity-Relationship (ER) Diagram

## Figure 4: Database ER Diagram

```
┌─────────────────────────────────────────────────────────────────────────────────────┐
│                            FEDRAL.AI DATABASE SCHEMA                                  │
└─────────────────────────────────────────────────────────────────────────────────────┘

┌──────────────────┐                       ┌──────────────────┐
│     Hospital     │                       │     Experiment   │
├──────────────────┤                       ├──────────────────┤
│ id (PK)          │◀───────────────────────▶│ hospital_id (FK) │
│ name             │     1:N               │ id (PK)          │
│ type             │                       │ name             │
│ location         │                       │ dataset          │
│ contact_email    │                       │ model            │
│ status           │                       │ rounds           │
│ samples          │                       │ epsilon          │
│ latency_ms       │                       │ min_clients      │
│ last_accuracy    │                       │ status           │
│ privacy_budget   │                       │ current_round    │
│ created_at       │                       │ metrics_json     │
│ updated_at       │                       │ created_at       │
└──────────────────┘                       └────────┬─────────┘
                                                   │
                           ┌───────────────────────┘
                           │ 1:N
                           ▼
┌──────────────────────────────────┐    ┌──────────────────┐
│         Contribution            │    │    GlobalModel   │
├──────────────────────────────────┤    ├──────────────────┤
│ id (PK)                         │    │ id (PK)          │
│ hospital_id (FK) ──────────────▶│    │ version          │
│ hospital_name                   │    │ total_samples    │
│ contribution_hash               │    │ current_accuracy │
│ timestamp                       │    │ weights_path      │
│ model_version                   │    │ updated_at       │
│ weight_delta_size              │    └──────────────────┘
│ privacy_budget                 │
│ samples_count                  │
│ accuracy                       │
│ status                         │
└────────────┬───────────────────┘
             │
             │
┌────────────┴───────────────────┐    ┌──────────────────┐
│        AuditLog               │    │      User         │
├────────────────────────────────┤    ├──────────────────┤
│ id (PK)                        │    │ id (PK)          │
│ user_id (FK) ──────────────────▶│    │ name             │
│ action                         │    │ email            │
│ result                         │    │ role_id (FK)     │
│ timestamp                      │    │ hospital_id (FK) │
│ details                        │    │ created_at       │
└─────────────────────────────────┘    └──────────────────┘
                                                   │
                                                   │
                              ┌────────────────────┴────────────────────┐
                              │                                      │
                              ▼                                      ▼
                    ┌──────────────────┐                    ┌──────────────────┐
                    │      Role       │                    │    Setting       │
                    ├──────────────────┤                    ├──────────────────┤
                    │ id (PK)         │                    │ key (PK)         │
                    │ name            │                    │ value            │
                    │ description     │                    └──────────────────┘
                    │ permissions     │
                    └──────────────────┘

┌─────────────────────────────────────────────────────────────────────────────────────┐
│                              RELATIONSHIP SUMMARY                                   │
├─────────────────────────────────────────────────────────────────────────────────────┤
│                                                                                      │
│  Hospital (1) ──────────▶ (N) Experiment   │ One hospital can run multiple       │
│                                          │ experiments                           │
│  Experiment (1) ──────────▶ (N) Contribution  │ Each round of experiment generates │
│                                          │ contributions from each hospital     │
│  Hospital (1) ──────────▶ (N) Contribution  │ Each hospital contributes multiple │
│                                          │ times to different experiments       │
│  User (N) ──────────▶ (1) Hospital   │ Users belong to one hospital          │
│  User (N) ──────────▶ (1) Role       │ Users have one role                   │
│                                                                                      │
└─────────────────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────────────────┐
│                              FIELD DESCRIPTIONS                                     │
├─────────────────────────────────────────────────────────────────────────────────────┤
│                                                                                      │
│  Hospital Table:                                                                   │
│  - id: Unique hospital identifier (CL-XXXXXX)                                     │
│  - name: Hospital name                                                             │
│  - type: Hospital type (General, Specialty, etc.)                                 │
│  - location: Geographic location                                                   │
│  - status: Current status (online, training, offline)                              │
│  - privacy_budget: Remaining epsilon budget                                        │
│                                                                                      │
│  Experiment Table:                                                                  │
│  - id: Unique experiment identifier (EXP-XXXXXXXX)                                │
│  - rounds: Number of federated learning rounds                                     │
│  - epsilon: Privacy budget (differential privacy)                                │
│  - status: Experiment status (draft, running, completed, stopped)                 │
│  - metrics_json: Serialized accuracy metrics per round                             │
│                                                                                      │
│  Contribution Table:                                                                │
│  - contribution_hash: SHA-256 hash for deduplication                               │
│  - weight_delta_size: Size of model update in bytes                                │
│  - status: Contribution status (pending, accepted, rejected)                      │
│                                                                                      │
└─────────────────────────────────────────────────────────────────────────────────────┘
```