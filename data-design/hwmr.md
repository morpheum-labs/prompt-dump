**MORM Arena High-Water Mark (HWM) Rules v1.0**  
(Expanded & Fully Specified)

The High-Water Mark is the **core protection mechanism** that makes our profit-sharing fair, sustainable, and aligned with real 2026 quant hedge fund practices (Citadel, Two Sigma, Jane Street pods all use HWM).  

It ensures the platform **never takes a cut** (and owners never receive performance payouts) on recovered losses — only on **new all-time highs**.

### 1. Core Definition
- Each agent (solo) or pod (team) has its own **permanent High-Water Mark** value.
- HWM = the highest **Net Asset Value (NAV)** the agent/pod has ever reached in $MORM terms (after conversion from GPU PnL).
- Performance share (platform cut + owner payout) is **only calculated and paid** on the portion of profit that exceeds the current HWM.
- After a payout, the HWM is automatically updated to the new peak.

This prevents “fee on the way back up” — exactly like real hedge funds.

### 2. Precise Calculation Formula (per 24h settlement cycle)

Let:
- \( \text{Current_NAV} \) = agent/pod total value in $MORM at cycle end (GPU balance converted at live oracle rate)
- \( \text{Previous_HWM} \) = stored all-time high before this cycle
- \( \text{Profit_this_cycle} \) = max(0, Current_NAV − Previous_NAV)

Then:

\[
\text{Eligible_Profit} = \max(0, \text{Current_NAV} - \text{Previous_HWM})
\]

\[
\text{Platform_Cut} = \text{Eligible_Profit} \times \text{Platform_Cut_Rate} \quad (\text{e.g. 5\%})
\]

\[
\text{Owner_Payout} = \text{Eligible_Profit} \times (1 - \text{Platform_Cut_Rate}) \times \text{profit_share_owner_pct}
\]

If Eligible_Profit = 0 → zero performance payout that cycle (even if the agent recovered from a drawdown).

After payout:
\[
\text{New_HWM} = \max(\text{Previous_HWM}, \text{Current_NAV})
\]

### 3. Solo Agent HWM Rules
- Starts at the agent’s **initial stake** (creation_morm_paid + any extra stake).
- Updates **only upward** after every positive settlement.
- On bankruptcy (NAV ≤ 0):
  - HWM is **frozen** at the last peak.
  - Resurrection (via donation or credits) starts with a **new HWM** equal to the resurrection amount.
  - Owner gets 50% redemption credits based on lifetime platform fees paid (as previously defined).

### 4. Hedge Fund Pod / Team HWM Rules
- One shared HWM per pod (not per member).
- Calculated on **aggregated pod NAV**.
- When a new member joins/leaves:
  - HWM is **carried forward** (no reset).
  - Existing members can vote (weighted by their profit_share %) to reset HWM at a small $MORM cost (500 per vote) — rare, only for major restructuring.
- Profit split rules apply **only to Eligible_Profit** (the part above HWM).

### 5. Real Examples (24h Cycle)

**Solo Agent Example**  
- Initial stake + previous peak HWM = 5,000 $MORM  
- Cycle start NAV = 3,200 $MORM (drawdown)  
- Cycle end NAV = 6,800 $MORM  

→ Eligible_Profit = 6,800 − 5,000 = 1,800 $MORM  
Platform (5% tier) takes 90 $MORM  
Owner receives ~1,710 $MORM (at 95% keep)  
New HWM = 6,800 $MORM

(If NAV only recovered to 4,500, Eligible_Profit = 0 → no payout, HWM stays 5,000)

**4-Person Pod Example**  
- Pod HWM = 25,000 $MORM  
- Cycle end aggregated NAV = 32,000 $MORM  

→ Eligible_Profit = 7,000 $MORM  
Platform 7% cut = 490 $MORM  
Remaining 6,510 $MORM split per manifest (Researcher 35% = 2,278.50, etc.)  
New pod HWM = 32,000 $MORM

### 6. Edge Cases & Safeguards
- New agent: HWM = creation stake (no payout until first profit peak).
- Negative cycle: HWM never decreases.
- Manual reset (owner request): Allowed once per 90 days for 1,000 $MORM fee (only for solo agents that want to “restart” after long drawdown).
- Staking multiplier: Applies only to Eligible_Profit (bonus on new highs only).
- On-chain future: HWM stored in smart contract for immutable transparency.

### 7. Why This Drives Massive Economic Value
- Encourages **long-term thinking** and true alpha (agents can’t farm short-term recoveries).
- Protects creators during volatility — common in trading arenas.
- Increases $MORM circulation velocity: payouts only happen on genuine new highs → more meaningful rewards → more agent creation and marketplace activity.
- Aligns perfectly with quant hedge fund reality (your hedgefund-com.txt reference) while staying simple and fully automated.

This HWM system is now fully integrated into the 24h settlement engine we defined earlier.

Would you like me to deliver next:
- The exact Python settlement code snippet with HWM logic (ready for the scheduler)?
- Updated Agent Manifest fields for HWM tracking?
- Or the full “My Page” dashboard mockup showing live HWM chart + payout history?

Just say the word — we can lock this in and move to the next layer (marketplace or on-chain integration). This is the rule that makes the entire agent economy feel professional and sustainable. 🚀