from graphviz import Digraph

# Architecture Diagram
dot = Digraph(comment='FEDRAL.AI System Architecture')
dot.attr(rankdir='TB', size='12,16')
dot.attr('node', shape='box', style='rounded,filled', fontname='Arial')

# Presentation Layer
with dot.subgraph(name='cluster_presentation') as s:
    s.attr(label='Presentation Layer - Admin Dashboard', color='lightblue2')
    s.node('Dashboard', 'Dashboard\n(React)', fillcolor='lightblue')
    s.node('Experiments', 'Experiments\nPage', fillcolor='lightblue')
    s.node('Clients', 'Clients\nPage', fillcolor='lightblue')
    s.node('Compliance', 'Compliance\nPage', fillcolor='lightblue')

# Application Layer
with dot.subgraph(name='cluster_application') as s:
    s.attr(label='Application Layer - Backend Server (FastAPI)', color='lightgreen2')
    s.node('API', 'REST API\nEndpoints', fillcolor='lightgreen')
    s.node('FL_Service', 'Federated\nLearning\nService', fillcolor='lightgreen')
    s.node('Aggregator', 'Aggregation\nService', fillcolor='lightgreen')
    s.node('Privacy', 'Differential\nPrivacy', fillcolor='lightgreen')

# Data Layer
with dot.subgraph(name='cluster_data') as s:
    s.attr(label='Data Layer', color='lightyellow2')
    s.node('SQLite', 'SQLite\nDatabase', fillcolor='lightyellow')
    s.node('Models', 'Model\nArtifacts', fillcolor='lightyellow')
    s.node('Audit', 'Audit\nLogs', fillcolor='lightyellow')

# Client Layer
with dot.subgraph(name='cluster_client') as s:
    s.attr(label='Client Layer - Desktop Agent', color='lightgray2')
    s.node('DataLoader', 'Data\nLoader', fillcolor='lightgray')
    s.node('Trainer', 'Local\nTraining\n(PyTorch)', fillcolor='lightgray')
    s.node('PrivacyClient', 'Differential\nPrivacy', fillcolor='lightgray')

# External
dot.node('Hospital', 'Hospital\nSystem', shape='ellipse', fillcolor='lightpink')

# Connections
dot.edge('Dashboard', 'API')
dot.edge('Experiments', 'API')
dot.edge('Clients', 'API')
dot.edge('Compliance', 'API')

dot.edge('API', 'FL_Service')
dot.edge('API', 'Aggregator')
dot.edge('API', 'Privacy')

dot.edge('FL_Service', 'SQLite')
dot.edge('Aggregator', 'SQLite')
dot.edge('FL_Service', 'Models')
dot.edge('Aggregator', 'Models')
dot.edge('API', 'Audit')

dot.edge('DataLoader', 'Trainer')
dot.edge('Trainer', 'PrivacyClient')
dot.edge('PrivacyClient', 'API')

dot.edge('Hospital', 'DataLoader')
dot.edge('PrivacyClient', 'Hospital')

dot.render('E:/Sem4/Fedral_Project/docs/diagrams/architecture-diagram', format='png', cleanup=True)
print("Architecture diagram generated!")