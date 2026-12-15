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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-7541 under ADR-2608130100 and ADR-0093.",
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

export const objDiveOperation = defineObject({
  apiName: "DiveOperation",
  displayName: "Dive Operation",
  pluralDisplayName: "Dive Operations",
  description: "A scheduled underwater dive operation managed by the coordination actor. Records the operational plan, timing, and logistics state. The actor coordinates scheduling and logistics o",
  primaryKeyPropertyApiName: "operationId",
  titlePropertyApiName: "operationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    operationId: str(),
    scheduledStartTime: ts(),
    scheduledEndTime: ts(),
    targetDepthMeters: dbl(),
    operationStatus: str(),
    logisticsLocked: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDiveCrewMember = defineObject({
  apiName: "DiveCrewMember",
  displayName: "Dive Crew Member",
  pluralDisplayName: "Dive Crew Members",
  description: "An individual assigned to a dive operation. Tracks qualification status, certification validity, and scheduling assignment. The actor manages scheduling records but does not certif",
  primaryKeyPropertyApiName: "crewMemberId",
  titlePropertyApiName: "crewMemberId",
  implementsInterfaces: interfaceMapping,
  properties: {
    crewMemberId: str(),
    memberName: str(),
    certificationExpiry: ts(),
    qualificationLevel: str(),
    currentlyAssigned: bool(),
    operationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyConcern = defineObject({
  apiName: "SafetyConcern",
  displayName: "Safety Concern",
  pluralDisplayName: "Safety Concerns",
  description: "A flagged safety concern associated with a dive operation or crew member. Concerns are logged by the coordination actor for human review; the actor never resolves or dismisses safe",
  primaryKeyPropertyApiName: "concernId",
  titlePropertyApiName: "concernId",
  implementsInterfaces: interfaceMapping,
  properties: {
    concernId: str(),
    concernType: str(),
    severityLevel: int(),
    flaggedAt: ts(),
    resolvedByHuman: bool(),
    operationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGasSupplyOrder = defineObject({
  apiName: "GasSupplyOrder",
  displayName: "Gas Supply Order",
  pluralDisplayName: "Gas Supply Orders",
  description: "An order for breathing-gas mixtures required by a dive operation. Tracks supply-chain coordination, delivery scheduling, and gas-mix specifications. The actor coordinates orders bu",
  primaryKeyPropertyApiName: "orderId",
  titlePropertyApiName: "orderId",
  implementsInterfaces: interfaceMapping,
  properties: {
    orderId: str(),
    gasMixNitrogenPercent: int(),
    gasMixOxygenPercent: int(),
    totalVolumeLiters: dbl(),
    deliveryDeadline: ts(),
    orderStatus: str(),
    operationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDiveEquipmentItem = defineObject({
  apiName: "DiveEquipmentItem",
  displayName: "Dive Equipment Item",
  pluralDisplayName: "Dive Equipment Items",
  description: "A piece of diving equipment tracked in the coordination system. Records inspection status, service history, and operational readiness. The actor logs equipment state but does not p",
  primaryKeyPropertyApiName: "equipmentId",
  titlePropertyApiName: "equipmentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    equipmentId: str(),
    equipmentType: str(),
    lastInspectionDate: ts(),
    serviceIntervalDays: int(),
    operationalReady: bool(),
    operationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCoordinationLogEntry = defineObject({
  apiName: "CoordinationLogEntry",
  displayName: "Coordination Log Entry",
  pluralDisplayName: "Coordination Log Entrys",
  description: "An immutable audit-ledger entry recording a coordination action taken by the governor-gated actor. Every state transition, scheduling decision, and flagging event is logged here fo",
  primaryKeyPropertyApiName: "logEntryId",
  titlePropertyApiName: "logEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    logEntryId: str(),
    actionType: str(),
    actorIdentity: str(),
    loggedAt: ts(),
    governorApprovalRef: str(),
    operationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkAssignedCrewMembers = defineLink({
  apiName: "assignedCrewMembers",
  one: {
    object: objDiveOperation,
    metadata: {
      apiName: "crewMembers",
      displayName: "crewMembers",
      pluralDisplayName: "crewMembers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDiveCrewMember,
    metadata: {
      apiName: "assignedOperations",
      displayName: "assignedOperations",
      pluralDisplayName: "assignedOperations",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "operationId",
});

export const linkRelatedSafetyConcerns = defineLink({
  apiName: "relatedSafetyConcerns",
  one: {
    object: objDiveOperation,
    metadata: {
      apiName: "safetyConcerns",
      displayName: "safetyConcerns",
      pluralDisplayName: "safetyConcerns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSafetyConcern,
    metadata: {
      apiName: "relatedOperation",
      displayName: "relatedOperation",
      pluralDisplayName: "relatedOperation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "operationId",
});

export const linkRequiredGasOrders = defineLink({
  apiName: "requiredGasOrders",
  one: {
    object: objDiveOperation,
    metadata: {
      apiName: "gasOrders",
      displayName: "gasOrders",
      pluralDisplayName: "gasOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGasSupplyOrder,
    metadata: {
      apiName: "requiredByOperation",
      displayName: "requiredByOperation",
      pluralDisplayName: "requiredByOperation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "operationId",
});

export const linkDeployedEquipment = defineLink({
  apiName: "deployedEquipment",
  one: {
    object: objDiveOperation,
    metadata: {
      apiName: "equipmentItems",
      displayName: "equipmentItems",
      pluralDisplayName: "equipmentItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDiveEquipmentItem,
    metadata: {
      apiName: "deployedByOperations",
      displayName: "deployedByOperations",
      pluralDisplayName: "deployedByOperations",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "operationId",
});

export const linkAuditTrailEntries = defineLink({
  apiName: "auditTrailEntries",
  one: {
    object: objDiveOperation,
    metadata: {
      apiName: "logEntries",
      displayName: "logEntries",
      pluralDisplayName: "logEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCoordinationLogEntry,
    metadata: {
      apiName: "auditedOperation",
      displayName: "auditedOperation",
      pluralDisplayName: "auditedOperation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "operationId",
});

export const actionScheduleDiveOperation = defineCreateObjectAction({
  objectType: objDiveOperation,
  apiName: "schedule-dive-operation",
  displayName: "Schedule Dive Operation",
  description: "Creates or updates a dive operation schedule with timing, depth, and logistics-lock state. Requires governor approval before the operation status advances beyond 'planned'.",
  status: "active",
  parameterConfiguration: {
    operationId: reqStr(),
    scheduledStartTime: reqTs(),
    scheduledEndTime: reqTs(),
    targetDepthMeters: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssignCrewToOperation = defineCreateObjectAction({
  objectType: objDiveCrewMember,
  apiName: "assign-crew-to-operation",
  displayName: "Assign Crew to Operation",
  description: "Links a dive crew member to a dive operation for scheduling purposes. Validates certification expiry before assignment. Does not authorize the member to dive.",
  status: "active",
  parameterConfiguration: {
    crewMemberId: reqStr(),
    memberName: reqStr(),
    certificationExpiry: reqTs(),
    qualificationLevel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagSafetyConcern = defineCreateObjectAction({
  objectType: objSafetyConcern,
  apiName: "flag-safety-concern",
  displayName: "Flag Safety Concern",
  description: "Logs a new safety concern against a dive operation or crew member. Automatically escalates severity level 4+ concerns to human operator notification.",
  status: "active",
  parameterConfiguration: {
    concernId: reqStr(),
    concernType: reqStr(),
    severityLevel: reqInt(),
    flaggedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCoordinateGasSupplyOrder = defineCreateObjectAction({
  objectType: objGasSupplyOrder,
  apiName: "coordinate-gas-supply-order",
  displayName: "Coordinate Gas Supply Order",
  description: "Creates or updates a gas supply order linked to a dive operation. Validates gas-mix specifications against the operation's target depth and crew count.",
  status: "active",
  parameterConfiguration: {
    orderId: reqStr(),
    gasMixNitrogenPercent: reqInt(),
    gasMixOxygenPercent: reqInt(),
    totalVolumeLiters: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordEquipmentInspection = defineCreateObjectAction({
  objectType: objDiveEquipmentItem,
  apiName: "record-equipment-inspection",
  displayName: "Record Equipment Inspection",
  description: "Updates the last inspection date and operational-ready status for a dive equipment item. Flags items past their service interval for human review.",
  status: "active",
  parameterConfiguration: {
    equipmentId: reqStr(),
    equipmentType: reqStr(),
    lastInspectionDate: reqTs(),
    serviceIntervalDays: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendCoordinationLog = defineCreateObjectAction({
  objectType: objCoordinationLogEntry,
  apiName: "append-coordination-log",
  displayName: "Append Coordination Log",
  description: "Appends an immutable audit-ledger entry recording a coordination action. Every state transition in the ontology produces a log entry with governor approval reference.",
  status: "active",
  parameterConfiguration: {
    logEntryId: reqStr(),
    actionType: reqStr(),
    actorIdentity: reqStr(),
    loggedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
