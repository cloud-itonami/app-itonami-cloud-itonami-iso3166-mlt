import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-mlt under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objIncorporatedOperator = defineObject({
  apiName: "IncorporatedOperator",
  displayName: "Incorporated Operator",
  pluralDisplayName: "Incorporated Operators",
  description: "An entity already incorporated under the Companies Act (Cap. 386) and registered with the Malta Business Registry, eligible to pursue public contracts.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    legalName: str(),
    mbrRegistrationNumber: str(),
    incorporationDate: ts(),
    vatRegistered: bool(),
    taxGoodStanding: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcurementPhase = defineObject({
  apiName: "ProcurementPhase",
  displayName: "Procurement Phase",
  pluralDisplayName: "Procurement Phases",
  description: "A discrete phase in the public-procurement lifecycle as defined by the Public Procurement Regulations, tracked through the ePPS portal.",
  primaryKeyPropertyApiName: "phaseId",
  titlePropertyApiName: "phaseId",
  implementsInterfaces: interfaceMapping,
  properties: {
    phaseId: str(),
    phaseCode: str(),
    phaseLabel: str(),
    minimumNoticeDays: int(),
    isGatePhase: bool(),
    tenderId: str(),
    decisionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTenderRecord = defineObject({
  apiName: "TenderRecord",
  displayName: "Tender Record",
  pluralDisplayName: "Tender Records",
  description: "A specific tender opportunity published on the ePPS portal, tracked from notice through award.",
  primaryKeyPropertyApiName: "tenderId",
  titlePropertyApiName: "tenderId",
  implementsInterfaces: interfaceMapping,
  properties: {
    tenderId: str(),
    tenderTitle: str(),
    contractingAuthority: str(),
    noticePublicationDate: ts(),
    submissionDeadline: ts(),
    estimatedValueEur: dbl(),
    currentPhase: str(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceObligation = defineObject({
  apiName: "ComplianceObligation",
  displayName: "Compliance Obligation",
  pluralDisplayName: "Compliance Obligations",
  description: "A statutory or regulatory obligation imposed on the operator by the Department of Contracts or other Maltese authorities.",
  primaryKeyPropertyApiName: "obligationId",
  titlePropertyApiName: "obligationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    obligationId: str(),
    legalBasis: str(),
    obligationDescription: str(),
    isMandatory: bool(),
    deadline: ts(),
    phaseId: str(),
    catalogEntryId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStatuteCatalogEntry = defineObject({
  apiName: "StatuteCatalogEntry",
  displayName: "Statute Catalog Entry",
  pluralDisplayName: "Statute Catalog Entrys",
  description: "A catalogued entry in the statute reference database, mapping Maltese legislation to its practical implications for market entry.",
  primaryKeyPropertyApiName: "catalogEntryId",
  titlePropertyApiName: "catalogEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    catalogEntryId: str(),
    statuteReference: str(),
    statuteTitle: str(),
    effectiveDate: ts(),
    isAmended: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceDecision = defineObject({
  apiName: "GovernanceDecision",
  displayName: "Governance Decision",
  pluralDisplayName: "Governance Decisions",
  description: "A decision record produced by the market-entry compliance governor, documenting go/no-go assessments and phase transitions.",
  primaryKeyPropertyApiName: "decisionId",
  titlePropertyApiName: "decisionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    decisionId: str(),
    decisionType: str(),
    outcome: str(),
    rationale: str(),
    decidedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkOperatorTenderParticipation = defineLink({
  apiName: "operatorTenderParticipation",
  one: {
    object: objIncorporatedOperator,
    metadata: {
      apiName: "tenderParticipations",
      displayName: "tenderParticipations",
      pluralDisplayName: "tenderParticipations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTenderRecord,
    metadata: {
      apiName: "participatingOperator",
      displayName: "participatingOperator",
      pluralDisplayName: "participatingOperator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTenderPhaseMapping = defineLink({
  apiName: "tenderPhaseMapping",
  one: {
    object: objTenderRecord,
    metadata: {
      apiName: "phaseMappings",
      displayName: "phaseMappings",
      pluralDisplayName: "phaseMappings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementPhase,
    metadata: {
      apiName: "mappedPhase",
      displayName: "mappedPhase",
      pluralDisplayName: "mappedPhase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "tenderId",
});

export const linkPhaseObligationBinding = defineLink({
  apiName: "phaseObligationBinding",
  one: {
    object: objProcurementPhase,
    metadata: {
      apiName: "obligations",
      displayName: "obligations",
      pluralDisplayName: "obligations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceObligation,
    metadata: {
      apiName: "boundPhase",
      displayName: "boundPhase",
      pluralDisplayName: "boundPhase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "phaseId",
});

export const linkStatuteObligationSource = defineLink({
  apiName: "statuteObligationSource",
  one: {
    object: objStatuteCatalogEntry,
    metadata: {
      apiName: "derivedObligations",
      displayName: "derivedObligations",
      pluralDisplayName: "derivedObligations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceObligation,
    metadata: {
      apiName: "sourceStatute",
      displayName: "sourceStatute",
      pluralDisplayName: "sourceStatute",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "catalogEntryId",
});

export const linkGovernanceDecisionTarget = defineLink({
  apiName: "governanceDecisionTarget",
  one: {
    object: objGovernanceDecision,
    metadata: {
      apiName: "governedPhases",
      displayName: "governedPhases",
      pluralDisplayName: "governedPhases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementPhase,
    metadata: {
      apiName: "governingDecision",
      displayName: "governingDecision",
      pluralDisplayName: "governingDecision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "decisionId",
});

export const actionRegisterOperatorEligibility = defineCreateObjectAction({
  objectType: objIncorporatedOperator,
  apiName: "register-operator-eligibility",
  displayName: "Register Operator Eligibility",
  description: "Validates and records an operator's eligibility for public-procurement participation based on MBR registration and tax standing.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    legalName: reqStr(),
    mbrRegistrationNumber: reqStr(),
    incorporationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceTenderPhase = defineCreateObjectAction({
  objectType: objTenderRecord,
  apiName: "advance-tender-phase",
  displayName: "Advance Tender Phase",
  description: "Transitions a tender record to its next procurement phase, enforcing the minimum-notice-period gate per Regulation 116(3).",
  status: "active",
  parameterConfiguration: {
    tenderId: reqStr(),
    tenderTitle: reqStr(),
    contractingAuthority: reqStr(),
    noticePublicationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionClearComplianceObligation = defineCreateObjectAction({
  objectType: objComplianceObligation,
  apiName: "clear-compliance-obligation",
  displayName: "Clear Compliance Obligation",
  description: "Marks a compliance obligation as fulfilled and records the evidence of clearance.",
  status: "active",
  parameterConfiguration: {
    obligationId: reqStr(),
    legalBasis: reqStr(),
    obligationDescription: reqStr(),
    isMandatory: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordGovernanceDecision = defineCreateObjectAction({
  objectType: objGovernanceDecision,
  apiName: "record-governance-decision",
  displayName: "Record Governance Decision",
  description: "Logs a governance decision with outcome and rationale for a phase gate or obligation clearance.",
  status: "active",
  parameterConfiguration: {
    decisionId: reqStr(),
    decisionType: reqStr(),
    outcome: reqStr(),
    rationale: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCatalogStatuteEntry = defineCreateObjectAction({
  objectType: objStatuteCatalogEntry,
  apiName: "catalog-statute-entry",
  displayName: "Catalog Statute Entry",
  description: "Adds or updates a statute catalog entry with its legal reference, effective date, and amendment status.",
  status: "active",
  parameterConfiguration: {
    catalogEntryId: reqStr(),
    statuteReference: reqStr(),
    statuteTitle: reqStr(),
    effectiveDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
