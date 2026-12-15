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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-8160 under ADR-2608130100 and ADR-0093.",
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

export const objProductionLine = defineObject({
  apiName: "ProductionLine",
  displayName: "Production Line",
  pluralDisplayName: "Production Lines",
  description: "A physical food processing line monitored by a robot, containing equipment zones and governed by the Food Processing Governor.",
  primaryKeyPropertyApiName: "lineId",
  titlePropertyApiName: "lineId",
  implementsInterfaces: interfaceMapping,
  properties: {
    lineId: str(),
    lineName: str(),
    facilityLocation: str(),
    isActive: bool(),
    lastInspection: ts(),
    batchId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEquipmentZone = defineObject({
  apiName: "EquipmentZone",
  displayName: "Equipment Zone",
  pluralDisplayName: "Equipment Zones",
  description: "A defined zone within a production line, classified by risk level (e.g., cutting, mixing, allergen cross-contact).",
  primaryKeyPropertyApiName: "zoneId",
  titlePropertyApiName: "zoneId",
  implementsInterfaces: interfaceMapping,
  properties: {
    zoneId: str(),
    zoneName: str(),
    riskLevel: str(),
    allergenPresent: bool(),
    lastCalibration: ts(),
    lineId: str(),
    gateId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTemperatureSample = defineObject({
  apiName: "TemperatureSample",
  displayName: "Temperature Sample",
  pluralDisplayName: "Temperature Samples",
  description: "A single temperature measurement taken by the monitoring robot during production.",
  primaryKeyPropertyApiName: "sampleId",
  titlePropertyApiName: "sampleId",
  implementsInterfaces: interfaceMapping,
  properties: {
    sampleId: str(),
    measuredTempCelsius: dbl(),
    sampleTimestamp: ts(),
    isWithinSpec: bool(),
    robotId: str(),
    zoneId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBatchRecord = defineObject({
  apiName: "BatchRecord",
  displayName: "Batch Record",
  pluralDisplayName: "Batch Records",
  description: "A production batch tracked through the line, with associated samples, zones, and operator sign-offs.",
  primaryKeyPropertyApiName: "batchId",
  titlePropertyApiName: "batchId",
  implementsInterfaces: interfaceMapping,
  properties: {
    batchId: str(),
    productName: str(),
    quantityUnits: int(),
    operatorId: str(),
    batchStart: ts(),
    batchEnd: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorGate = defineObject({
  apiName: "GovernorGate",
  displayName: "Governor Gate",
  pluralDisplayName: "Governor Gates",
  description: "A governance checkpoint that gates robot-proposed actions based on risk level and human sign-off requirements.",
  primaryKeyPropertyApiName: "gateId",
  titlePropertyApiName: "gateId",
  implementsInterfaces: interfaceMapping,
  properties: {
    gateId: str(),
    gateName: str(),
    requiresHumanSignoff: bool(),
    governorProfile: str(),
    lastGateCheck: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOperatorCredential = defineObject({
  apiName: "OperatorCredential",
  displayName: "Operator Credential",
  pluralDisplayName: "Operator Credentials",
  description: "Identity and credential record for the human food processing machine operator (ISCO-08 8160).",
  primaryKeyPropertyApiName: "operatorId",
  titlePropertyApiName: "operatorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    operatorId: str(),
    operatorName: str(),
    iscoCode: str(),
    certificationLevel: str(),
    credentialIssued: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkLineContainsZone = defineLink({
  apiName: "lineContainsZone",
  one: {
    object: objProductionLine,
    metadata: {
      apiName: "zones",
      displayName: "zones",
      pluralDisplayName: "zones",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEquipmentZone,
    metadata: {
      apiName: "line",
      displayName: "line",
      pluralDisplayName: "line",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "lineId",
});

export const linkZoneHostsSample = defineLink({
  apiName: "zoneHostsSample",
  one: {
    object: objEquipmentZone,
    metadata: {
      apiName: "samples",
      displayName: "samples",
      pluralDisplayName: "samples",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTemperatureSample,
    metadata: {
      apiName: "zone",
      displayName: "zone",
      pluralDisplayName: "zone",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "zoneId",
});

export const linkBatchTrackedOnLine = defineLink({
  apiName: "batchTrackedOnLine",
  one: {
    object: objBatchRecord,
    metadata: {
      apiName: "batches",
      displayName: "batches",
      pluralDisplayName: "batches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProductionLine,
    metadata: {
      apiName: "line",
      displayName: "line",
      pluralDisplayName: "line",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "batchId",
});

export const linkGateGuardsZone = defineLink({
  apiName: "gateGuardsZone",
  one: {
    object: objGovernorGate,
    metadata: {
      apiName: "guardedZones",
      displayName: "guardedZones",
      pluralDisplayName: "guardedZones",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEquipmentZone,
    metadata: {
      apiName: "gate",
      displayName: "gate",
      pluralDisplayName: "gate",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "gateId",
});

export const linkOperatorSignsBatch = defineLink({
  apiName: "operatorSignsBatch",
  one: {
    object: objOperatorCredential,
    metadata: {
      apiName: "signedBatches",
      displayName: "signedBatches",
      pluralDisplayName: "signedBatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBatchRecord,
    metadata: {
      apiName: "operator",
      displayName: "operator",
      pluralDisplayName: "operator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "operatorId",
});

export const actionRecordTemperatureSample = defineCreateObjectAction({
  objectType: objTemperatureSample,
  apiName: "record-temperature-sample",
  displayName: "Record Temperature Sample",
  description: "Log a new temperature reading collected by the monitoring robot, including spec compliance check.",
  status: "active",
  parameterConfiguration: {
    sampleId: reqStr(),
    measuredTempCelsius: reqDbl(),
    sampleTimestamp: reqTs(),
    isWithinSpec: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionOpenProductionBatch = defineCreateObjectAction({
  objectType: objBatchRecord,
  apiName: "open-production-batch",
  displayName: "Open Production Batch",
  description: "Initiate a new production batch on a designated line, assigning the responsible operator.",
  status: "active",
  parameterConfiguration: {
    batchId: reqStr(),
    productName: reqStr(),
    quantityUnits: reqInt(),
    operatorId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCloseProductionBatch = defineCreateObjectAction({
  objectType: objBatchRecord,
  apiName: "close-production-batch",
  displayName: "Close Production Batch",
  description: "Finalize a batch record, triggering operator sign-off and archiving all associated samples.",
  status: "active",
  parameterConfiguration: {
    batchId: reqStr(),
    productName: reqStr(),
    quantityUnits: reqInt(),
    operatorId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveGovernorGate = defineCreateObjectAction({
  objectType: objGovernorGate,
  apiName: "approve-governor-gate",
  displayName: "Approve Governor Gate",
  description: "Human sign-off for a high or safety-critical action gated by the Food Processing Governor.",
  status: "active",
  parameterConfiguration: {
    gateId: reqStr(),
    gateName: reqStr(),
    requiresHumanSignoff: reqBool(),
    governorProfile: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCalibrateEquipmentZone = defineCreateObjectAction({
  objectType: objEquipmentZone,
  apiName: "calibrate-equipment-zone",
  displayName: "Calibrate Equipment Zone",
  description: "Record a calibration event for an equipment zone, updating the last calibration timestamp.",
  status: "active",
  parameterConfiguration: {
    zoneId: reqStr(),
    zoneName: reqStr(),
    riskLevel: reqStr(),
    allergenPresent: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
