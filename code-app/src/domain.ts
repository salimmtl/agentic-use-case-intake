import type { Sams_usecases } from './generated/models/Sams_usecasesModel';
import type { Sams_usecasesystems } from './generated/models/Sams_usecasesystemsModel';

export const OptionBase = 726410000;

export const Status = {
  Draft: 726410000,
  Submitted: 726410001,
  InReview: 726410002,
  NeedsInfo: 726410003,
  Approved: 726410004,
  InBuild: 726410005,
  Live: 726410006,
  Declined: 726410007,
} as const;
export type StatusValue = (typeof Status)[keyof typeof Status];

export const AgenticTool = {
  Microsoft365Copilot: 726410000,
  CopilotCowork: 726410001,
  AgentBuilder: 726410002,
  CopilotStudioStandard: 726410003,
  CopilotStudioMicrosoft: 726410004,
  MicrosoftFoundry: 726410005,
  PowerAutomate: 726410006,
  CopilotStudioCustomerConversation: 726410007,
} as const;
export type AgenticToolValue = (typeof AgenticTool)[keyof typeof AgenticTool];

export const CreditBand = {
  Included: 726410000,
  Low: 726410001,
  Medium: 726410002,
  High: 726410003,
} as const;
export type CreditBandValue = (typeof CreditBand)[keyof typeof CreditBand];

export const Level = {
  Low: 726410000,
  Medium: 726410001,
  High: 726410002,
} as const;

export const Audience = {
  Internal: 726410000,
  External: 726410001,
  Both: 726410002,
} as const;

export const UsersBand = {
  FewerThan50: 726410000,
  From50To500: 726410001,
  From500To5000: 726410002,
  MoreThan5000: 726410003,
  NotSure: 726410004,
} as const;

export const UsageFrequency = {
  Occasionally: 726410000,
  Weekly: 726410001,
  Daily: 726410002,
  ManyTimesADay: 726410003,
  NotSure: 726410004,
} as const;

export const DataSource = {
  PublicWeb: 726410000,
  DocumentsSharePoint: 726410001,
  EmailTeamsCalendar: 726410002,
  BusinessSystems: 726410003,
  NoneOrNotSure: 726410004,
} as const;

export const Capability = {
  AnswerQuestions: 726410000,
  DraftOrSummarize: 726410001,
  TakeActions: 726410002,
  RunAutonomously: 726410003,
  MultiStepJudgment: 726410004,
  HandOffToPerson: 726410005,
} as const;

export const Predictability = {
  SameSteps: 726410000,
  MostlySame: 726410001,
  VariesALot: 726410002,
  NotSure: 726410003,
} as const;

export const UsageChannel = {
  Teams: 726410000,
  Microsoft365Copilot: 726410001,
  PublicWebsite: 726410002,
  OwnAppOrPortal: 726410003,
  NotSure: 726410004,
  PhoneOrVoice: 726410005,
} as const;

export const CopilotLicence = {
  YesAll: 726410000,
  Some: 726410001,
  No: 726410002,
  NotSure: 726410003,
} as const;

export const Sensitivity = {
  None: 726410000,
  Personal: 726410001,
  Financial: 726410002,
  Regulated: 726410003,
  NotSure: 726410004,
} as const;

export const Urgency = {
  Exploring: 726410000,
  Within6Months: 726410001,
  Within3Months: 726410002,
  AsSoonAsPossible: 726410003,
} as const;

export const SystemType = {
  Microsoft365: 726410000,
  DataverseDynamics: 726410001,
  SAP: 726410002,
  ServiceNow: 726410003,
  Salesforce: 726410004,
  CustomApiDatabase: 726410005,
  WebsitePortal: 726410006,
  Other: 726410007,
} as const;

export const SystemAccess = {
  Read: 726410000,
  Write: 726410001,
  ReadWrite: 726410002,
  NotSure: 726410003,
} as const;

