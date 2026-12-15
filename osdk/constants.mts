export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-8160" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-816-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.foodprocessingmachineoperations" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco8160" as const;
export const ONTOLOGY_DISPLAY_NAME = "Food Processing Machine Operations" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISCO-08 8160 food and related products machine operators, modelling robot-monitored production lines with governor-gated actions, temperature sampling, and batch traceability." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/food-processing-machine-operations-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ProductionLine": "lineId",
  "EquipmentZone": "zoneId",
  "TemperatureSample": "sampleId",
  "BatchRecord": "batchId",
  "GovernorGate": "gateId",
  "OperatorCredential": "operatorId"
} as const;
export const ACTION_BINDINGS = {
  "record-temperature-sample": {
    "objectType": "TemperatureSample",
    "primaryKey": "sampleId"
  },
  "open-production-batch": {
    "objectType": "BatchRecord",
    "primaryKey": "batchId"
  },
  "close-production-batch": {
    "objectType": "BatchRecord",
    "primaryKey": "batchId"
  },
  "approve-governor-gate": {
    "objectType": "GovernorGate",
    "primaryKey": "gateId"
  },
  "calibrate-equipment-zone": {
    "objectType": "EquipmentZone",
    "primaryKey": "zoneId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
