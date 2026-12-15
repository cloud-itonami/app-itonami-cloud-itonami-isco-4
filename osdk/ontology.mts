import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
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

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-4 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objClericalTaskRecord = defineObject({
  apiName: "ClericalTaskRecord",
  displayName: "Clerical Task Record",
  pluralDisplayName: "Clerical Task Records",
  description: "A discrete clerical task instance tracked within the ISCO-4 workflow pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    taskCode: str(),
    status: str(),
    priority: int(),
    assignedOperatorId: str(),
    completedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIntakeFormBundle = defineObject({
  apiName: "IntakeFormBundle",
  displayName: "Intake Form Bundle",
  pluralDisplayName: "Intake Form Bundles",
  description: "A grouped set of intake forms used during clerical data entry workflows.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    bundleCode: str(),
    formCount: int(),
    isArchived: bool(),
    lastModifiedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRecordBoxDelivery = defineObject({
  apiName: "RecordBoxDelivery",
  displayName: "Record Box Delivery",
  pluralDisplayName: "Record Box Deliverys",
  description: "A physical or digital record box delivery event in the clerical pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    boxLabel: str(),
    destinationCode: str(),
    weightKg: dbl(),
    isDelivered: bool(),
    dispatchedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOperatorProfile = defineObject({
  apiName: "OperatorProfile",
  displayName: "Operator Profile",
  pluralDisplayName: "Operator Profiles",
  description: "Profile record for a clerical operator within the ISCO-4 workflow system.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operatorName: str(),
    iscoSubGroup: str(),
    certificationLevel: int(),
    isActive: bool(),
    joinedAt: ts(),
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
  description: "An immutable audit trail entry recording clerical workflow actions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actionCode: str(),
    actorId: str(),
    targetEntityId: str(),
    occurredAt: ts(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHermesJobSchedule = defineObject({
  apiName: "HermesJobSchedule",
  displayName: "Hermes Job Schedule",
  pluralDisplayName: "Hermes Job Schedules",
  description: "Scheduled job configuration for the Hermes bot profile managing ISCO-4 workflows.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    jobName: str(),
    cronExpression: str(),
    isEnabled: bool(),
    lastRunAt: ts(),
    runCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkOperatorAssignedTasks = defineLink({
  apiName: "operatorAssignedTasks",
  one: {
    object: objOperatorProfile,
    metadata: {
      apiName: "assignedTasks",
      displayName: "assignedTasks",
      pluralDisplayName: "assignedTasks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objClericalTaskRecord,
    metadata: {
      apiName: "assignedOperator",
      displayName: "assignedOperator",
      pluralDisplayName: "assignedOperator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTaskReferencesFormBundle = defineLink({
  apiName: "taskReferencesFormBundle",
  one: {
    object: objClericalTaskRecord,
    metadata: {
      apiName: "referencedBundles",
      displayName: "referencedBundles",
      pluralDisplayName: "referencedBundles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIntakeFormBundle,
    metadata: {
      apiName: "referencingTask",
      displayName: "referencingTask",
      pluralDisplayName: "referencingTask",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFormBundleContainsDelivery = defineLink({
  apiName: "formBundleContainsDelivery",
  one: {
    object: objIntakeFormBundle,
    metadata: {
      apiName: "containedDeliveries",
      displayName: "containedDeliveries",
      pluralDisplayName: "containedDeliveries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRecordBoxDelivery,
    metadata: {
      apiName: "containingBundle",
      displayName: "containingBundle",
      pluralDisplayName: "containingBundle",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAuditEntryTracksTask = defineLink({
  apiName: "auditEntryTracksTask",
  one: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "trackedTasks",
      displayName: "trackedTasks",
      pluralDisplayName: "trackedTasks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objClericalTaskRecord,
    metadata: {
      apiName: "trackingEntry",
      displayName: "trackingEntry",
      pluralDisplayName: "trackingEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHermesJobMonitorsOperator = defineLink({
  apiName: "hermesJobMonitorsOperator",
  one: {
    object: objHermesJobSchedule,
    metadata: {
      apiName: "monitoredOperators",
      displayName: "monitoredOperators",
      pluralDisplayName: "monitoredOperators",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOperatorProfile,
    metadata: {
      apiName: "monitoredByJob",
      displayName: "monitoredByJob",
      pluralDisplayName: "monitoredByJob",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionAssignClericalTask = defineCreateObjectAction({
  objectType: objClericalTaskRecord,
  apiName: "assign-clerical-task",
  displayName: "Assign Clerical Task",
  description: "Assigns a clerical task to an operator and updates the task status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    taskCode: reqStr(),
    status: reqStr(),
    priority: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionArchiveIntakeBundle = defineCreateObjectAction({
  objectType: objIntakeFormBundle,
  apiName: "archive-intake-bundle",
  displayName: "Archive Intake Bundle",
  description: "Marks an intake form bundle as archived and logs the action to the audit ledger.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    bundleCode: reqStr(),
    formCount: reqInt(),
    isArchived: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchRecordBox = defineCreateObjectAction({
  objectType: objRecordBoxDelivery,
  apiName: "dispatch-record-box",
  displayName: "Dispatch Record Box",
  description: "Initiates the dispatch of a record box delivery and records the dispatch timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    boxLabel: reqStr(),
    destinationCode: reqStr(),
    weightKg: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeactivateOperator = defineCreateObjectAction({
  objectType: objOperatorProfile,
  apiName: "deactivate-operator",
  displayName: "Deactivate Operator",
  description: "Deactivates an operator profile and reassigns any pending tasks.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    operatorName: reqStr(),
    iscoSubGroup: reqStr(),
    certificationLevel: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "verify-audit-entry",
  displayName: "Verify Audit Entry",
  description: "Marks an audit ledger entry as verified after review.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actionCode: reqStr(),
    actorId: reqStr(),
    targetEntityId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEnableHermesJob = defineCreateObjectAction({
  objectType: objHermesJobSchedule,
  apiName: "enable-hermes-job",
  displayName: "Enable Hermes Job",
  description: "Enables a scheduled Hermes job and validates the cron expression.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    jobName: reqStr(),
    cronExpression: reqStr(),
    isEnabled: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
