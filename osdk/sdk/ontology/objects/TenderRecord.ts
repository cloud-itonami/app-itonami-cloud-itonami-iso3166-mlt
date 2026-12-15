import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { IncorporatedOperator } from './IncorporatedOperator.js';
import type { ProcurementPhase } from './ProcurementPhase.js';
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

export namespace TenderRecord {
  export type PropertyKeys =
    | 'contractingAuthority'
    | 'createdAt'
    | 'currentPhase'
    | 'egressPermitted'
    | 'entityId'
    | 'estimatedValueEur'
    | 'executionMode'
    | 'governanceStatus'
    | 'noticePublicationDate'
    | 'submissionDeadline'
    | 'tenderId'
    | 'tenderTitle'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly participatingOperator: $SingleLinkAccessor<IncorporatedOperator>;
    readonly phaseMappings: ProcurementPhase.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ContractingAuthority'
     */
    readonly contractingAuthority: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CurrentPhase'
     */
    readonly currentPhase: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EstimatedValueEur'
     */
    readonly estimatedValueEur: $PropType['double'] | undefined;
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
     *   display name: 'NoticePublicationDate'
     */
    readonly noticePublicationDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SubmissionDeadline'
     */
    readonly submissionDeadline: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TenderId'
     */
    readonly tenderId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'TenderTitle'
     */
    readonly tenderTitle: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<TenderRecord, TenderRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TenderRecord.Props = keyof TenderRecord.Props,
  > = $Osdk.Instance<TenderRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TenderRecord.Props = keyof TenderRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface TenderRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'TenderRecord';
  primaryKeyApiName: 'tenderId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: TenderRecord.ObjectSet;
    props: TenderRecord.Props;
    linksType: TenderRecord.Links;
    strictProps: TenderRecord.StrictProps;
    requiredProps: 'tenderId';
    apiName: 'TenderRecord';
    description: 'A specific tender opportunity published on the ePPS portal, tracked from notice through award.';
    displayName: 'Tender Record';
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
      participatingOperator: $ObjectMetadata.Link<IncorporatedOperator, false>;
      phaseMappings: $ObjectMetadata.Link<ProcurementPhase, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'tenderId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ContractingAuthority'
       */
      contractingAuthority: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CurrentPhase'
       */
      currentPhase: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EstimatedValueEur'
       */
      estimatedValueEur: $PropertyDef<'double', 'nullable', 'single'>;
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
       *   display name: 'NoticePublicationDate'
       */
      noticePublicationDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SubmissionDeadline'
       */
      submissionDeadline: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TenderId'
       */
      tenderId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TenderTitle'
       */
      tenderTitle: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.TenderRecord';
    status: 'ACTIVE';
    titleProperty: 'tenderId';
    type: 'object';
    visibility: undefined;
  };
}

export const TenderRecord = {
  type: 'object',
  apiName: 'TenderRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'tenderId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.TenderRecord',
  },
} satisfies TenderRecord & { internalDoNotUseMetadata: { rid: string } } as TenderRecord;
