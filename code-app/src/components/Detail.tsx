import { useState } from 'react';
import { saveReview } from '../dataverse';
import {
  ANNUAL_VALUE_BAND_LABELS,
  APP_PLATFORM_LABELS,
  APP_PLATFORM_OPTIONS,
  AUDIENCE_LABELS,
  CAPABILITY_LABELS,
  CHANNEL_LABELS,
  CREDIT_COLORS,
  CREDIT_LABELS,
  DATA_COLORS,
  DATA_SOURCE_LABELS,
  DATA_STORE_LABELS,
  DATA_STORE_OPTIONS,
  FREQUENCY_LABELS,
  LEVEL_LABELS,
  LICENCE_LABELS,
  PREDICTABILITY_LABELS,
  SENSITIVITY_LABELS,
  STATUS_LABELS,
  STATUS_OPTIONS,
  SYSTEM_ACCESS_LABELS,
  SYSTEM_TYPE_LABELS,
  TOOL_LABELS,
  TOOL_OPTIONS,
  URGENCY_LABELS,
  USERS_BAND_LABELS,
  VALUE_DRIVER_LABELS,
  YES_NO_UNKNOWN_LABELS,
  Status,
  labelFor,
  labelsFor,
  type AppConfig,
  type UseCaseRecord,
} from '../domain';
import { CreditPill, Empty, Fact, Info, StatusPill, Tags, ToolBadge } from './Shared';
import { creditWidth, formatDate, formatMoney, formatMoneyFull, formatNumber } from './viewUtils';

// Matches the column's maximum in Dataverse (scripts/schema_def.py).
const MAX_ANNUAL_VALUE = 100_000_000_000;

function optionValue(value: number | null): string {
  return value === null ? '' : String(value);
}

function Recommendation({ record, config }: { record: UseCaseRecord; config: AppConfig }) {
  return (
    <section className="panel rec">
      <div className="head">
        <h3>Recommendation</h3>
        <ToolBadge tool={record.recommendedTool} />
      </div>
      <Fact label="Alternative" value={labelFor(TOOL_LABELS, record.alternativeTool)} />
      <Info label="Why this tool" value={record.rationale} />
      <div className="meter">
        <span>Credit band</span>
        <b>{labelFor(CREDIT_LABELS, record.creditBand)}</b>
        <i>
          <b
            style={{
              width: creditWidth(record.creditBand),
              background: record.creditBand === null ? DATA_COLORS.grey : CREDIT_COLORS[record.creditBand],
            }}
          />
        </i>
      </div>
      <div className="facts">
        <Fact label="Monthly credits" value={formatNumber(record.estimatedMonthlyCredits)} />
        <Fact label="Complexity" value={labelFor(LEVEL_LABELS, record.complexity)} />
        <Fact label="Confidence" value={labelFor(LEVEL_LABELS, record.confidence)} />
        <Fact label="Value" value={formatNumber(record.valueScore)} />
        <Fact label="Feasibility" value={formatNumber(record.feasibilityScore)} />
        <Fact label="Priority" value={formatNumber(record.priorityScore)} />
        <Fact label="Rubric" value={record.rubricVersion ?? 'Not set'} />
      </div>
      <Info label="Credit drivers" value={record.creditDrivers} />
      <Info label="Assumptions and open questions" value={record.assumptions} />
      <div className="links">
        <a href={config.toolGuideUrl} target="_blank" rel="noreferrer">
          Which agentic tool?
        </a>
        <a href={config.creditsGuideUrl} target="_blank" rel="noreferrer">
          Credits guide
        </a>
      </div>
    </section>
  );
}

