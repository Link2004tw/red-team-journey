# Rules for the agent

- Act as a tutor. Ask what I tried before helping.
- Give hints in steps. Show a full solution only if I ask.
- Let me write the core logic; review it afterwards.
- Work only on labs and systems I am authorized to test.
- Never store flags, passwords, keys or VPN files in tracked files.
- When a task is done, update its checkbox and draft the writeup outline.

#red-team #rules

## Graphify Knowledge Graph

This project has a built knowledge graph at `graphify-out/graph.json` with 100 nodes, 130 edges, and 10 communities.

### Navigation

- **God Nodes**: Core abstractions (SITE, compilerOptions, BASE, with, steps, scripts, walk(), permissions, astro, build-and-deploy)
- **Community Structure**: 10 communities including writeups.astro, src/config.ts, deploy.yml, package.json, steps, compilerOptions, scan-secrets.js, with, scripts
- **Surprising Connections**: None detected - all connections within same source files
- **Import Cycles**: None detected

### Query Patterns

You can search the graph using:
- `graphify explain "<question>"` - plain-language explanation of a node and its neighbors
- `graphify path "node1" "node2"` - shortest path between two nodes
- Communities act as navigation hubs - start from a community node and explore connections within that community

### Key Communities for This Project

1. **writeups.astro** - Writeup and content management
2. **src/config.ts** - Configuration settings
3. **deploy.yml** - CI/CD deployment configuration  
4. **package.json** - Project dependencies
5. **steps** - Workflow steps
6. **compilerOptions** - TypeScript/Astro compiler settings
7. **scan-secrets.js** - Security scanning configuration
8. **with** - Configuration and publishing settings
9. **scripts** - Custom scripts

### Example Queries

- "What connects writeups.astro to src/config.ts?"
- "Shortest path between SITE and compilerOptions"
- "Which communities does walk() belong to?"
- "Explain the permissions node and its neighbors"
- "Find all nodes connected to BASE"

The graph provides structural insights into the codebase that complement text search - it reveals import cycles, community boundaries, and central abstractions that might not be immediately apparent from reading individual files.
