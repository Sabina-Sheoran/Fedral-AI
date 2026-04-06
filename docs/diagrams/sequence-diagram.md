# Sequence Diagram

## Figure 3: Federated Learning Sequence Diagram

```
┌─────────────────────────────────────────────────────────────────────────────────────────────┐
│                              FEDRAL LEARNING SEQUENCE DIAGRAM                              │
└─────────────────────────────────────────────────────────────────────────────────────────────┘

ACTOR    │              ACTION                           │         TIME
─────────┼─────────────────────────────────────────────────┼────────────────────────
         │                                                 │
Admin    │                                                 │
    ┌────┴────┐                                           │
    │ Create │                                           │
    │Experiment                                           │
    └────┬────┘                                           │
         │ POST /api/experiments                          │
         │───────────────────────────────────────────────▶│
         │                                                │ Server
         │                                                │ Creates
         │ 201 Created                                    │ Experiment
         │◀───────────────────────────────────────────────┤ Record
         │                                                │
Server   │                                                │
    ┌────┴────┐ Broadcast Global Model (Round 1)          │
    │ Start  │◀──────────────────────────────────────────┤
    │Round 1 │                                           │
    └────┬────┘                                           │
         │ GET /api/experiments/{id}/model                │
         │───────────────────────────────────────────────▶│
         │ {model_weights: [...]}                         │
         │◀───────────────────────────────────────────────┤
         │                                                │
         │              Hospital A                        │
    ┌────┴────┐ Receive Global Model                     │
    │ Receive│◀──────────────────────────────────────────┤
    └────┬────┘                                           │
         │ Load Model & Data                              │
         │──────────────────────────────────────────────▶│ Local Training
         │                                                │ (PyTorch)
         │                                                │ 5 epochs
         │                                                │
         │ Apply Differential Privacy                     │
         │ epsilon = 2.0                                  │
         │ Laplace(sensitivity/epsilon)                   │
         │                                                │
         │ POST /api/contributions                        │
         │ {weights: [...], samples: 100, epsilon: 2.0}   │
         │───────────────────────────────────────────────▶│
         │ 200 OK                                         │
         │◀───────────────────────────────────────────────┤
         │                                                │
         │              Hospital B                        │
    ┌────┴────┐ Receive Global Model                     │
    │ Receive│◀──────────────────────────────────────────┤
    └────┬────┘                                           │
         │ Load Model & Data                              │
         │──────────────────────────────────────────────▶│ Local Training
         │                                                │ (PyTorch)
         │                                                │ 5 epochs
         │                                                │
         │ Apply Differential Privacy                     │
         │ epsilon = 2.0                                  │
         │                                                │
         │ POST /api/contributions                        │
         │───────────────────────────────────────────────▶│
         │ 200 OK                                         │
         │◀───────────────────────────────────────────────┤
         │                                                │
         │              Hospital C                        │
    ┌────┴────┐ Receive Global Model                     │
    │ Receive│◀──────────────────────────────────────────┤
    └────┬────┘                                           │
         │ Load Model & Data                              │
         │──────────────────────────────────────────────▶│ Local Training
         │                                                │ (PyTorch)
         │                                                │ 5 epochs
         │                                                │
         │ Apply Differential Privacy                     │
         │ epsilon = 2.0                                  │
         │                                                │
         │ POST /api/contributions                        │
         │───────────────────────────────────────────────▶│
         │ 200 OK                                         │
         │◀───────────────────────────────────────────────┤
         │                                                │
Server   │                                                │
    ┌────┴────┐ Aggregate (FedAvg)                         │
    │Aggregate│ Weight A * 100/300 + Weight B * 100/300   │
    └────┬────┘ + Weight C * 100/300                      │
         │                                                │
         │ Update Global Model                            │
         │                                                │
         │ GET /api/experiments/{id}/metrics              │
         │◀───────────────────────────────────────────────│
         │ {accuracy: 0.82, round: 1}                     │
         │                                                │
         │ Check: round < total_rounds?                   │
         │ If YES: GOTO "Broadcast Global Model (Round 2)"│
         │ If NO:  GOTO "Experiment Complete"             │
         │                                                │
         │              ROUND 2-10 REPEAT                  │
         │                                                │
         │              ...                               │
         │                                                │
    ┌────┴────┐ Experiment Complete                        │
    │Complete│                                            │
    └────┬────┘                                           │
         │ POST /api/experiments/{id}/metrics             │
         │ {status: "completed", accuracy: 0.956}         │
         │──────────────────────────────────────────────▶│
         │                                                │
         │ Deliver Final Model                            │
         │ GET /api/experiments/{id}/model               │
         │───────────────────────────────────────────────▶│
         │ {model_version: "2.0", accuracy: 0.956}        │
         │◀───────────────────────────────────────────────┤
         │                                                │
Admin    │                                                │
    ┌────┴────┐ View Results                               │
    │ Dashboard│◀─────────────────────────────────────────┤
    └─────────┘                                           │
         │                                                │
         │                                              END

LEGEND:
───────▶ API Call / Message
═══════▶ Data Transfer
```

## Sequence Description

1. **Experiment Creation**: Admin creates federated experiment via REST API
2. **Round Initialization**: Server broadcasts current global model to all hospitals
3. **Local Training**: Each hospital trains locally on private data
4. **Privacy Application**: Laplace noise added to weight updates
5. **Contribution Submission**: Hospitals send privacy-protected updates to server
6. **Aggregation**: Server combines updates using configured algorithm
7. **Iteration**: Process repeats for configured number of rounds
8. **Completion**: Final model delivered to all participants