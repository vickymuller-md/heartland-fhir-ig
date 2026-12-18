import example from "../public/site-coverage-example.json";

const labels = {
  L: "Local",
  P: "Partner accepted",
  G: "Known gap",
  U: "Unverified",
};

export function Coverage() {
  return (
    <section id="coverage" aria-labelledby="coverage-title" className="scroll-mt-24 border-b border-grid bg-terminal">
      <div className="mx-auto max-w-[1200px] px-6 py-16 md:py-24">
        <p className="text-xs font-medium uppercase tracking-[0.13em] text-signal-deep">
          Toolkit {example.toolkit} · Synthetic handoff exercise
        </p>
        <div className="mt-4 grid gap-8 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <h2 id="coverage-title" className="text-[clamp(2rem,3.5vw,3rem)] font-semibold leading-[1.1] tracking-tight">
              What does a facility response <span className="font-display font-normal italic text-signal-deep">leave open?</span>
            </h2>
            <p className="mt-5 leading-relaxed text-cool/80">
              The <a className="underline underline-offset-4" href="/ig/Questionnaire-heartland-facility-tier-questionnaire.html">five-item questionnaire</a>{" "}
              describes selected resources. Compare its item identifiers with the
              eight functions on this synthetic shift. Every function needs its
              own evidence, owner, backup and next check.
            </p>
            <p className="mt-4 leading-relaxed text-cool/80">
              At 09:40 UTC a partner accepted advice on one medication-access
              issue. The clinic still owns the appointment and patient contact.
              A transport request remains unconfirmed. A second absence leaves
              a staffing gap, so pause the affected work and rehearse the backup.
            </p>
            <div className="mt-6 rounded-xl border border-grid bg-panel px-5 py-4 text-sm leading-relaxed">
              <h3 className="font-semibold">Keep local evidence separate</h3>
              <p className="mt-2 text-cool/80">
                L means demonstrated locally, P means the partner accepted a defined
                task, G records a known gap and U includes any blank or unverified
                answer. Never insert these labels into the FHIR response or infer
                a resource tier. Recheck each shift.
              </p>
            </div>
            <a className="mt-6 inline-flex rounded-full bg-cool px-5 py-3 text-sm font-medium text-terminal hover:bg-signal-deep" href="/site-coverage-example.json" download>
              Download exercise JSON
            </a>
            <p className="mt-3 text-sm leading-relaxed text-cool/75">
              This standalone discussion file is outside the v{example.ig_version} IG
              package. Do not submit it to a FHIR server. The published toolkit v3.4.1
              and the archived FHIR definitions stay unchanged.
            </p>
          </div>
          <div className="min-w-0 lg:col-span-7">
            <p className="mb-3 text-sm font-medium text-cool/80">
              {example.site_code} · {example.shift} · {example.reviewer_role}
            </p>
            <div className="divide-y divide-grid rounded-xl border border-grid bg-panel">
              {example.functions.map((item) => (
                <details className="group" key={item.domain}>
                  <summary className="flex cursor-pointer list-none flex-wrap items-center justify-between gap-x-4 gap-y-1 p-4 text-sm hover:bg-panel-hi focus-visible:outline-2">
                    <span className="font-semibold">{item.domain}</span>
                    <span className="flex items-center gap-3">
                      <span className="text-signal-deep">
                        {item.coverage_state} · {labels[item.coverage_state as keyof typeof labels]}
                      </span>
                      <span className="text-lg leading-none group-open:rotate-45" aria-hidden>+</span>
                    </span>
                  </summary>
                  <dl className="grid gap-y-2 px-4 pb-5 text-sm leading-relaxed text-cool/80 sm:grid-cols-[8rem_1fr] sm:gap-x-4">
                    <dt className="font-medium">Task</dt><dd>{item.scope}</dd>
                    <dt className="font-medium">Related item</dt><dd>{item.questionnaire_item ? <code>{item.questionnaire_item}</code> : "No direct facility item"}</dd>
                    <dt className="font-medium">Evidence</dt><dd>{item.evidence}{item.accepted_at && " at " + item.accepted_at + " UTC"}</dd>
                    <dt className="font-medium">Role / backup</dt><dd>{item.primary_role} / {item.backup_role}</dd>
                    <dt className="font-medium">Next check</dt><dd>{item.review_owner} · {item.next_check}</dd>
                  </dl>
                </details>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-4 text-sm font-medium underline underline-offset-4">
              <a href="https://heartlandprotocol.org/implementation#resources">Use the blank worksheets</a>
              <a href="https://app.heartlandprotocol.org/guide#implementation-readiness">Rehearse a handoff</a>
              <a href="https://redcap.heartlandprotocol.org/#coverage">Compare the CSV example</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
