import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objWorkshopCrew = defineObject({
  apiName: "WorkshopCrew",
  displayName: "Workshop Crew",
  pluralDisplayName: "Workshop Crews",
  description: "A registered crew of signwriting, decorative-painting, engraving or etching workers operating under the workshop coordination practice.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    crewName: str(),
    iscoCode: str(),
    memberCount: int(),
    activeSince: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCraftTask = defineObject({
  apiName: "CraftTask",
  displayName: "Craft Task",
  pluralDisplayName: "Craft Tasks",
  description: "A discrete signwriting, decorative-painting, engraving or etching task scheduled within the workshop.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    taskTitle: str(),
    craftCategory: str(),
    estimatedHours: dbl(),
    scheduledStart: ts(),
    isCompleted: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplyOrder = defineObject({
  apiName: "SupplyOrder",
  displayName: "Supply Order",
  pluralDisplayName: "Supply Orders",
  description: "A procurement order for materials and consumables required by craft tasks (paints, etching chemicals, signage substrates, etc.).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    orderReference: str(),
    materialType: str(),
    quantity: int(),
    unitCost: dbl(),
    orderedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorDecision = defineObject({
  apiName: "GovernorDecision",
  displayName: "Governor Decision",
  pluralDisplayName: "Governor Decisions",
  description: "An autonomous or human-in-the-loop decision record produced by the SignCraftGovernor during the govern phase of the actor pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionType: str(),
    governorRationale: str(),
    riskScore: dbl(),
    decidedAt: ts(),
    requiresApproval: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable audit record capturing state transitions, decisions, and actions within the workshop coordination system.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    eventAction: str(),
    actorIdentity: str(),
    occurredAt: ts(),
    payloadHash: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWorkshopSchedule = defineObject({
  apiName: "WorkshopSchedule",
  displayName: "Workshop Schedule",
  pluralDisplayName: "Workshop Schedules",
  description: "A time-bounded schedule aggregating craft tasks and crew assignments for a given production period.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    scheduleLabel: str(),
    periodStart: ts(),
    periodEnd: ts(),
    totalPlannedHours: dbl(),
    isPublished: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCrewAssignedToTask = defineLink({
  apiName: "crewAssignedToTask",
  one: {
    object: objWorkshopCrew,
    metadata: {
      apiName: "assignedTasks",
      displayName: "assignedTasks",
      pluralDisplayName: "assignedTasks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCraftTask,
    metadata: {
      apiName: "assignedCrews",
      displayName: "assignedCrews",
      pluralDisplayName: "assignedCrews",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTaskRequiresSupply = defineLink({
  apiName: "taskRequiresSupply",
  one: {
    object: objCraftTask,
    metadata: {
      apiName: "requiredSupplies",
      displayName: "requiredSupplies",
      pluralDisplayName: "requiredSupplies",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSupplyOrder,
    metadata: {
      apiName: "supportingTasks",
      displayName: "supportingTasks",
      pluralDisplayName: "supportingTasks",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorReviewedTask = defineLink({
  apiName: "governorReviewedTask",
  one: {
    object: objGovernorDecision,
    metadata: {
      apiName: "reviewedTasks",
      displayName: "reviewedTasks",
      pluralDisplayName: "reviewedTasks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCraftTask,
    metadata: {
      apiName: "governorDecisions",
      displayName: "governorDecisions",
      pluralDisplayName: "governorDecisions",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkScheduleContainsTask = defineLink({
  apiName: "scheduleContainsTask",
  one: {
    object: objWorkshopSchedule,
    metadata: {
      apiName: "scheduledTasks",
      displayName: "scheduledTasks",
      pluralDisplayName: "scheduledTasks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCraftTask,
    metadata: {
      apiName: "containingSchedules",
      displayName: "containingSchedules",
      pluralDisplayName: "containingSchedules",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkLedgerRecordsDecision = defineLink({
  apiName: "ledgerRecordsDecision",
  one: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "recordedDecisions",
      displayName: "recordedDecisions",
      pluralDisplayName: "recordedDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorDecision,
    metadata: {
      apiName: "sourceEntries",
      displayName: "sourceEntries",
      pluralDisplayName: "sourceEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterWorkshopCrew = defineCreateObjectAction({
  objectType: objWorkshopCrew,
  apiName: "register-workshop-crew",
  displayName: "Register Workshop Crew",
  description: "Registers a new crew of signwriting, decorative-painting, engraving or etching workers into the workshop coordination system.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    crewName: reqStr(),
    iscoCode: reqStr(),
    memberCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleCraftTask = defineCreateObjectAction({
  objectType: objCraftTask,
  apiName: "schedule-craft-task",
  displayName: "Schedule Craft Task",
  description: "Creates and schedules a new craft task with estimated hours, category, and start time within the workshop.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    taskTitle: reqStr(),
    craftCategory: reqStr(),
    estimatedHours: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPlaceSupplyOrder = defineCreateObjectAction({
  objectType: objSupplyOrder,
  apiName: "place-supply-order",
  displayName: "Place Supply Order",
  description: "Initiates a procurement order for materials and consumables needed by upcoming craft tasks.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    orderReference: reqStr(),
    materialType: reqStr(),
    quantity: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveGovernorDecision = defineCreateObjectAction({
  objectType: objGovernorDecision,
  apiName: "approve-governor-decision",
  displayName: "Approve Governor Decision",
  description: "Human-in-the-loop approval of a governor decision that was flagged as requiring escalation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionType: reqStr(),
    governorRationale: reqStr(),
    riskScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishWorkshopSchedule = defineCreateObjectAction({
  objectType: objWorkshopSchedule,
  apiName: "publish-workshop-schedule",
  displayName: "Publish Workshop Schedule",
  description: "Publishes a workshop schedule to assigned crews, making task assignments visible to the production team.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    scheduleLabel: reqStr(),
    periodStart: reqTs(),
    periodEnd: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteCraftTask = defineCreateObjectAction({
  objectType: objCraftTask,
  apiName: "complete-craft-task",
  displayName: "Complete Craft Task",
  description: "Marks a craft task as completed and triggers audit ledger recording of the completion event.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    taskTitle: reqStr(),
    craftCategory: reqStr(),
    estimatedHours: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