export const YesNoUnknown = {
  Yes: 726410000,
  No: 726410001,
  NotSure: 726410002,
} as const;

export const ValueDriver = {
  TimeSaved: 726410000,
  CostReduction: 726410001,
  RevenueGrowth: 726410002,
  RiskCompliance: 726410003,
  CustomerExperience: 726410004,
  EmployeeExperience: 726410005,
} as const;

// Annual ranges in the environment's base currency (choice sams_annualvalueband).
export const AnnualValueBand = {
  Under10K: 726410000,
  From10KTo50K: 726410001,
  From50KTo250K: 726410002,
  From250KTo1M: 726410003,
  Over1M: 726410004,
  NotSure: 726410005,
} as const;

// Solution shape: the app and data store around the agent (choices sams_appplatform, sams_datastore).
export const AppPlatform = {
  PowerApps: 726410000,
  CopilotStudioApp: 726410001,
  PowerPages: 726410002,
  NoApp: 726410003,
  CoeToDefine: 726410004,
} as const;

export const DataStore = {
  Dataverse: 726410000,
  ExistingSystem: 726410001,
  SharePointList: 726410002,
  NoStore: 726410003,
  CoeToDefine: 726410004,
} as const;

export const STATUS_LABELS: Record<number, string> = {
  [Status.Draft]: 'Draft',
  [Status.Submitted]: 'Submitted',
  [Status.InReview]: 'In review',
  [Status.NeedsInfo]: 'Needs info',
  [Status.Approved]: 'Approved',
  [Status.InBuild]: 'In build',
  [Status.Live]: 'Live',
  [Status.Declined]: 'Declined',
};

export const TOOL_LABELS: Record<number, string> = {
  [AgenticTool.Microsoft365Copilot]: 'Microsoft 365 Copilot',
  [AgenticTool.CopilotCowork]: 'Copilot Cowork',
  [AgenticTool.AgentBuilder]: 'Agent Builder (declarative agent)',
  [AgenticTool.CopilotStudioStandard]: 'Copilot Studio — Standard harness',
  [AgenticTool.CopilotStudioMicrosoft]: 'Copilot Studio — Microsoft Copilot harness',
  [AgenticTool.MicrosoftFoundry]: 'Microsoft Foundry',
  [AgenticTool.PowerAutomate]: 'No agent needed — Power Automate / workflow',
  [AgenticTool.CopilotStudioCustomerConversation]: 'Copilot Studio — Customer Conversation harness',
};

export const APP_PLATFORM_LABELS: Record<number, string> = {
  [AppPlatform.PowerApps]: 'Power Apps (canvas, model-driven or code app)',
  [AppPlatform.CopilotStudioApp]: 'Copilot Studio app (Copilot Managed Runtime)',
  [AppPlatform.PowerPages]: 'Power Pages (external users)',
  [AppPlatform.NoApp]: 'No app needed',
  [AppPlatform.CoeToDefine]: 'CoE to define',
};

export const DATA_STORE_LABELS: Record<number, string> = {
  [DataStore.Dataverse]: 'Dataverse',
  [DataStore.ExistingSystem]: 'Existing system of record (no new store)',
  [DataStore.SharePointList]: 'SharePoint list',
  [DataStore.NoStore]: 'No data store needed',
  [DataStore.CoeToDefine]: 'CoE to define',
};

export const CREDIT_LABELS: Record<number, string> = {
  [CreditBand.Included]: 'Included (about 0)',
  [CreditBand.Low]: 'Low',
  [CreditBand.Medium]: 'Medium',
  [CreditBand.High]: 'High',
};

export const LEVEL_LABELS: Record<number, string> = {
  [Level.Low]: 'Low',
  [Level.Medium]: 'Medium',
  [Level.High]: 'High',
};

export const AUDIENCE_LABELS: Record<number, string> = {
  [Audience.Internal]: 'Internal (employees)',
  [Audience.External]: 'External (customers, partners, public)',
  [Audience.Both]: 'Both',
};