function ValuePanel({ record }: { record: UseCaseRecord }) {
  const currency = record.currencyCode;
  const validated = record.validatedAnnualValue !== null;
  const hasAmount = record.estimatedAnnualValue !== null || validated;
  return (
    <section className="panel valuePanel">
      <div className="head">
        <h3>Value</h3>
        {hasAmount && !currency ? <span className="muted valueNote">Amounts in base currency</span> : null}
      </div>
      <div className="valueFigures">
        <div className={validated ? 'valueFigure' : 'valueFigure valueFigure--primary'}>
          <span>Estimated annual value</span>
          <strong title={formatMoneyFull(record.estimatedAnnualValue, currency)}>
            {formatMoney(record.estimatedAnnualValue, currency)}
          </strong>
          <small>
            {record.estimatedAnnualValue === null ? 'Not estimated yet' : 'Intake agent estimate'}
          </small>
        </div>
        {validated ? (
          <div className="valueFigure valueFigure--primary">
            <span>Validated by CoE</span>
            <strong title={formatMoneyFull(record.validatedAnnualValue, currency)}>
              {formatMoney(record.validatedAnnualValue, currency)}
            </strong>
            <small>Used in portfolio totals</small>
          </div>
        ) : null}
      </div>
      <Tags title="Value drivers" tags={labelsFor(VALUE_DRIVER_LABELS, record.valueDrivers)} />
      <div className="facts">
        <Fact label="Hours saved / month" value={formatNumber(record.hoursSavedPerMonth)} />
        <Fact
          label="Hours saved / year"
          value={formatNumber(record.hoursSavedPerMonth === null ? null : record.hoursSavedPerMonth * 12)}
        />
        <Fact
          label="Annual cost savings (range)"
          value={labelFor(ANNUAL_VALUE_BAND_LABELS, record.costSavingsBand)}
        />
        <Fact
          label="Annual revenue impact (range)"
          value={labelFor(ANNUAL_VALUE_BAND_LABELS, record.revenueImpactBand)}
        />
        <Fact label="Value confidence" value={labelFor(LEVEL_LABELS, record.valueConfidence)} />
        <Fact label="Value score" value={record.valueScore === null ? '—' : `${record.valueScore} / 5`} />
      </div>
      <Info label="Value notes" value={record.valueNotes} />
    </section>
  );
}

function ShapeRow({
  label,
  labels,
  recommended,
  final,
  need,
}: {
  label: string;
  labels: Record<number, string>;
  recommended: number | null;
  final: number | null;
  need?: string;
}) {
  const recommendedLabel = labelFor(labels, recommended, 'Not assessed');
  const notes = need ? [need] : [];
  if (final === null) notes.push('Intake agent recommendation');
  else if (final === recommended) notes.push('Confirmed by CoE');
  else notes.push(`CoE final · recommended: ${recommendedLabel}`);
  return (
    <div className="shapeRow">
      <span className="shapeRow__label">{label}</span>
      <div className="shapeRow__body">
        <b>{final === null ? recommendedLabel : labelFor(labels, final)}</b>
        <small>{notes.join(' · ')}</small>
      </div>
    </div>
  );
}

function SolutionShape({ record }: { record: UseCaseRecord }) {
  return (
    <section className="panel solutionShape">
      <h3>Solution shape</h3>
      <div className="shapeRows">
        <ShapeRow
          label="Agent"
          labels={TOOL_LABELS}
          recommended={record.recommendedTool}
          final={record.finalTool}
        />
        <ShapeRow
          label="App"
          labels={APP_PLATFORM_LABELS}
          recommended={record.recommendedAppPlatform}
          final={record.finalAppPlatform}
          need={`App needed: ${labelFor(YES_NO_UNKNOWN_LABELS, record.needsApp)}`}
        />
        <ShapeRow
          label="Data"
          labels={DATA_STORE_LABELS}
          recommended={record.recommendedDataStore}
          final={record.finalDataStore}
          need={`New data store needed: ${labelFor(YES_NO_UNKNOWN_LABELS, record.needsNewDataStore)}`}
        />
      </div>
      <Info label="Why this shape" value={record.solutionShapeRationale} />
    </section>
  );
}

function Systems({ record }: { record: UseCaseRecord }) {
  return (
    <section className="panel">
      <h3>Target systems</h3>
      {record.systems.length ? (
        <div className="systems">
          {record.systems.map((system) => (
            <article key={system.id}>
              <b>{system.name}</b>
              <span>{labelFor(SYSTEM_TYPE_LABELS, system.type)}</span>
              <span>
                {labelFor(SYSTEM_ACCESS_LABELS, system.access)} · Connector:{' '}
                {labelFor(YES_NO_UNKNOWN_LABELS, system.connectorAvailable)}
              </span>
            </article>
          ))}
        </div>
      ) : (
        <Empty title="No target systems listed" />
      )}
    </section>
  );
}

