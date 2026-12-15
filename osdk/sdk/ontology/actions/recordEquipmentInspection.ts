import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordEquipmentInspection {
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
    equipmentId: {
      displayName: 'EquipmentId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    equipmentType: {
      displayName: 'EquipmentType';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    lastInspectionDate: {
      displayName: 'LastInspectionDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    operationalReady: {
      displayName: 'OperationalReady';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    operationId: {
      displayName: 'OperationId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    serviceIntervalDays: {
      displayName: 'ServiceIntervalDays';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Updates the last inspection date and operational-ready status for a dive equipment item. Flags items past their service interval for human review.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly equipmentId: ActionParam.PrimitiveType<'string'>;

    readonly equipmentType: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastInspectionDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly operationalReady?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly operationId?: ActionParam.PrimitiveType<'string'> | null;

    readonly serviceIntervalDays: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Updates the last inspection date and operational-ready status for a dive equipment item. Flags items past their service interval for human review.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordEquipmentInspection.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordEquipmentInspection.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Updates the last inspection date and operational-ready status for a dive equipment item. Flags items past their service interval for human review.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} equipmentId
 * @param {ActionParam.PrimitiveType<"string">} equipmentType
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} lastInspectionDate
 * @param {ActionParam.PrimitiveType<"boolean">} [operationalReady]
 * @param {ActionParam.PrimitiveType<"string">} [operationId]
 * @param {ActionParam.PrimitiveType<"integer">} serviceIntervalDays
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordEquipmentInspection extends ActionDefinition<recordEquipmentInspection.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordEquipmentInspection';
    description: 'Updates the last inspection date and operational-ready status for a dive equipment item. Flags items past their service interval for human review.';
    displayName: 'Record Equipment Inspection';
    modifiedEntities: {
      DiveEquipmentItem: {
        created: true;
        modified: false;
      };
    };
    parameters: recordEquipmentInspection.ParamsDefinition;
    rid: 'ri.action.record-equipment-inspection';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-equipment-inspection';

    signatures: recordEquipmentInspection.Signatures;
  };
  apiName: 'recordEquipmentInspection';
  type: 'action';
  unsanitizedApiName: 'record-equipment-inspection';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordEquipmentInspection: recordEquipmentInspection = {
  apiName: 'recordEquipmentInspection',
  type: 'action',
  unsanitizedApiName: 'record-equipment-inspection',
  osdkMetadata: $osdkMetadata,
};