export const USERS_BAND_LABELS: Record<number, string> = {
  [UsersBand.FewerThan50]: 'Fewer than 50',
  [UsersBand.From50To500]: '50 to 500',
  [UsersBand.From500To5000]: '500 to 5,000',
  [UsersBand.MoreThan5000]: 'More than 5,000',
  [UsersBand.NotSure]: 'Not sure',
};

export const FREQUENCY_LABELS: Record<number, string> = {
  [UsageFrequency.Occasionally]: 'Occasionally',
  [UsageFrequency.Weekly]: 'Weekly',
  [UsageFrequency.Daily]: 'Daily',
  [UsageFrequency.ManyTimesADay]: 'Many times a day',
  [UsageFrequency.NotSure]: 'Not sure',
};

export const DATA_SOURCE_LABELS: Record<number, string> = {
  [DataSource.PublicWeb]: 'Public web',
  [DataSource.DocumentsSharePoint]: 'Documents and SharePoint',
  [DataSource.EmailTeamsCalendar]: 'Email, Teams and calendar',
  [DataSource.BusinessSystems]: 'Business systems',
  [DataSource.NoneOrNotSure]: 'None or not sure',
};

export const CAPABILITY_LABELS: Record<number, string> = {
  [Capability.AnswerQuestions]: 'Answer questions',
  [Capability.DraftOrSummarize]: 'Draft or summarize content',
  [Capability.TakeActions]: 'Take actions in systems',
  [Capability.RunAutonomously]: 'Run on its own when something happens',
  [Capability.MultiStepJudgment]: 'Multi-step tasks with judgment',
  [Capability.HandOffToPerson]: 'Hand off to a person when needed',
};

export const PREDICTABILITY_LABELS: Record<number, string> = {
  [Predictability.SameSteps]: 'Same steps every time',
  [Predictability.MostlySame]: 'Mostly the same, some exceptions',
  [Predictability.VariesALot]: 'Varies a lot case by case',
  [Predictability.NotSure]: 'Not sure',
};

export const CHANNEL_LABELS: Record<number, string> = {
  [UsageChannel.Teams]: 'Microsoft Teams',
  [UsageChannel.Microsoft365Copilot]: 'Microsoft 365 Copilot',
  [UsageChannel.PublicWebsite]: 'Public website',
  [UsageChannel.OwnAppOrPortal]: 'Our own app or portal',
  [UsageChannel.NotSure]: 'Not sure',
  [UsageChannel.PhoneOrVoice]: 'Phone or voice',
};

export const LICENCE_LABELS: Record<number, string> = {
  [CopilotLicence.YesAll]: 'Yes, all users',
  [CopilotLicence.Some]: 'Some users',
  [CopilotLicence.No]: 'No',
  [CopilotLicence.NotSure]: 'Not sure',
};

export const SENSITIVITY_LABELS: Record<number, string> = {
  [Sensitivity.None]: 'No sensitive data',
  [Sensitivity.Personal]: 'Personal information',
  [Sensitivity.Financial]: 'Financial information',
  [Sensitivity.Regulated]: 'Regulated or confidential',
  [Sensitivity.NotSure]: 'Not sure',
};

export const URGENCY_LABELS: Record<number, string> = {
  [Urgency.Exploring]: 'Exploring the idea',
  [Urgency.Within6Months]: 'Within 6 months',
  [Urgency.Within3Months]: 'Within 3 months',
  [Urgency.AsSoonAsPossible]: 'As soon as possible',
};

export const SYSTEM_TYPE_LABELS: Record<number, string> = {
  [SystemType.Microsoft365]: 'Microsoft 365 app',
  [SystemType.DataverseDynamics]: 'Dataverse or Dynamics 365',
  [SystemType.SAP]: 'SAP',
  [SystemType.ServiceNow]: 'ServiceNow',
  [SystemType.Salesforce]: 'Salesforce',
  [SystemType.CustomApiDatabase]: 'Custom API or database',
  [SystemType.WebsitePortal]: 'Website or portal',
  [SystemType.Other]: 'Other',
};

