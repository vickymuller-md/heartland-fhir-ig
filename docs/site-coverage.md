# How to read a synthetic shift alongside IG v0.3.0

**Implementation toolkit v3.5.0-rc.1 · Pending clinical review · Synthetic use only**

Compare the [standalone JSON exercise](../site/public/site-coverage-example.json) with the [facility questionnaire](../input/fsh/questionnaires/HeartlandFacilityTierQuestionnaire.fsh) and [workflow mapping](../input/pagecontent/workflow.md). The exercise lives outside the archived guide. It defines no FHIR resource, profile, terminology, answer option or export contract. Never send it to a FHIR endpoint. The published toolkit v3.4.1, draft IG v0.3.0 and candidate rehearsal have independent versions.

## Check the evidence in two passes

First, ask two observers to complete a [shift worksheet](https://heartlandprotocol.org/implementation#resources) independently. Use SIM-A, 08:00–16:00 UTC. Record a fictional role, evidence ID, scope, coverage interval, primary and backup, owner of any gap and next check. Repeat on another shift when coverage changes. No patient or contact identifiers are needed.

Then compare the eight judgments in SYN-01. L means demonstrated locally. P refers only to a task explicitly accepted by a partner for this interval. G denotes a known gap. U includes missing evidence and blank responses. Record disagreements before discussion. A blank `questionnaire_item` means there is no direct facility item for this function. It says nothing about whether the work is covered.

| Worksheet function | Related facility link ID | Evidence still needed |
|---|---|---|
| Risk assessment | None | Authorized review of admission inputs and a plan for missing values |
| Medication review and access | `pharmd-available` | Specific task, acceptance, time and authority. Pharmacy availability alone cannot demonstrate partner acceptance. |
| Monitoring | `monitoring-tech` | Review of the chosen channel and a fallback for outages |
| Discharge education | None | Evidence for each teach-back domain, independently of the eight site functions |
| Follow-up | None | A slot, a reviewer and a route for missed contact |
| Staffing | `staffing-level` | Protected time by role and tested backup on this shift |
| Community support | `chw-program` | Acceptance of the individual task, such as transport |
| Financial access | `financial-navigation` | Actual access and a contingency for failed assistance |

A related item is a prompt for discussion only. Preserve the source version, link IDs, answer types and literal choices. Do not translate L/P/G/U into questionnaire answers, FHIR task statuses, tier codes or numerical risk points. An incomplete required response remains incomplete. Neither a staff label nor a geographic designation supplies a missing answer.

## Trace one partial acceptance

Use [the companion rehearsal](https://app.heartlandprotocol.org/guide#implementation-readiness) and the [equivalent discussion CSV](https://redcap.heartlandprotocol.org/#coverage). Local labels and times below are synthetic.

1. At 09:00, a service receives a message while the intended reviewer is absent. The sender retains responsibility and invokes the exercise backup. At 09:15, the phone call goes unanswered. Delivery and attempted contact are separate facts.
2. At 09:40, the consultant accepts one advisory task under A2. P covers that consultation. The clinic retains responsibility for access follow-up, the visit and communication. At 10:05 the plan arrives on paper. Preserve the version, local acknowledgment and next owner.
3. At 10:30, reconcile the restored record. The appointment and ride are still U. A second absence has no cover, G. Pause the affected work, name a remedy and retest. On a later shift require fresh evidence before recording P.

A completed consultation cannot establish a completed transition. A future receiver would have to retain scope, versions, timestamps, acceptance, communication and exceptions separately and demonstrate this behavior in a governed exchange. The JSON is a discussion example and contains no event history or patient data. No interoperability, staffing sufficiency or validation result follows from this exercise.
