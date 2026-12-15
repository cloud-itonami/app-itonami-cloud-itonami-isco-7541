import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { DiveCrewMember } from './DiveCrewMember.js';
import type { SafetyConcern } from './SafetyConcern.js';
import type { GasSupplyOrder } from './GasSupplyOrder.js';
import type { DiveEquipmentItem } from './DiveEquipmentItem.js';
import type { CoordinationLogEntry } from './CoordinationLogEntry.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace DiveOperation {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'logisticsLocked'
    | 'operationId'
    | 'operationStatus'
    | 'scheduledEndTime'
    | 'scheduledStartTime'
    | 'targetDepthMeters'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly crewMembers: DiveCrewMember.ObjectSet;
    readonly equipmentItems: DiveEquipmentItem.ObjectSet;
    readonly gasOrders: GasSupplyOrder.ObjectSet;
    readonly logEntries: CoordinationLogEntry.ObjectSet;
    readonly safetyConcerns: SafetyConcern.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LogisticsLocked'
     */
    readonly logisticsLocked: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OperationId'
     */
    readonly operationId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'OperationStatus'
     */
    readonly operationStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ScheduledEndTime'
     */
    readonly scheduledEndTime: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ScheduledStartTime'
     */
    readonly scheduledStartTime: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TargetDepthMeters'
     */
    readonly targetDepthMeters: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<DiveOperation, DiveOperation.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DiveOperation.Props = keyof DiveOperation.Props,
  > = $Osdk.Instance<DiveOperation, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DiveOperation.Props = keyof DiveOperation.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface DiveOperation extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'DiveOperation';
  primaryKeyApiName: 'operationId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: DiveOperation.ObjectSet;
    props: DiveOperation.Props;
    linksType: DiveOperation.Links;
    strictProps: DiveOperation.StrictProps;
    requiredProps: 'operationId';
    apiName: 'DiveOperation';
    description: 'A scheduled underwater dive operation managed by the coordination actor. Records the operational plan, timing, and logistics state. The actor coordinates scheduling and logistics o';
    displayName: 'Dive Operation';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      crewMembers: $ObjectMetadata.Link<DiveCrewMember, true>;
      equipmentItems: $ObjectMetadata.Link<DiveEquipmentItem, true>;
      gasOrders: $ObjectMetadata.Link<GasSupplyOrder, true>;
      logEntries: $ObjectMetadata.Link<CoordinationLogEntry, true>;
      safetyConcerns: $ObjectMetadata.Link<SafetyConcern, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'operationId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LogisticsLocked'
       */
      logisticsLocked: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OperationId'
       */
      operationId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OperationStatus'
       */
      operationStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ScheduledEndTime'
       */
      scheduledEndTime: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ScheduledStartTime'
       */
      scheduledStartTime: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TargetDepthMeters'
       */
      targetDepthMeters: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.DiveOperation';
    status: 'ACTIVE';
    titleProperty: 'operationId';
    type: 'object';
    visibility: undefined;
  };
}

export const DiveOperation = {
  type: 'object',
  apiName: 'DiveOperation',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'operationId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.DiveOperation',
  },
} satisfies DiveOperation & { internalDoNotUseMetadata: { rid: string } } as DiveOperation;