export const SYSTEM_ACCESS_LABELS: Record<number, string> = {
  [SystemAccess.Read]: 'Read',
  [SystemAccess.Write]: 'Write',
  [SystemAccess.ReadWrite]: 'Read and write',
  [SystemAccess.NotSure]: 'Not sure',
};

export const YES_NO_UNKNOWN_LABELS: Record<number, string> = {
  [YesNoUnknown.Yes]: 'Yes',
  [YesNoUnknown.No]: 'No',
  [YesNoUnknown.NotSure]: 'Not sure',
};

export const VALUE_DRIVER_LABELS: Record<number, string> = {
  [ValueDriver.TimeSaved]: 'Time saved',
  [ValueDriver.CostReduction]: 'Cost reduction',
  [ValueDriver.RevenueGrowth]: 'Revenue growth',
  [ValueDriver.RiskCompliance]: 'Risk / compliance',
  [ValueDriver.CustomerExperience]: 'Customer experience',
  [ValueDriver.EmployeeExperience]: 'Employee experience',
};

export const ANNUAL_VALUE_BAND_LABELS: Record<number, string> = {
  [AnnualValueBand.Under10K]: 'Under 10,000',
  [AnnualValueBand.From10KTo50K]: '10,000 to 50,000',
  [AnnualValueBand.From50KTo250K]: '50,000 to 250,000',
  [AnnualValueBand.From250KTo1M]: '250,000 to 1 million',
  [AnnualValueBand.Over1M]: 'Over 1 million',
  [AnnualValueBand.NotSure]: 'Not sure',
};

export const STATUS_ORDER: StatusValue[] = [
  Status.Submitted,
  Status.InReview,
  Status.NeedsInfo,
  Status.Approved,
  Status.InBuild,
  Status.Live,
  Status.Declined,
  Status.Draft,
];

export const TOOL_OPTIONS = Object.values(AgenticTool);
export const STATUS_OPTIONS = STATUS_ORDER;
export const CREDIT_OPTIONS = Object.values(CreditBand);
export const AUDIENCE_OPTIONS = Object.values(Audience);
export const VALUE_DRIVER_OPTIONS = Object.values(ValueDriver);
export const APP_PLATFORM_OPTIONS = Object.values(AppPlatform);
export const DATA_STORE_OPTIONS = Object.values(DataStore);

// Muted business palette for data (status, bands, tools). The four Microsoft logo colours are kept
// for the logo only, never for data.
export const DATA_COLORS = {
  blue: '#0F6CBD',
  navy: '#1B3A5C',
  teal: '#03787C',
  green: '#107C10',
  darkGreen: '#0B5A08',
  amber: '#B7791F',
  orange: '#C4501A',
  red: '#B10E1C',
  purple: '#6B4FA0',
  grey: '#8A8886',
} as const;

export const STATUS_COLORS: Record<number, string> = {
  [Status.Draft]: DATA_COLORS.grey,
  [Status.Submitted]: DATA_COLORS.blue,
  [Status.InReview]: DATA_COLORS.purple,
  [Status.NeedsInfo]: DATA_COLORS.amber,
  [Status.Approved]: DATA_COLORS.green,
  [Status.InBuild]: DATA_COLORS.teal,
  [Status.Live]: DATA_COLORS.darkGreen,
  [Status.Declined]: DATA_COLORS.red,
};

export const CREDIT_COLORS: Record<number, string> = {
  [CreditBand.Included]: DATA_COLORS.grey,
  [CreditBand.Low]: DATA_COLORS.green,
  [CreditBand.Medium]: DATA_COLORS.amber,
  [CreditBand.High]: DATA_COLORS.red,
};