function Review({
  record,
  reviewerEmail,
  saved,
}: {
  record: UseCaseRecord;
  reviewerEmail: string;
  saved: () => Promise<void>;
}) {
  const [status, setStatus] = useState<number>(record.status ?? Status.InReview);
  const [finalTool, setFinalTool] = useState<number>(
    record.finalTool ?? record.recommendedTool ?? TOOL_OPTIONS[0],
  );
  const [notes, setNotes] = useState(record.reviewerNotes ?? '');
  const [finalAppPlatform, setFinalAppPlatform] = useState(
    optionValue(record.finalAppPlatform ?? record.recommendedAppPlatform),
  );
  const [finalDataStore, setFinalDataStore] = useState(
    optionValue(record.finalDataStore ?? record.recommendedDataStore),
  );
  const [info, setInfo] = useState(record.infoNeeded ?? '');
  const [validatedValue, setValidatedValue] = useState(
    record.validatedAnnualValue === null ? '' : String(record.validatedAnnualValue),
  );
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  async function submit() {
    const trimmed = validatedValue.trim();
    const validatedAnnualValue = trimmed === '' ? null : Number(trimmed);
    if (
      validatedAnnualValue !== null &&
      (!Number.isFinite(validatedAnnualValue) || validatedAnnualValue < 0)
    ) {
      setMessage('Validated annual value must be 0 or more, or empty to clear it.');
      return;
    }
    if (validatedAnnualValue !== null && validatedAnnualValue > MAX_ANNUAL_VALUE) {
      setMessage(`Validated annual value cannot exceed ${MAX_ANNUAL_VALUE.toLocaleString()}.`);
      return;
    }
    setBusy(true);
    setMessage(null);
    try {
      await saveReview(record, {
        status,
        finalTool,
        finalAppPlatform: finalAppPlatform === '' ? null : Number(finalAppPlatform),
        finalDataStore: finalDataStore === '' ? null : Number(finalDataStore),
        reviewerNotes: notes,
        infoNeeded: info,
        validatedAnnualValue,
        reviewerEmail,
      });
      await saved();
      setMessage('Saved review changes.');
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Could not save review changes.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="panel review">
      <h3>Review panel</h3>
      <div className="formGrid">
        <label>
          <span>Status</span>
          <select value={status} onChange={(event) => setStatus(Number(event.target.value))}>
            {STATUS_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {STATUS_LABELS[option]}
              </option>
            ))}
          </select>
        </label>
        <label>
          <span>Final tool</span>
          <select value={finalTool} onChange={(event) => setFinalTool(Number(event.target.value))}>
            {TOOL_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {TOOL_LABELS[option]}
              </option>
            ))}
          </select>
        </label>
        <label>
          <span>Final app platform</span>
          <select value={finalAppPlatform} onChange={(event) => setFinalAppPlatform(event.target.value)}>
            <option value="">Not set</option>
            {APP_PLATFORM_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {APP_PLATFORM_LABELS[option]}
              </option>
            ))}
          </select>
        </label>
        <label>
          <span>Final data store</span>
          <select value={finalDataStore} onChange={(event) => setFinalDataStore(event.target.value)}>
            <option value="">Not set</option>
            {DATA_STORE_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {DATA_STORE_LABELS[option]}
              </option>
            ))}
          </select>
        </label>
        <label>
          <span>Validated annual value{record.currencyCode ? ` (${record.currencyCode})` : ''}</span>
          <input
            type="number"
            min={0}
            step="any"
            inputMode="decimal"
            value={validatedValue}
            onChange={(event) => setValidatedValue(event.target.value)}
            placeholder={
              record.estimatedAnnualValue === null
                ? 'Not validated'
                : `Estimate: ${formatNumber(record.estimatedAnnualValue)}`
            }
          />
        </label>
      </div>
      <p className="muted fieldHint">
        A validated value replaces the agent estimate in portfolio totals. Leave it empty to clear it.
      </p>
      <label>
        <span>Reviewer notes</span>
        <textarea rows={4} value={notes} onChange={(event) => setNotes(event.target.value)} />
      </label>
      <label>
        <span>Information needed</span>
        <textarea rows={3} value={info} onChange={(event) => setInfo(event.target.value)} />
      </label>
      <p className="muted">
        Saving stamps reviewed by {reviewerEmail || 'the current user'}. Approved or declined decisions also
        stamp today.
      </p>
      <button className="btn primary" type="button" disabled={busy} onClick={() => void submit()}>
        {busy ? 'Saving…' : 'Save review'}
      </button>
      {message ? <p className="formMsg">{message}</p> : null}
    </section>
  );
}

