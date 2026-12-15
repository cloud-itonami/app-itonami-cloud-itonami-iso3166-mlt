import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace catalogStatuteEntry {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    catalogEntryId: {
      displayName: 'CatalogEntryId';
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
    effectiveDate: {
      displayName: 'EffectiveDate';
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
    isAmended: {
      displayName: 'IsAmended';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    statuteReference: {
      displayName: 'StatuteReference';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    statuteTitle: {
      displayName: 'StatuteTitle';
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
   * Adds or updates a statute catalog entry with its legal reference, effective date, and amendment status.
   */
  export interface Params {
    readonly catalogEntryId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly effectiveDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isAmended?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly statuteReference: ActionParam.PrimitiveType<'string'>;

    readonly statuteTitle: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Adds or updates a statute catalog entry with its legal reference, effective date, and amendment status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: catalogStatuteEntry.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<catalogStatuteEntry.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Adds or updates a statute catalog entry with its legal reference, effective date, and amendment status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} catalogEntryId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} effectiveDate
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isAmended]
 * @param {ActionParam.PrimitiveType<"string">} statuteReference
 * @param {ActionParam.PrimitiveType<"string">} statuteTitle
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface catalogStatuteEntry extends ActionDefinition<catalogStatuteEntry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'catalogStatuteEntry';
    description: 'Adds or updates a statute catalog entry with its legal reference, effective date, and amendment status.';
    displayName: 'Catalog Statute Entry';
    modifiedEntities: {
      StatuteCatalogEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: catalogStatuteEntry.ParamsDefinition;
    rid: 'ri.action.catalog-statute-entry';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'catalog-statute-entry';

    signatures: catalogStatuteEntry.Signatures;
  };
  apiName: 'catalogStatuteEntry';
  type: 'action';
  unsanitizedApiName: 'catalog-statute-entry';
  osdkMetadata: typeof $osdkMetadata;
}

export const catalogStatuteEntry: catalogStatuteEntry = {
  apiName: 'catalogStatuteEntry',
  type: 'action',
  unsanitizedApiName: 'catalog-statute-entry',
  osdkMetadata: $osdkMetadata,
};