export const TOOL_COLORS: Record<number, string> = {
  [AgenticTool.Microsoft365Copilot]: DATA_COLORS.blue,
  [AgenticTool.CopilotCowork]: DATA_COLORS.purple,
  [AgenticTool.AgentBuilder]: DATA_COLORS.teal,
  [AgenticTool.CopilotStudioStandard]: DATA_COLORS.navy,
  [AgenticTool.CopilotStudioMicrosoft]: DATA_COLORS.orange,
  [AgenticTool.MicrosoftFoundry]: DATA_COLORS.darkGreen,
  [AgenticTool.PowerAutomate]: DATA_COLORS.grey,
  [AgenticTool.CopilotStudioCustomerConversation]: DATA_COLORS.amber,
};

export const DEFAULT_TOOL_GUIDE_URL =
  'https://blue-hill-0cabcc90f.5.azurestaticapps.net/which-agentic-tool.html';
export const DEFAULT_CREDITS_GUIDE_URL =
  'https://blue-hill-0cabcc90f.5.azurestaticapps.net/copilot-studio-credits-explainer-extended.html';

export interface TargetSystem {
  id: string;
  useCaseId: string | null;
  name: string;
  type: number | null;
  access: number | null;
  connectorAvailable: number | null;
}

export interface UseCaseRecord {
  raw: Sams_usecases;
  id: string;
  number: string | null;
  title: string;
  submitterEmail: string;
  createdById: string | null;
  problemStatement: string | null;
  desiredOutcome: string | null;
  currentProcess: string | null;
  exampleRequest: string | null;
  hoursSavedPerMonth: number | null;
  audience: number | null;
  usersBand: number | null;
  usageFrequency: number | null;
  dataSources: number[];
  capabilities: number[];
  predictability: number | null;
  documentHeavy: boolean | null;
  usageChannel: number | null;
  copilotLicence: number | null;
  sensitivity: number | null;
  urgency: number | null;
  recommendedTool: number | null;
  alternativeTool: number | null;
  rationale: string | null;
  creditBand: number | null;
  estimatedMonthlyCredits: number | null;
  creditDrivers: string | null;
  complexity: number | null;
  confidence: number | null;
  assumptions: string | null;
  needsApp: number | null;
  recommendedAppPlatform: number | null;
  needsNewDataStore: number | null;
  recommendedDataStore: number | null;
  solutionShapeRationale: string | null;
  valueScore: number | null;
  feasibilityScore: number | null;
  priorityScore: number | null;
  valueDrivers: number[];
  costSavingsBand: number | null;
  revenueImpactBand: number | null;
  /** Agent's estimate, in the record's transaction currency. */
  estimatedAnnualValue: number | null;
  estimatedAnnualValueBase: number | null;
  /** Set by CoE reviewers, in the record's transaction currency. */
  validatedAnnualValue: number | null;
  validatedAnnualValueBase: number | null;
  valueConfidence: number | null;
  valueNotes: string | null;
  /** ISO 4217 code of the record's transaction currency, when it can be resolved. */
  currencyCode: string | null;
  currencyName: string | null;
  exchangeRate: number | null;
  rubricVersion: string | null;
  status: number | null;
  reviewedBy: string | null;
  finalTool: number | null;
  finalAppPlatform: number | null;
  finalDataStore: number | null;
  reviewerNotes: string | null;
  infoNeeded: string | null;
  decisionDate: string | null;
  conversationSummary: string | null;
  conversationId: string | null;
  createdOn: string | null;
  systems: TargetSystem[];
}

export interface AppConfig {
  intakeAgentUrl: string;
  toolGuideUrl: string;
  creditsGuideUrl: string;
}

function text(value: string | undefined): string | null {
  return value && value.trim().length > 0 ? value : null;
}

function numeric(value: unknown): number | null {
  return typeof value === 'number' ? value : null;
}

