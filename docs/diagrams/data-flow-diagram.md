# Data Flow Diagram

## Figure 2: FEDRAL.AI Data Flow Diagram

```
┌──────────────────────────────────────────────────────────────────────────────────────┐
│                         FEDRAL LEARNING WORKFLOW                                    │
└──────────────────────────────────────────────────────────────────────────────────────┘

                           ┌──────────────────────────┐
                           │   1. EXPERIMENT SETUP   │
                           │   Admin creates config  │
                           │   - Rounds, Privacy ε   │
                           │   - Participants        │
                           └────────────┬────────────┘
                                        │
                                        ▼
┌──────────────────────────────────────────────────────────────────────────────────────┐
│                              ROUND ITERATION (1 to N)                                │
├──────────────────────────────────────────────────────────────────────────────────────┤
│                                                                                      │
│   ┌─────────────────────────────────────────────────────────────────────────────┐   │
│   │                     STEP 1: BROADCAST GLOBAL MODEL                        │   │
│   │  ┌─────────────┐     ┌─────────────┐     ┌─────────────┐                   │   │
│   │  │   Server    │────▶│  Hospital A │     │  Hospital B │     Hospital C   │   │
│   │  │ (Global     │     │  (Receives  │     │  (Receives  │     (Receives    │   │
│   │  │  Model)     │     │   Model)    │     │   Model)    │      Model)      │   │
│   │  └─────────────┘     └─────────────┘     └─────────────┘     └───────────┘   │
│   └─────────────────────────────────────────────────────────────────────────────┘   │
│                                        │                                             │
│                                        ▼                                             │
│   ┌─────────────────────────────────────────────────────────────────────────────┐   │
│   │                     STEP 2: LOCAL TRAINING                                  │   │
│   │                                                                              │   │
│   │   Hospital A              Hospital B               Hospital C            │   │
│   │   ┌─────────────┐        ┌─────────────┐        ┌─────────────┐           │   │
│   │   │ Local Data  │        │ Local Data  │        │ Local Data  │           │   │
│   │   │ (CSV File)  │        │ (CSV File)  │        │ (CSV File)  │           │   │
│   │   └──────┬──────┘        └──────┬──────┘        └──────┬──────┘           │   │
│   │          │                     │                     │                    │   │
│   │          ▼                     ▼                     ▼                    │   │
│   │   ┌─────────────┐        ┌─────────────┐        ┌─────────────┐           │   │
│   │   │   Model     │        │   Model     │        │   Model     │           │   │
│   │   │  Training   │        │  Training   │        │  Training   │           │   │
│   │   │  (PyTorch)  │        │  (PyTorch)  │        │  (PyTorch)  │           │   │
│   │   └──────┬──────┘        └──────┬──────┘        └──────┬──────┘           │   │
│   │          │                     │                     │                    │   │
│   │          ▼                     ▼                     ▼                    │   │
│   │   ┌─────────────┐        ┌─────────────┐        ┌─────────────┐           │   │
│   │   │ Local Model │        │ Local Model │        │ Local Model │           │   │
│   │   │   Update    │        │   Update    │        │   Update    │           │   │
│   │   └──────┬──────┘        └──────┬──────┘        └──────┬──────┘           │   │
│   └──────────────────────────────────┼─────────────────────────────────────────┘   │
│                                      │                                              │
│                                      ▼                                              │
│   ┌─────────────────────────────────────────────────────────────────────────────┐   │
│   │                     STEP 3: DIFFERENTIAL PRIVITY                           │   │
│   │                                                                              │   │
│   │   Hospital A              Hospital B               Hospital C            │   │
│   │   ┌─────────────┐        ┌─────────────┐        ┌─────────────┐           │   │
│   │   │   Apply     │        │   Apply     │        │   Apply     │           │   │
│   │   │   Laplace   │        │   Laplace   │        │   Laplace   │           │   │
│   │   │   Noise     │        │   Noise     │        │   Noise     │           │   │
│   │   │   (ε=2.0)   │        │   (ε=2.0)   │        │   (ε=2.0)   │           │   │
│   │   └──────┬──────┘        └──────┬──────┘        └──────┬──────┘           │   │
│   │          │                     │                     │                    │   │
│   │          ▼                     ▼                     ▼                    │   │
│   │   ┌─────────────┐        ┌─────────────┐        ┌─────────────┐           │   │
│   │   │  Noised     │        │  Noised     │        │  Noised     │           │   │
│   │   │  Weight     │        │  Weight     │        │  Weight     │           │   │
│   │   │  Updates    │        │  Updates    │        │  Updates    │           │   │
│   │   └──────┬──────┘        └──────┬──────┘        └──────┬──────┘           │   │
│   └──────────────────────────────────┼─────────────────────────────────────────┘   │
│                                      │                                              │
│                                      ▼                                              │
│   ┌─────────────────────────────────────────────────────────────────────────────┐   │
│   │                     STEP 4: CONTRIBUTION SUBMISSION                       │   │
│   │  ┌─────────────┐     ┌─────────────┐     ┌─────────────┐                   │   │
│   │  │ Hospital A  │────▶│   Server    │◀────│ Hospital B  │     Hospital C   │   │
│   │  │ (Noised     │     │  (Collect   │     │ (Noised     │     (Noised      │   │
│   │  │  Updates)   │     │  Updates)   │     │  Updates)   │      Updates)    │   │
│   │  └─────────────┘     └─────────────┘     └─────────────┘     └───────────┘   │
│   └─────────────────────────────────────────────────────────────────────────────┘   │
│                                      │                                              │
│                                      ▼                                              │
│   ┌─────────────────────────────────────────────────────────────────────────────┐   │
│   │                     STEP 5: AGGREGATION                                    │   │
│   │                                                                              │   │
│   │                        ┌─────────────────────┐                             │   │
│   │                        │    Server          │                             │   │
│   │                        │  ┌─────────────┐  │                             │   │
│   │                        │  │  Algorithm   │  │                             │   │
│   │                        │  │  Selection:  │  │                             │   │
│   │                        │  │  • FedAvg    │  │                             │   │
│   │                        │  │  • CWMed     │  │                             │   │
│   │                        │  │  • TrMean    │  │                             │   │
│   │                        │  └─────────────┘  │                             │   │
│   │                        │        │          │                             │   │
│   │                        │        ▼          │                             │   │
│   │                        │  ┌─────────────┐  │                             │   │
│   │                        │  │  Global     │  │                             │   │
│   │                        │  │  Model      │  │                             │   │
│   │                        │  │  Updated    │  │                             │   │
│   │                        │  └─────────────┘  │                             │   │
│   │                        └─────────────────────┘                             │   │
│   └─────────────────────────────────────────────────────────────────────────────┘   │
│                                      │                                              │
│                                      │ (Repeat for next round)                     │
│                                      │                                              │
└──────────────────────────────────────┴──────────────────────────────────────────────┘
                                        │
                                        ▼
┌──────────────────────────────────────────────────────────────────────────────────────┐
│                           EXPERIMENT COMPLETED                                      │
├──────────────────────────────────────────────────────────────────────────────────────┤
│                                                                                      │
│   ┌─────────────────────────────────────────────────────────────────────────────┐   │
│   │                     FINAL GLOBAL MODEL DELIVERY                           │   │
│   │  ┌─────────────┐     ┌─────────────┐     ┌─────────────┐                   │   │
│   │  │   Server    │────▶│  Hospital A │     │  Hospital B │     Hospital C   │   │
│   │  │ (Final      │     │  (Receives  │     │  (Receives  │     (Receives    │   │
│   │  │  Global     │     │   Final      │     │   Final      │      Final      │   │
│   │  │  Model)     │     │   Model)     │     │   Model)     │      Model)      │   │
│   │  └─────────────┘     └─────────────┘     └─────────────┘     └───────────┘   │
│   └─────────────────────────────────────────────────────────────────────────────┘   │
│                                                                                      │
│   ┌─────────────────────────────────────────────────────────────────────────────┐   │
│   │                        RESULTS & METRICS                                   │   │
│   │  • Accuracy: 95.6% (ε=5.0)                                                   │   │
│   │  • AUC: 0.95                                                                 │   │
│   │  • Privacy Budget: Consumed ε=2.0 across 10 rounds                         │   │
│   └─────────────────────────────────────────────────────────────────────────────┘   │
└──────────────────────────────────────────────────────────────────────────────────────┘

KEY:
────▶ Data Flow
```

## Data Flow Description

The federated learning workflow proceeds through the following stages:

1. **Experiment Setup**: Admin configures experiment parameters including number of rounds, privacy budget (epsilon), and aggregation algorithm

2. **Model Broadcast**: Server distributes current global model weights to all participating hospitals

3. **Local Training**: Each hospital trains a local model on their private data using PyTorch

4. **Differential Privacy**: Laplace noise is applied to model updates before transmission

5. **Contribution Submission**: Privacy-protected weight updates are sent to the server

6. **Aggregation**: Server combines updates using FedAvg, Coordinate Median, or Trimmed Mean

7. **Iteration**: Process repeats for configured number of rounds

8. **Completion**: Final global model is distributed to all participants