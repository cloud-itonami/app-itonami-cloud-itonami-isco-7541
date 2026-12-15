export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-7541" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-754-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.diveoperationcoordination" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco7541" as const;
export const ONTOLOGY_DISPLAY_NAME = "Underwater Dive Operation Scheduling & Logistics Coordination" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISCO-08 7541 (Underwater Divers): governs dive-operation scheduling, crew assignment, safety-concern flagging, and gas/equipment supply coordination under a governor-gated actor that neve" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/dive-operation-coordination-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "DiveOperation": "operationId",
  "DiveCrewMember": "crewMemberId",
  "SafetyConcern": "concernId",
  "GasSupplyOrder": "orderId",
  "DiveEquipmentItem": "equipmentId",
  "CoordinationLogEntry": "logEntryId"
} as const;
export const ACTION_BINDINGS = {
  "schedule-dive-operation": {
    "objectType": "DiveOperation",
    "primaryKey": "operationId"
  },
  "assign-crew-to-operation": {
    "objectType": "DiveCrewMember",
    "primaryKey": "crewMemberId"
  },
  "flag-safety-concern": {
    "objectType": "SafetyConcern",
    "primaryKey": "concernId"
  },
  "coordinate-gas-supply-order": {
    "objectType": "GasSupplyOrder",
    "primaryKey": "orderId"
  },
  "record-equipment-inspection": {
    "objectType": "DiveEquipmentItem",
    "primaryKey": "equipmentId"
  },
  "append-coordination-log": {
    "objectType": "CoordinationLogEntry",
    "primaryKey": "logEntryId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
