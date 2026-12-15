import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace openProductionBatch {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    batchEnd: {
      displayName: 'BatchEnd';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    batchId: {
      displayName: 'BatchId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    batchStart: {
      displayName: 'BatchStart';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    operatorId: {
      displayName: 'OperatorId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    productName: {
      displayName: 'ProductName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    quantityUnits: {
      displayName: 'QuantityUnits';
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
   * Initiate a new production batch on a designated line, assigning the responsible operator.
   */
  export interface Params {
    readonly batchEnd?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly batchId: ActionParam.PrimitiveType<'string'>;

    readonly batchStart?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly operatorId: ActionParam.PrimitiveType<'string'>;

    readonly productName: ActionParam.PrimitiveType<'string'>;

    readonly quantityUnits: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiate a new production batch on a designated line, assigning the responsible operator.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: openProductionBatch.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<openProductionBatch.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiate a new production batch on a designated line, assigning the responsible operator.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [batchEnd]
 * @param {ActionParam.PrimitiveType<"string">} batchId
 * @param {ActionParam.PrimitiveType<"timestamp">} [batchStart]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} operatorId
 * @param {ActionParam.PrimitiveType<"string">} productName
 * @param {ActionParam.PrimitiveType<"integer">} quantityUnits
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface openProductionBatch extends ActionDefinition<openProductionBatch.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'openProductionBatch';
    description: 'Initiate a new production batch on a designated line, assigning the responsible operator.';
    displayName: 'Open Production Batch';
    modifiedEntities: {
      BatchRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: openProductionBatch.ParamsDefinition;
    rid: 'ri.action.open-production-batch';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'open-production-batch';

    signatures: openProductionBatch.Signatures;
  };
  apiName: 'openProductionBatch';
  type: 'action';
  unsanitizedApiName: 'open-production-batch';
  osdkMetadata: typeof $osdkMetadata;
}

export const openProductionBatch: openProductionBatch = {
  apiName: 'openProductionBatch',
  type: 'action',
  unsanitizedApiName: 'open-production-batch',
  osdkMetadata: $osdkMetadata,
};