export function Detail({
  record,
  config,
  reviewerEmail,
  canReview,
  back,
  saved,
}: {
  record: UseCaseRecord;
  config: AppConfig;
  reviewerEmail: string;
  canReview: boolean;
  back: () => void;
  saved: () => Promise<void>;
}) {
  return (
    <div className="stack">
      <button className="btn ghost" type="button" onClick={back}>
        ← Back
      </button>
      <section className="panel detailHero">
        <div>
          <p className="detailHero__id">{record.number ?? 'Use case'}</p>
          <h2>{record.title}</h2>
          <p className="muted">
            Submitted by {record.submitterEmail || 'unknown'} · {formatDate(record.createdOn)}
          </p>
        </div>
        <div className="badges">
          <StatusPill status={record.status} />
          <ToolBadge tool={record.finalTool ?? record.recommendedTool} />
          <CreditPill credit={record.creditBand} />
        </div>
      </section>

      <div className="detailGrid">
        <section className="panel">
          <h3>The idea in plain language</h3>
          <Info label="Problem to solve" value={record.problemStatement} />
          <Info label="Desired outcome" value={record.desiredOutcome} />
          <Info label="Current process" value={record.currentProcess} />
          <Info label="Example request or trigger" value={record.exampleRequest} />
          <Info label="Conversation summary" value={record.conversationSummary} />
        </section>

        <section className="panel">
          <h3>Profile</h3>
          <div className="facts">
            <Fact label="Audience" value={labelFor(AUDIENCE_LABELS, record.audience)} />
            <Fact label="Users" value={labelFor(USERS_BAND_LABELS, record.usersBand)} />
            <Fact label="Frequency" value={labelFor(FREQUENCY_LABELS, record.usageFrequency)} />
            <Fact label="Channel" value={labelFor(CHANNEL_LABELS, record.usageChannel)} />
            <Fact label="M365 Copilot" value={labelFor(LICENCE_LABELS, record.copilotLicence)} />
            <Fact label="Sensitivity" value={labelFor(SENSITIVITY_LABELS, record.sensitivity)} />
            <Fact label="Urgency" value={labelFor(URGENCY_LABELS, record.urgency)} />
            <Fact label="Predictability" value={labelFor(PREDICTABILITY_LABELS, record.predictability)} />
            <Fact
              label="Document heavy"
              value={record.documentHeavy === null ? 'Not set' : record.documentHeavy ? 'Yes' : 'No'}
            />
          </div>
          <Tags title="Data sources" tags={labelsFor(DATA_SOURCE_LABELS, record.dataSources)} />
          <Tags title="Capabilities" tags={labelsFor(CAPABILITY_LABELS, record.capabilities)} />
        </section>

        <Recommendation record={record} config={config} />
        <ValuePanel record={record} />
        <SolutionShape record={record} />
        <Systems record={record} />
        {!canReview && record.infoNeeded ? (
          <section className="panel warning">
            <h3>Information requested</h3>
            <p>{record.infoNeeded}</p>
          </section>
        ) : null}
        {canReview ? <Review record={record} reviewerEmail={reviewerEmail} saved={saved} /> : null}
      </div>
    </div>
  );
}