export function parseMultiChoice(value: unknown): number[] {
  if (typeof value === 'number') return [value];
  if (typeof value !== 'string' || !value) return [];
  return value
    .split(',')
    .map((part) => Number(part.trim()))
    .filter((part) => Number.isFinite(part) && part >= 0);
}

const FORMATTED_VALUE = '@OData.Community.Display.V1.FormattedValue';

function formattedValue(row: Sams_usecases, column: string): string | null {
  const value = (row as unknown as Record<string, unknown>)[`${column}${FORMATTED_VALUE}`];
  return typeof value === 'string' ? text(value) : null;
}

const currencyCodes = new Map<string, string | null>();

/** Resolves an ISO 4217 code from a Dataverse currency name such as "Canadian Dollar". */
export function currencyCodeFromName(name: string | null): string | null {
  const key = name?.trim().toLowerCase();
  if (!key) return null;
  if (currencyCodes.has(key)) return currencyCodes.get(key) ?? null;
  let code: string | null = /^[a-z]{3}$/.test(key) ? key.toUpperCase() : null;
  if (!code) {
    try {
      const names = new Intl.DisplayNames(['en'], { type: 'currency' });
      code = Intl.supportedValuesOf('currency').find((iso) => names.of(iso)?.toLowerCase() === key) ?? null;
    } catch {
      code = null;
    }
  }
  currencyCodes.set(key, code);
  return code;
}

function toBase(value: number | null, base: number | null, exchangeRate: number | null): number | null {
  if (base !== null) return base;
  return value !== null && exchangeRate ? value / exchangeRate : null;
}

/** CoE's final app platform when set, otherwise the intake agent's recommendation. */
export function appPlatform(record: UseCaseRecord): number | null {
  return record.finalAppPlatform ?? record.recommendedAppPlatform;
}

/** CoE's final data store when set, otherwise the intake agent's recommendation. */
export function dataStore(record: UseCaseRecord): number | null {
  return record.finalDataStore ?? record.recommendedDataStore;
}

/** Validated value when the CoE has set one, otherwise the agent's estimate (transaction currency). */
export function annualValue(record: UseCaseRecord): number | null {
  return record.validatedAnnualValue ?? record.estimatedAnnualValue;
}

/** Same as annualValue but in the environment's base currency, for portfolio sums and sorting. */
export function annualValueBase(record: UseCaseRecord): number | null {
  return record.validatedAnnualValue !== null
    ? record.validatedAnnualValueBase
    : record.estimatedAnnualValueBase;
}

/**
 * Base currency code, inferred from a record whose exchange rate is 1 (transaction currency equals
 * the base currency). Returns null when it cannot be inferred.
 */
export function baseCurrencyCode(records: UseCaseRecord[]): string | null {
  return records.find((record) => record.exchangeRate === 1 && record.currencyCode)?.currencyCode ?? null;
}

export function labelFor(
  labels: Record<number, string>,
  value: number | null | undefined,
  fallback = 'Not set',
): string {
  return typeof value === 'number' ? (labels[value] ?? fallback) : fallback;
}

export function labelsFor(labels: Record<number, string>, values: number[]): string[] {
  return values.map((value) => labels[value] ?? String(value));
}

export function toTargetSystem(row: Sams_usecasesystems): TargetSystem {
  return {
    id: row.sams_usecasesystemid,
    useCaseId: row._sams_usecaseid_value ?? null,
    name: text(row.sams_name) ?? 'Unnamed system',
    type: numeric(row.sams_systemtype),
    access: numeric(row.sams_access),
    connectorAvailable: numeric(row.sams_connectoravailable),
  };
}

