import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace advanceTenderPhase {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    contractingAuthority: {
      displayName: 'ContractingAuthority';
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
    currentPhase: {
      displayName: 'CurrentPhase';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    estimatedValueEur: {
      displayName: 'EstimatedValueEur';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    noticePublicationDate: {
      displayName: 'NoticePublicationDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    submissionDeadline: {
      displayName: 'SubmissionDeadline';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    tenderId: {
      displayName: 'TenderId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    tenderTitle: {
      displayName: 'TenderTitle';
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
   * Transitions a tender record to its next procurement phase, enforcing the minimum-notice-period gate per Regulation 116(3).
   */
  export interface Params {
    readonly contractingAuthority: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly currentPhase?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId?: ActionParam.PrimitiveType<'string'> | null;

    readonly estimatedValueEur?: ActionParam.PrimitiveType<'double'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly noticePublicationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly submissionDeadline?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly tenderId: ActionParam.PrimitiveType<'string'>;

    readonly tenderTitle: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Transitions a tender record to its next procurement phase, enforcing the minimum-notice-period gate per Regulation 116(3).
     */
    applyAction<OP extends ApplyActionOptions>(
      args: advanceTenderPhase.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<advanceTenderPhase.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Transitions a tender record to its next procurement phase, enforcing the minimum-notice-period gate per Regulation 116(3).
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} contractingAuthority
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [currentPhase]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [entityId]
 * @param {ActionParam.PrimitiveType<"double">} [estimatedValueEur]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} noticePublicationDate
 * @param {ActionParam.PrimitiveType<"timestamp">} [submissionDeadline]
 * @param {ActionParam.PrimitiveType<"string">} tenderId
 * @param {ActionParam.PrimitiveType<"string">} tenderTitle
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface advanceTenderPhase extends ActionDefinition<advanceTenderPhase.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'advanceTenderPhase';
    description: 'Transitions a tender record to its next procurement phase, enforcing the minimum-notice-period gate per Regulation 116(3).';
    displayName: 'Advance Tender Phase';
    modifiedEntities: {
      TenderRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: advanceTenderPhase.ParamsDefinition;
    rid: 'ri.action.advance-tender-phase';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'advance-tender-phase';

    signatures: advanceTenderPhase.Signatures;
  };
  apiName: 'advanceTenderPhase';
  type: 'action';
  unsanitizedApiName: 'advance-tender-phase';
  osdkMetadata: typeof $osdkMetadata;
}

export const advanceTenderPhase: advanceTenderPhase = {
  apiName: 'advanceTenderPhase',
  type: 'action',
  unsanitizedApiName: 'advance-tender-phase',
  osdkMetadata: $osdkMetadata,
};
