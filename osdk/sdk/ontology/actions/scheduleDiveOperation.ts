import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace scheduleDiveOperation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    logisticsLocked: {
      displayName: 'LogisticsLocked';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    operationId: {
      displayName: 'OperationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    operationStatus: {
      displayName: 'OperationStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    scheduledEndTime: {
      displayName: 'ScheduledEndTime';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    scheduledStartTime: {
      displayName: 'ScheduledStartTime';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    targetDepthMeters: {
      displayName: 'TargetDepthMeters';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Creates or updates a dive operation schedule with timing, depth, and logistics-lock state. Requires governor approval before the operation status advances beyond 'planned'.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly logisticsLocked?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly operationId: ActionParam.PrimitiveType<'string'>;

    readonly operationStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly scheduledEndTime: ActionParam.PrimitiveType<'timestamp'>;

    readonly scheduledStartTime: ActionParam.PrimitiveType<'timestamp'>;

    readonly targetDepthMeters: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates or updates a dive operation schedule with timing, depth, and logistics-lock state. Requires governor approval before the operation status advances beyond 'planned'.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: scheduleDiveOperation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<scheduleDiveOperation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates or updates a dive operation schedule with timing, depth, and logistics-lock state. Requires governor approval before the operation status advances beyond 'planned'.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [logisticsLocked]
 * @param {ActionParam.PrimitiveType<"string">} operationId
 * @param {ActionParam.PrimitiveType<"string">} [operationStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} scheduledEndTime
 * @param {ActionParam.PrimitiveType<"timestamp">} scheduledStartTime
 * @param {ActionParam.PrimitiveType<"double">} targetDepthMeters
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface scheduleDiveOperation extends ActionDefinition<scheduleDiveOperation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'scheduleDiveOperation';
    description: "Creates or updates a dive operation schedule with timing, depth, and logistics-lock state. Requires governor approval before the operation status advances beyond 'planned'.";
    displayName: 'Schedule Dive Operation';
    modifiedEntities: {
      DiveOperation: {
        created: true;
        modified: false;
      };
    };
    parameters: scheduleDiveOperation.ParamsDefinition;
    rid: 'ri.action.schedule-dive-operation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'schedule-dive-operation';

    signatures: scheduleDiveOperation.Signatures;
  };
  apiName: 'scheduleDiveOperation';
  type: 'action';
  unsanitizedApiName: 'schedule-dive-operation';
  osdkMetadata: typeof $osdkMetadata;
}

export const scheduleDiveOperation: scheduleDiveOperation = {
  apiName: 'scheduleDiveOperation',
  type: 'action',
  unsanitizedApiName: 'schedule-dive-operation',
  osdkMetadata: $osdkMetadata,
};