export function toUseCase(row: Sams_usecases, systems: TargetSystem[]): UseCaseRecord {
  const exchangeRate = numeric(row.exchangerate);
  const estimatedAnnualValue = numeric(row.sams_estimatedannualvalue);
  const validatedAnnualValue = numeric(row.sams_validatedannualvalue);
  const currencyName =
    text(row.transactioncurrencyidname) ?? formattedValue(row, '_transactioncurrencyid_value');
  return {
    raw: row,
    id: row.sams_usecaseid,
    number: text(row.sams_usecasenumber),
    title: text(row.sams_name) ?? 'Untitled idea',
    submitterEmail: text(row.sams_submitteremail) ?? '',
    createdById: text(row._createdby_value),
    problemStatement: text(row.sams_problemstatement),
    desiredOutcome: text(row.sams_desiredoutcome),
    currentProcess: text(row.sams_currentprocess),
    exampleRequest: text(row.sams_examplerequest),
    hoursSavedPerMonth: numeric(row.sams_hourssavedpermonth),
    audience: numeric(row.sams_audience),
    usersBand: numeric(row.sams_usersband),
    usageFrequency: numeric(row.sams_usagefrequency),
    dataSources: parseMultiChoice(row.sams_datasources),
    capabilities: parseMultiChoice(row.sams_capabilities),
    predictability: numeric(row.sams_predictability),
    documentHeavy: typeof row.sams_documentheavy === 'boolean' ? row.sams_documentheavy : null,
    usageChannel: numeric(row.sams_usagechannel),
    copilotLicence: numeric(row.sams_copilotlicence),
    sensitivity: numeric(row.sams_sensitivity),
    urgency: numeric(row.sams_urgency),
    recommendedTool: numeric(row.sams_recommendedtool),
    alternativeTool: numeric(row.sams_alternativetool),
    rationale: text(row.sams_rationale),
    creditBand: numeric(row.sams_creditband),
    estimatedMonthlyCredits: numeric(row.sams_estimatedmonthlycredits),
    creditDrivers: text(row.sams_creditdrivers),
    complexity: numeric(row.sams_complexity),
    confidence: numeric(row.sams_confidence),
    assumptions: text(row.sams_assumptions),
    needsApp: numeric(row.sams_needsapp),
    recommendedAppPlatform: numeric(row.sams_recommendedappplatform),
    needsNewDataStore: numeric(row.sams_needsnewdatastore),
    recommendedDataStore: numeric(row.sams_recommendeddatastore),
    solutionShapeRationale: text(row.sams_solutionshaperationale),
    valueScore: numeric(row.sams_valuescore),
    feasibilityScore: numeric(row.sams_feasibilityscore),
    priorityScore: numeric(row.sams_priorityscore),
    valueDrivers: parseMultiChoice(row.sams_valuedrivers),
    costSavingsBand: numeric(row.sams_costsavingsband),
    revenueImpactBand: numeric(row.sams_revenueimpactband),
    estimatedAnnualValue,
    estimatedAnnualValueBase: toBase(
      estimatedAnnualValue,
      numeric(row.sams_estimatedannualvalue_base),
      exchangeRate,
    ),
    validatedAnnualValue,
    validatedAnnualValueBase: toBase(
      validatedAnnualValue,
      numeric(row.sams_validatedannualvalue_base),
      exchangeRate,
    ),
    valueConfidence: numeric(row.sams_valueconfidence),
    valueNotes: text(row.sams_valuenotes),
    currencyCode: currencyCodeFromName(currencyName),
    currencyName,
    exchangeRate,
    rubricVersion: text(row.sams_rubricversion),
    status: numeric(row.sams_status),
    reviewedBy: text(row.sams_reviewedby),
    finalTool: numeric(row.sams_finaltool),
    finalAppPlatform: numeric(row.sams_finalappplatform),
    finalDataStore: numeric(row.sams_finaldatastore),
    reviewerNotes: text(row.sams_reviewernotes),
    infoNeeded: text(row.sams_infoneeded),
    decisionDate: text(row.sams_decisiondate),
    conversationSummary: text(row.sams_conversationsummary),
    conversationId: text(row.sams_conversationid),
    createdOn: text(row.createdon),
    systems: systems.filter((system) => system.useCaseId === row.sams_usecaseid),
  };
}
