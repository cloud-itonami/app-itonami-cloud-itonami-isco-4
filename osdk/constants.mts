export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-4" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-4-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.isco4clericalsupport" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco4" as const;
export const ONTOLOGY_DISPLAY_NAME = "ISCO Major 4 — Clerical Support Workers" as const;
export const ONTOLOGY_SUMMARY = "Ontology for managing clerical support workflows, record-keeping, and operator governance within the ISCO-08 major group 4 domain." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/isco4-clerical-support-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ClericalTaskRecord": "entityId",
  "IntakeFormBundle": "entityId",
  "RecordBoxDelivery": "entityId",
  "OperatorProfile": "entityId",
  "AuditLedgerEntry": "entityId",
  "HermesJobSchedule": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "assign-clerical-task": {
    "objectType": "ClericalTaskRecord",
    "primaryKey": "entityId"
  },
  "archive-intake-bundle": {
    "objectType": "IntakeFormBundle",
    "primaryKey": "entityId"
  },
  "dispatch-record-box": {
    "objectType": "RecordBoxDelivery",
    "primaryKey": "entityId"
  },
  "deactivate-operator": {
    "objectType": "OperatorProfile",
    "primaryKey": "entityId"
  },
  "verify-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  },
  "enable-hermes-job": {
    "objectType": "HermesJobSchedule",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
