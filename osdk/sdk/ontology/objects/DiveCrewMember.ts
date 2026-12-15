import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { DiveOperation } from './DiveOperation.js';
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

export namespace DiveCrewMember {
  export type PropertyKeys =
    | 'certificationExpiry'
    | 'createdAt'
    | 'crewMemberId'
    | 'currentlyAssigned'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'memberName'
    | 'operationId'
    | 'qualificationLevel'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly assignedOperations: $SingleLinkAccessor<DiveOperation>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CertificationExpiry'
     */
    readonly certificationExpiry: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CrewMemberId'
     */
    readonly crewMemberId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'CurrentlyAssigned'
     */
    readonly currentlyAssigned: $PropType['boolean'] | undefined;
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
     *   display name: 'MemberName'
     */
    readonly memberName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OperationId'
     */
    readonly operationId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'QualificationLevel'
     */
    readonly qualificationLevel: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<DiveCrewMember, DiveCrewMember.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DiveCrewMember.Props = keyof DiveCrewMember.Props,
  > = $Osdk.Instance<DiveCrewMember, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DiveCrewMember.Props = keyof DiveCrewMember.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface DiveCrewMember extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'DiveCrewMember';
  primaryKeyApiName: 'crewMemberId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: DiveCrewMember.ObjectSet;
    props: DiveCrewMember.Props;
    linksType: DiveCrewMember.Links;
    strictProps: DiveCrewMember.StrictProps;
    requiredProps: 'crewMemberId';
    apiName: 'DiveCrewMember';
    description: 'An individual assigned to a dive operation. Tracks qualification status, certification validity, and scheduling assignment. The actor manages scheduling records but does not certif';
    displayName: 'Dive Crew Member';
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
      assignedOperations: $ObjectMetadata.Link<DiveOperation, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'crewMemberId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CertificationExpiry'
       */
      certificationExpiry: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CrewMemberId'
       */
      crewMemberId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CurrentlyAssigned'
       */
      currentlyAssigned: $PropertyDef<'boolean', 'nullable', 'single'>;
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
       *   display name: 'MemberName'
       */
      memberName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OperationId'
       */
      operationId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'QualificationLevel'
       */
      qualificationLevel: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.DiveCrewMember';
    status: 'ACTIVE';
    titleProperty: 'crewMemberId';
    type: 'object';
    visibility: undefined;
  };
}

export const DiveCrewMember = {
  type: 'object',
  apiName: 'DiveCrewMember',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'crewMemberId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.DiveCrewMember',
  },
} satisfies DiveCrewMember & { internalDoNotUseMetadata: { rid: string } } as DiveCrewMember;
