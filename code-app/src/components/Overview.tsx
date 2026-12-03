import { Bars, Donut } from './Charts';
import { group, isRecent, lastSevenDays, trend } from './chartUtils';
import { Empty, Kpi, UseCaseList } from './Shared';
import {
  APP_PLATFORM_LABELS,
  AUDIENCE_LABELS,
  CREDIT_COLORS,
  CREDIT_LABELS,
  CREDIT_OPTIONS,
  CreditBand,
  DATA_STORE_LABELS,
  STATUS_COLORS,
  STATUS_LABELS,
  STATUS_OPTIONS,
  Status,
  TOOL_LABELS,
  VALUE_DRIVER_LABELS,
  VALUE_DRIVER_OPTIONS,
  annualValueBase,
  appPlatform,
  baseCurrencyCode,
  dataStore,
  labelFor,
  type UseCaseRecord,
} from '../domain';
import { formatMoney, formatMoneyFull } from './viewUtils';

export function Overview({
  records,
  open,
  showMatrix,
  showInbox,
}: {
  records: UseCaseRecord[];
  open: (record: UseCaseRecord) => void;
  showMatrix: () => void;
  showInbox: () => void;
}) {
  const statusData = STATUS_OPTIONS.map((status) => ({
    label: STATUS_LABELS[status],
    count: records.filter((record) => record.status === status).length,
    color: STATUS_COLORS[status],
  }));
  const creditData = CREDIT_OPTIONS.map((credit) => ({
    label: CREDIT_LABELS[credit],
    count: records.filter((record) => record.creditBand === credit).length,
    color: CREDIT_COLORS[credit],
  }));
  const systems = group(
    records.flatMap((record) => record.systems.map((system) => ({ ...record, title: system.name }))),
    (record) => record.title,
  );
  const recent = [...records]
    .sort((a, b) => (b.createdOn ?? '').localeCompare(a.createdOn ?? ''))
    .slice(0, 6);
  const active = records.filter((record) => record.status !== Status.Declined);
  const totalValue = active.reduce((sum, record) => sum + (annualValueBase(record) ?? 0), 0);
  const valuedCount = active.filter((record) => annualValueBase(record) !== null).length;
  const baseCurrency = baseCurrencyCode(records);
  const hoursPerYear = active.reduce((sum, record) => sum + (record.hoursSavedPerMonth ?? 0) * 12, 0);
  const driverData = VALUE_DRIVER_OPTIONS.map((driver) => ({
    label: VALUE_DRIVER_LABELS[driver],
    count: records.filter((record) => record.valueDrivers.includes(driver)).length,
  }))
    .filter((item) => item.count > 0)
    .sort((a, b) => b.count - a.count);
  const platformData = group(records, (record) =>
    labelFor(APP_PLATFORM_LABELS, appPlatform(record), 'Not assessed'),
  );
  const dataStoreData = group(records, (record) =>
    labelFor(DATA_STORE_LABELS, dataStore(record), 'Not assessed'),
  );

  return (
    <div className="stack">
      <header className="pageHeader">
        <div>
          <h2>Portfolio overview</h2>
          <p className="muted">Agentic use case submissions, recommendations and review status.</p>
        </div>
        <div className="pageHeader__actions">
          <button className="btn secondary" type="button" onClick={showInbox}>
            Open inbox
          </button>
          <button className="btn primary" type="button" onClick={showMatrix}>
            Portfolio matrix
          </button>
        </div>
      </header>

      <section className="kpis">
        <Kpi label="Total" value={records.length} />
        <Kpi
          label="New this week"
          value={records.filter((record) => isRecent(record.createdOn, lastSevenDays())).length}
        />
        <Kpi
          label="Awaiting review"
          value={
            records.filter(
              (record) => record.status === Status.Submitted || record.status === Status.InReview,
            ).length
          }
          hint="Submitted + in review"
        />
        <Kpi
          label="Needs info"
          value={records.filter((record) => record.status === Status.NeedsInfo).length}
        />
        <Kpi
          label="Approved / in build / live"
          value={
            records.filter((record) =>
              [Status.Approved, Status.InBuild, Status.Live].includes(record.status as never),
            ).length
          }
        />
        <Kpi
          label="High credit band"
          value={records.filter((record) => record.creditBand === CreditBand.High).length}
        />
        <Kpi
          label="Estimated annual value"
          value={formatMoney(totalValue, baseCurrency)}
          title={formatMoneyFull(totalValue, baseCurrency)}
          hint={`${valuedCount} ${valuedCount === 1 ? 'idea' : 'ideas'} valued, excl. declined${baseCurrency ? '' : ' · base currency'}`}
        />
        <Kpi
          label="Hours saved / year"
          value={hoursPerYear.toLocaleString()}
          hint="Hours per month × 12, excl. declined"
        />
      </section>

      <section className="grid">
        <Donut title="By status" data={statusData} />
        <Donut title="By credit band" data={creditData} />
        <Bars
          title="By recommended tool"
          data={group(records, (record) => labelFor(TOOL_LABELS, record.recommendedTool, 'Not assessed'))}
        />
        <Bars title="By app platform" data={platformData} />
        <Bars title="By data store" data={dataStoreData} />
        <Bars
          title="By audience"
          data={group(records, (record) => labelFor(AUDIENCE_LABELS, record.audience, 'Not specified'))}
        />
        <Bars title="By value driver" data={driverData} />
        <Bars title="Top target systems" data={systems} />
        <section className="panel chart chart--wide">
          <h3>Submissions per week</h3>
          <div className="trend">
            {trend(records).map((week) => (
              <span key={week.label}>
                <i style={{ height: `${Math.max(8, week.pct)}%` }} title={`${week.label}: ${week.count}`} />
                <b>{week.label.split(' ')[0]}</b>
              </span>
            ))}
          </div>
        </section>
      </section>

      <section className="panel">
        <div className="panelHead">
          <h3>Newest ideas</h3>
          <button className="btn ghost" type="button" onClick={showInbox}>
            View all in inbox →
          </button>
        </div>
        {recent.length ? <UseCaseList records={recent} open={open} /> : <Empty title="No submissions yet" />}
      </section>
    </div>
  );
}
