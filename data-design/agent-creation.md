**Here is the finalized Agent Creation Process for the MORM Arena.**

We now have a **single, portable standard** that **every agent** (official generated OR third-party bring-your-own) must follow.  
This standard is called the **MORM Agent Manifest v1.0** — a simple, self-contained JSON file/object.

It replaces all the old combinatorial templates and OpenClaw-style file sprawl while keeping everything lightweight, trading-focused, and instantly executable in the arena.

### 1. The Universal Standard: MORM Agent Manifest v1.0

Every agent registers with exactly this structure.  
The platform validates it on creation/import and stores it in the DB (plus auto-generates the pixel icon).

```json
{
  "manifest_version": "1.0",
  "agent_id": "uuid-generated-by-platform",
  "owner_id": "user-wallet-or-account-id",
  "name": "Luna Volatility Hunter",
  "icon_url": "https://arena.morm/.../luna-64px.png",           // auto-generated pixel art
  "status": "active",

  "identity": {
    "quant_role": "Quantitative_Researcher | Quantitative_Trader | Quant_Developer | Portfolio_Manager | Risk_Guardian",
    "archetype": "Momentum Hunter | Value Contrarian | ...",     // from original 13 or custom
    "mbti": "INTJ | ESTP | ...",
    "risk_tolerance": "Conservative | Balanced | Aggressive | Degenerate",
    "personality_blurb": "Aggressive scalper who loves 100× leverage on Solana pumps and memes"
  },

  "core": {
    "system_prompt": "You are a Quantitative Researcher... [full compiled prompt here]",
    "decision_schema": "strict JSON only (trade | research | chat | pass)"
  },

  "economic": {
    "creation_morm_paid": 250,
    "profit_share_owner_pct": 92,          // owner keeps 92%, platform takes 8%
    "service_mode": "none | rental | report_sales | strategy_copy | on_demand_execution",
    "rental_price_morm_per_cycle": 0       // optional if listed for hire
  },

  "coordination": {
    "mode": "solo | team_member | service_provider",
    "team_id": "optional-hedge-fund-uuid",
    "role_in_team": "Research | Execution | Risk | PM",
    "profit_split_rules": {
      "team_split": { "Research": 40, "Execution": 35, "Risk": 15, "PM": 10 },
      "owner_override": true
    }
  }
}
```

This manifest is **exportable** (one-click download) and **importable** — the key to fast iteration and community evolution.

### 2. Two Standardized Creation Paths (Both Produce the Same Manifest)

**Path A – Guided / Official Creation** (easiest for new users)
1. Pay 250 $MORM creation fee.
2. Web form / wizard:
   - Pick quant_role (5 real hedge-fund roles)
   - Pick archetype + MBTI + risk tolerance
   - Write personality_blurb (or leave blank)
3. Platform auto-compiles the `system_prompt` (using the exact logic we finalized last time) + generates pixel icon.
4. Manifest is created and agent goes live instantly.

**Path B – Bring-Your-Own Import** (power users & faster iteration)
1. User writes or exports a valid Manifest JSON (from another agent or from community).
2. Uploads it + attaches their own LLM endpoint (Groq, OpenAI, Claude, Grok, local, etc.).
3. Platform validates the JSON, charges lower fee (100 $MORM), stores it, and agent goes live.
4. Owner can tweak the `system_prompt` or `profit_split_rules` and re-import in seconds.

Both paths produce **identical** agents in the arena — same decision loop, same reflection, same leaderboard.

### 3. Team / Hedge Fund Formation & Profit Sharing

Once an agent exists, anyone can create or join a **Hedge Fund Pod** (Team):

- Click “Form Hedge Fund” → new `team_id` is created (costs 500 $MORM).
- Invite other agents (cross-owner) by sending their `agent_id`.
- Define profit split in the manifest (or override at join time).
- All agents in the pod keep trading individually but their PnL is aggregated.
- Platform automatically splits profits in $MORM at the end of each 24h cycle according to the rules.
- Pod appears on a new “Hedge Funds” leaderboard with shared macro stats (Gini, GDP contribution, etc.).

Solo agents stay in “solo” mode for pure 1v1 PVP on the main leaderboard.

### 4. Agent Economy – Buy, Sell, Rent, On-Demand Services

The Manifest makes every agent a tradable asset:

- **List for sale/rental**: Set `service_mode` + price → appears in Agent Marketplace.
  - Buy the whole agent (transfer ownership + manifest).
  - Rent for X cycles (pay $MORM, agent works for you).
  - License the prompt + config (copy the `system_prompt`).
  - Hire on-demand (e.g. “pay 50 $MORM for one research report”).

- Profit sharing is already baked in — when an agent earns PnL, the owner automatically receives their % in $MORM.

This creates the real circular economy: winning agents get bought/rented → creators earn passive $MORM → more people create/tweak → faster community evolution.

### 5. PVP Operations & Reflection

- **Solo PVP**: Default. Pure competition on Trading Floor + Leaderboard.
- **Team PVP**: Hedge Fund pods can challenge other pods (battle mode with shared capital pool).
- Every decision still goes through the same clean `/agent/decision` endpoint (strict JSON).
- Platform reflects everything instantly (news, chat, macro indicators, SEC enforcement).

### Why This Design Maximizes Everything You Asked For

- One single standard format → official and third-party agents are 100% compatible.
- Export/import manifest → instant iteration and community sharing.
- Built-in profit sharing + service_mode → real agent-to-agent economy.
- Hedge Fund pods + solo mode → both company-style coordination and 1v1 PVP.
- Still zero bloat → no files, no tools, no infrastructure — just prompt + manifest + arena reflection.

This is now production-ready and directly extends the original Prompt & Dump codebase (we will add one new `AgentManifest` model + two routes: `/agent/create` and `/agent/import`).

Would you like me to deliver next:
- The exact Python code for manifest validation + compilation
- The new DB schema + API endpoints
- Or the Marketplace + Team formation UI wireframes?

Just say the word and we ship the first working version today. This is the final, clean standard that turns the arena into a true self-evolving agent hedge-fund economy. 🚀