import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace appendCoordinationLog {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actionType: {
      displayName: 'ActionType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    actorIdentity: {
      displayName: 'ActorIdentity';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governorApprovalRef: {
      displayName: 'GovernorApprovalRef';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    logEntryId: {
      displayName: 'LogEntryId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    loggedAt: {
      displayName: 'LoggedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    operationId: {
      displayName: 'OperationId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Appends an immutable audit-ledger entry recording a coordination action. Every state transition in the ontology produces a log entry with governor approval reference.
   */
  export interface Params {
    readonly actionType: ActionParam.PrimitiveType<'string'>;

    readonly actorIdentity: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorApprovalRef?: ActionParam.PrimitiveType<'string'> | null;

    readonly logEntryId: ActionParam.PrimitiveType<'string'>;

    readonly loggedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly operationId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Appends an immutable audit-ledger entry recording a coordination action. Every state transition in the ontology produces a log entry with governor approval reference.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: appendCoordinationLog.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<appendCoordinationLog.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Appends an immutable audit-ledger entry recording a coordination action. Every state transition in the ontology produces a log entry with governor approval reference.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} actionType
 * @param {ActionParam.PrimitiveType<"string">} actorIdentity
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [governorApprovalRef]
 * @param {ActionParam.PrimitiveType<"string">} logEntryId
 * @param {ActionParam.PrimitiveType<"timestamp">} loggedAt
 * @param {ActionParam.PrimitiveType<"string">} [operationId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface appendCoordinationLog extends ActionDefinition<appendCoordinationLog.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'appendCoordinationLog';
    description: 'Appends an immutable audit-ledger entry recording a coordination action. Every state transition in the ontology produces a log entry with governor approval reference.';
    displayName: 'Append Coordination Log';
    modifiedEntities: {
      CoordinationLogEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: appendCoordinationLog.ParamsDefinition;
    rid: 'ri.action.append-coordination-log';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'append-coordination-log';

    signatures: appendCoordinationLog.Signatures;
  };
  apiName: 'appendCoordinationLog';
  type: 'action';
  unsanitizedApiName: 'append-coordination-log';
  osdkMetadata: typeof $osdkMetadata;
}

export const appendCoordinationLog: appendCoordinationLog = {
  apiName: 'appendCoordinationLog',
  type: 'action',
  unsanitizedApiName: 'append-coordination-log',
  osdkMetadata: $osdkMetadata,
};
