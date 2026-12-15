import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace coordinateGasSupplyOrder {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    deliveryDeadline: {
      displayName: 'DeliveryDeadline';
      multiplicity: false;
      nullable: true;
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
    gasMixNitrogenPercent: {
      displayName: 'GasMixNitrogenPercent';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    gasMixOxygenPercent: {
      displayName: 'GasMixOxygenPercent';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    operationId: {
      displayName: 'OperationId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    orderId: {
      displayName: 'OrderId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    orderStatus: {
      displayName: 'OrderStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    totalVolumeLiters: {
      displayName: 'TotalVolumeLiters';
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
   * Creates or updates a gas supply order linked to a dive operation. Validates gas-mix specifications against the operation's target depth and crew count.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deliveryDeadline?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly gasMixNitrogenPercent: ActionParam.PrimitiveType<'integer'>;

    readonly gasMixOxygenPercent: ActionParam.PrimitiveType<'integer'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly operationId?: ActionParam.PrimitiveType<'string'> | null;

    readonly orderId: ActionParam.PrimitiveType<'string'>;

    readonly orderStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly totalVolumeLiters: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates or updates a gas supply order linked to a dive operation. Validates gas-mix specifications against the operation's target depth and crew count.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: coordinateGasSupplyOrder.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<coordinateGasSupplyOrder.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates or updates a gas supply order linked to a dive operation. Validates gas-mix specifications against the operation's target depth and crew count.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [deliveryDeadline]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"integer">} gasMixNitrogenPercent
 * @param {ActionParam.PrimitiveType<"integer">} gasMixOxygenPercent
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [operationId]
 * @param {ActionParam.PrimitiveType<"string">} orderId
 * @param {ActionParam.PrimitiveType<"string">} [orderStatus]
 * @param {ActionParam.PrimitiveType<"double">} totalVolumeLiters
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface coordinateGasSupplyOrder extends ActionDefinition<coordinateGasSupplyOrder.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'coordinateGasSupplyOrder';
    description: "Creates or updates a gas supply order linked to a dive operation. Validates gas-mix specifications against the operation's target depth and crew count.";
    displayName: 'Coordinate Gas Supply Order';
    modifiedEntities: {
      GasSupplyOrder: {
        created: true;
        modified: false;
      };
    };
    parameters: coordinateGasSupplyOrder.ParamsDefinition;
    rid: 'ri.action.coordinate-gas-supply-order';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'coordinate-gas-supply-order';

    signatures: coordinateGasSupplyOrder.Signatures;
  };
  apiName: 'coordinateGasSupplyOrder';
  type: 'action';
  unsanitizedApiName: 'coordinate-gas-supply-order';
  osdkMetadata: typeof $osdkMetadata;
}

export const coordinateGasSupplyOrder: coordinateGasSupplyOrder = {
  apiName: 'coordinateGasSupplyOrder',
  type: 'action',
  unsanitizedApiName: 'coordinate-gas-supply-order',
  osdkMetadata: $osdkMetadata,
};
