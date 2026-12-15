export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-mlt" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.maltapublicprocuremententry" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Mlt" as const;
export const ONTOLOGY_DISPLAY_NAME = "Malta Public-Sector Market-Entry & Procurement Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for an already-incorporated operator navigating Malta public-procurement market entry, covering statutory registration, tender-phase tracking, and compliance governance under the Pub" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/malta-public-procurement-entry-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "IncorporatedOperator": "entityId",
  "ProcurementPhase": "phaseId",
  "TenderRecord": "tenderId",
  "ComplianceObligation": "obligationId",
  "StatuteCatalogEntry": "catalogEntryId",
  "GovernanceDecision": "decisionId"
} as const;
export const ACTION_BINDINGS = {
  "register-operator-eligibility": {
    "objectType": "IncorporatedOperator",
    "primaryKey": "entityId"
  },
  "advance-tender-phase": {
    "objectType": "TenderRecord",
    "primaryKey": "tenderId"
  },
  "clear-compliance-obligation": {
    "objectType": "ComplianceObligation",
    "primaryKey": "obligationId"
  },
  "record-governance-decision": {
    "objectType": "GovernanceDecision",
    "primaryKey": "decisionId"
  },
  "catalog-statute-entry": {
    "objectType": "StatuteCatalogEntry",
    "primaryKey": "catalogEntryId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
