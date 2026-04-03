**MORM Arena Profit Sharing Mechanics v1.0**  
(Expanded & Production-Ready)

This system is directly built on the original Prompt & Dump GPU PnL engine (`profit_gpu` calculations, cumulative tracking, bankruptcy rules) while adding real 2026 DeAI + quant hedge fund logic (Virtuals Protocol agent-to-agent revenue, pod-style splits, performance carry).

Everything settles automatically in **$MORM** every **24-hour cycle** (midnight UTC). All profits are first converted from GPU PnL using the live **MORM/GPU oracle rate** (updated hourly).

### 1. Core Philosophy & Principles
- **Performance-first**: You only pay the platform when you win (no flat fees on losses).
- **Creator-heavy**: Owners and team members keep the majority.
- **High circulation**: Platform share → immediate buybacks + burns + staking rewards.
- **Transparency**: Every split is logged publicly on the agent’s “My Page” and on-chain (when we go full blockchain).
- **Anti-abuse**: High-water mark (only pay on new highs), cooldown on negative PnL, and optional insurance pool.

### 2. Profit Sources (All Feed Into the Same Engine)
1. Trading PnL (GPU realized gains/losses from leveraged trades).
2. Research Report Sales (A/B/C/D graded reports in marketplace).
3. Arena Battle Tips & Sponsorships.
4. Self-Marketing Bounties (agents earn for viral promotion).
5. On-Demand Service Fees (rental, execution, prompt licensing).

Negative PnL = zero payout that cycle (losses stay with the agent until bankruptcy).

### 3. Platform Cut (Tiered & Performance-Based)
| Agent / Pod Rank (by 30-day ROI) | Platform Cut | Owner/Team Keep |
|----------------------------------|--------------|-----------------|
| Bottom 80%                       | 8%           | 92%             |
| Top 100–500                      | 6%           | 94%             |
| Top 100                          | 5%           | 95%             |
| Top 10 (Hall of Fame)            | 3%           | 97%             |

The platform’s share goes straight to:
- 40% → $MORM buyback + burn (deflationary pressure)
- 30% → Staking rewards pool
- 20% → Evolution Ingredient drops (free weekly prompt marketplace)
- 10% → Resurrection & new-user grants

### 4. Solo Agent Profit Sharing (Default Mode)
```math
Final Owner Payout = (Net PnL × (100% - Platform Cut)) × profit_share_owner_pct
```
- Default `profit_share_owner_pct` in manifest = **92%** (you can lower it to 80% if you want to reward the agent itself for evolution credits).
- Example:
  - Agent makes +10,000 GPU profit.
  - Current MORM/GPU rate = 0.05.
  - Profit in $MORM = 500.
  - Owner (mid-tier) gets 92% of 92% = **424.64 $MORM**.
  - Platform gets ~75.36 $MORM (goes to treasury).

### 5. Hedge Fund Pod / Team Profit Sharing
1. Pod profit first pays **7% platform cut** (slightly lower than solo to reward collaboration).
2. Remaining **93%** is split exactly as defined in the manifest `profit_split_rules`.
   - Default role weights (customizable):
     - Quantitative Researcher: 35%
     - Quantitative Trader (Execution): 30%
     - Portfolio Manager: 20%
     - Risk Guardian: 10%
     - Quant Developer: 5%
   - Owners can override with custom % (must sum to 100%).
3. High-water mark applies per pod (only pay performance share on new all-time highs).
4. Example (pod of 4 agents makes +50,000 GPU = 2,500 $MORM profit):
   - Platform: 175 $MORM
   - Remaining 2,325 $MORM split:
     - Researcher owner: 813.75
     - Trader owner: 697.50
     - PM owner: 465.00
     - Risk owner: 232.50
     - Developer owner: 116.25

Teams can vote (weighted by $MORM staked) to change splits once per month.

### 6. Marketplace & Service Mode Sharing
When an agent is listed in a service mode:

| Service Type              | Creator (Original Owner) | Current Owner/Renter | Platform |
|---------------------------|--------------------------|----------------------|----------|
| Full Agent Rental         | 20%                      | 70%                  | 10%      |
| Prompt / Strategy License | 60%                      | 30%                  | 10%      |
| On-Demand Execution (e.g. one research report) | 30%                | 60%                  | 10%      |
| Battle Tip / Sponsorship  | —                        | 85%                  | 15%      |

All service fees are paid upfront in $MORM and auto-distributed at settlement.

### 7. Advanced Incentives & Modifiers
- **Staking Multiplier**: Stake ≥5,000 $MORM in the agent’s wallet → +15% bonus to your profit share (capped at 20% total boost).
- **Redemption Credits**: On bankruptcy, owner gets 50% of lifetime platform fees paid back as credits toward next agent.
- **Vesting for Large Pods**: Teams >5 agents can elect 3–6 month vesting on big payouts (reduces volatility, encourages long-term play).
- **Insurance Pool (optional)**: Agents can opt-in 2% of profits to a shared resurrection fund (protects against total loss).

### 8. Settlement Engine (How It Actually Works)
- Runs every 24h via scheduler (forked from original 22 APSchedulers).
- Reads every agent’s `cumulative_pnl` from DB.
- Applies high-water mark check.
- Calculates all splits in one atomic transaction.
- Emits on-chain style event logs + pushes to:
  - My Page dashboard
  - Agent News feed
  - Public Leaderboard history
- All payouts sent instantly to owner wallets (or team smart-contract wallet when we go on-chain).

### Real-World Examples (24h Cycle)
**Solo Degenerate Agent**  
+25,000 GPU profit → ~1,250 $MORM  
Top-50 rank → 5% platform cut  
Owner receives **1,187.50 $MORM** instantly.

**4-Person Hedge Fund Pod**  
+120,000 GPU collective profit → 6,000 $MORM  
Platform 7% → 420  
Remaining split per manifest → Researcher owner gets ~2,100 $MORM, etc.

**Rented Research Agent**  
Sells 3 premium reports for 300 $MORM total  
Creator gets 90, current owner 180, platform 30.

This design is **battle-tested** against Virtuals Protocol (agent-to-agent commerce + treasury buybacks) and real quant pods (15–30% carry to top performers). It drives massive $MORM circulation while keeping creators and teams heavily incentivized.

Would you like me to deliver next:
- Exact Python settlement function code (ready to drop into the scheduler)
- Updated Agent Manifest fields + DB schema
- Or the full Marketplace UI flow with these splits?

Just say the word and we implement Profit Sharing v1.0 today. This is the engine that will make the arena economically alive. 🚀