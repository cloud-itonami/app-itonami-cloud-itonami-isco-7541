import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace assignCrewToOperation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    certificationExpiry: {
      displayName: 'CertificationExpiry';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    crewMemberId: {
      displayName: 'CrewMemberId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    currentlyAssigned: {
      displayName: 'CurrentlyAssigned';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    memberName: {
      displayName: 'MemberName';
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
    qualificationLevel: {
      displayName: 'QualificationLevel';
      multiplicity: false;
      nullable: false;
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
   * Links a dive crew member to a dive operation for scheduling purposes. Validates certification expiry before assignment. Does not authorize the member to dive.
   */
  export interface Params {
    readonly certificationExpiry: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly crewMemberId: ActionParam.PrimitiveType<'string'>;

    readonly currentlyAssigned?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly memberName: ActionParam.PrimitiveType<'string'>;

    readonly operationId?: ActionParam.PrimitiveType<'string'> | null;

    readonly qualificationLevel: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Links a dive crew member to a dive operation for scheduling purposes. Validates certification expiry before assignment. Does not authorize the member to dive.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: assignCrewToOperation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<assignCrewToOperation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Links a dive crew member to a dive operation for scheduling purposes. Validates certification expiry before assignment. Does not authorize the member to dive.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} certificationExpiry
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} crewMemberId
 * @param {ActionParam.PrimitiveType<"boolean">} [currentlyAssigned]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} memberName
 * @param {ActionParam.PrimitiveType<"string">} [operationId]
 * @param {ActionParam.PrimitiveType<"string">} qualificationLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface assignCrewToOperation extends ActionDefinition<assignCrewToOperation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'assignCrewToOperation';
    description: 'Links a dive crew member to a dive operation for scheduling purposes. Validates certification expiry before assignment. Does not authorize the member to dive.';
    displayName: 'Assign Crew to Operation';
    modifiedEntities: {
      DiveCrewMember: {
        created: true;
        modified: false;
      };
    };
    parameters: assignCrewToOperation.ParamsDefinition;
    rid: 'ri.action.assign-crew-to-operation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'assign-crew-to-operation';

    signatures: assignCrewToOperation.Signatures;
  };
  apiName: 'assignCrewToOperation';
  type: 'action';
  unsanitizedApiName: 'assign-crew-to-operation';
  osdkMetadata: typeof $osdkMetadata;
}

export const assignCrewToOperation: assignCrewToOperation = {
  apiName: 'assignCrewToOperation',
  type: 'action',
  unsanitizedApiName: 'assign-crew-to-operation',
  osdkMetadata: $osdkMetadata,
};
