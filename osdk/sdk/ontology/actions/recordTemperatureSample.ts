import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordTemperatureSample {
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
    isWithinSpec: {
      displayName: 'IsWithinSpec';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    measuredTempCelsius: {
      displayName: 'MeasuredTempCelsius';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    robotId: {
      displayName: 'RobotId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sampleId: {
      displayName: 'SampleId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sampleTimestamp: {
      displayName: 'SampleTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    zoneId: {
      displayName: 'ZoneId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
  };

  /**
   * Log a new temperature reading collected by the monitoring robot, including spec compliance check.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isWithinSpec: ActionParam.PrimitiveType<'boolean'>;

    readonly measuredTempCelsius: ActionParam.PrimitiveType<'double'>;

    readonly robotId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sampleId: ActionParam.PrimitiveType<'string'>;

    readonly sampleTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly zoneId?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Log a new temperature reading collected by the monitoring robot, including spec compliance check.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordTemperatureSample.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordTemperatureSample.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Log a new temperature reading collected by the monitoring robot, including spec compliance check.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isWithinSpec
 * @param {ActionParam.PrimitiveType<"double">} measuredTempCelsius
 * @param {ActionParam.PrimitiveType<"string">} [robotId]
 * @param {ActionParam.PrimitiveType<"string">} sampleId
 * @param {ActionParam.PrimitiveType<"timestamp">} sampleTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} [zoneId]
 */
export interface recordTemperatureSample extends ActionDefinition<recordTemperatureSample.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordTemperatureSample';
    description: 'Log a new temperature reading collected by the monitoring robot, including spec compliance check.';
    displayName: 'Record Temperature Sample';
    modifiedEntities: {
      TemperatureSample: {
        created: true;
        modified: false;
      };
    };
    parameters: recordTemperatureSample.ParamsDefinition;
    rid: 'ri.action.record-temperature-sample';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-temperature-sample';

    signatures: recordTemperatureSample.Signatures;
  };
  apiName: 'recordTemperatureSample';
  type: 'action';
  unsanitizedApiName: 'record-temperature-sample';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordTemperatureSample: recordTemperatureSample = {
  apiName: 'recordTemperatureSample',
  type: 'action',
  unsanitizedApiName: 'record-temperature-sample',
  osdkMetadata: $osdkMetadata,
};
