export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-7316" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-731-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.signdecorativecraftworkshopcoordination" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco7316" as const;
export const ONTOLOGY_DISPLAY_NAME = "Sign & Decorative Craft Workshop Coordination" as const;
export const ONTOLOGY_SUMMARY = "Ontology for scheduling, crew management, and supply coordination in a signwriting, decorative-painting, engraving and etching workshop governed by an autonomous actor with governor oversight." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/sign-decorative-craft-workshop-coordination-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "WorkshopCrew": "entityId",
  "CraftTask": "entityId",
  "SupplyOrder": "entityId",
  "GovernorDecision": "entityId",
  "AuditLedgerEntry": "entityId",
  "WorkshopSchedule": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-workshop-crew": {
    "objectType": "WorkshopCrew",
    "primaryKey": "entityId"
  },
  "schedule-craft-task": {
    "objectType": "CraftTask",
    "primaryKey": "entityId"
  },
  "place-supply-order": {
    "objectType": "SupplyOrder",
    "primaryKey": "entityId"
  },
  "approve-governor-decision": {
    "objectType": "GovernorDecision",
    "primaryKey": "entityId"
  },
  "publish-workshop-schedule": {
    "objectType": "WorkshopSchedule",
    "primaryKey": "entityId"
  },
  "complete-craft-task": {
    "objectType": "CraftTask",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
