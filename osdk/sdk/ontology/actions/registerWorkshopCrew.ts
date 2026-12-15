import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerWorkshopCrew {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    activeSince: {
      displayName: 'ActiveSince';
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
    crewName: {
      displayName: 'CrewName';
      multiplicity: false;
      nullable: false;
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    iscoCode: {
      displayName: 'IscoCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    memberCount: {
      displayName: 'MemberCount';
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
   * Registers a new crew of signwriting, decorative-painting, engraving or etching workers into the workshop coordination system.
   */
  export interface Params {
    readonly activeSince?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly crewName: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly iscoCode: ActionParam.PrimitiveType<'string'>;

    readonly memberCount: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new crew of signwriting, decorative-painting, engraving or etching workers into the workshop coordination system.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerWorkshopCrew.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerWorkshopCrew.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new crew of signwriting, decorative-painting, engraving or etching workers into the workshop coordination system.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [activeSince]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} crewName
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} iscoCode
 * @param {ActionParam.PrimitiveType<"integer">} memberCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerWorkshopCrew extends ActionDefinition<registerWorkshopCrew.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerWorkshopCrew';
    description: 'Registers a new crew of signwriting, decorative-painting, engraving or etching workers into the workshop coordination system.';
    displayName: 'Register Workshop Crew';
    modifiedEntities: {
      WorkshopCrew: {
        created: true;
        modified: false;
      };
    };
    parameters: registerWorkshopCrew.ParamsDefinition;
    rid: 'ri.action.register-workshop-crew';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-workshop-crew';

    signatures: registerWorkshopCrew.Signatures;
  };
  apiName: 'registerWorkshopCrew';
  type: 'action';
  unsanitizedApiName: 'register-workshop-crew';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerWorkshopCrew: registerWorkshopCrew = {
  apiName: 'registerWorkshopCrew',
  type: 'action',
  unsanitizedApiName: 'register-workshop-crew',
  osdkMetadata: $osdkMetadata,
};
