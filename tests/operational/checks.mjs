// Observation contracts for the twelve rows in CYCLE28_INTERNAL_REQUEST_ACCEPTANCE.
// Compare sanitized observations, never a supplied case verdict.
export const digest = (v) => typeof v === 'string' && /^[0-9a-f]{64}$/.test(v);
// A missing comparison reference blocks the dependent check. It is not a mismatch.
const same = (expected) => (v) =>
  expected == null ? undefined : digest(v) && v === expected;
const operatorRoles = {
  Registrar: 'Admission operator',
  'Issuer/claim and claim-sequence writer': 'One-use claim custodian',
  'Consumer/executor': 'Canonical transaction operator',
  'Receipt and staff readers': 'Reconciliation/staff-read operator',
};
const measured = (v) => Number.isSafeInteger(v) && v >= 0;
const distinct = (n) => (v) =>
  Array.isArray(v) &&
  v.length === n &&
  v.every(digest) &&
  new Set(v).size === n;
const fields = (names, value) =>
  Object.fromEntries(names.split(' ').map((name) => [name, value]));

export function checks(register, scope, records) {
  const owners = records.A01?.observed?.owners;
  const assigned = (v) => digest(v) && v !== scope.reviewer;
  function roleCheck(role) {
    if (role === 'Independent reviewer') return same(scope.reviewer);
    if (role === 'Independent fence custodian')
      return (v) =>
        assigned(v) && v !== owners?.['Canonical transaction operator'];
    return assigned;
  }
  const original = { source: same(scope.source), request: same(scope.request) };
  const receipt = same(records.A05?.observed?.receipt);
  const current = fields(
    'source principal session mapping membership',
    'CURRENT',
  );
  const backup = fields(
    'timeline lsn schema revisions receiptWatermark objectBytes objectVersions custodyEpoch fence keyReferences',
    digest,
  );
  const sequence = records.A06?.observed;
  const bound = records.A05?.observed;
  return {
    A01: {
      name: 'Scope and owners',
      needs:
        'D1 signed boundaries, named owners and installed writer inventory',
      observed: {
        owners: Object.fromEntries(
          (register?.roles ?? []).map(({ role }) => [role, roleCheck(role)]),
        ),
        writers: Object.fromEntries(
          (register?.writer_inventory ?? []).map(({ category }) => [
            category,
            {
              operator: operatorRoles[category]
                ? same(owners?.[operatorRoles[category]])
                : assigned,
              accessAndRevocation: digest,
              custody: (v) => v === 'PARTICIPATES' || v === 'CANNOT_BYPASS',
            },
          ]),
        ),
        unclassifiedWriters: 0,
        separationReviewed: true,
        signedBoundaries: digest,
        ...original,
      },
    },
    A02: {
      name: 'Genuine identity',
      needs:
        'Current mapped customer, distinct eligible staff AAL2 and denial probes',
      observed: {
        source: original.source,
        customer: 'CURRENT_VERIFIED_MAPPED',
        staff: 'CURRENT_MEMBER_AAL2',
        distinctActors: true,
        customerRequest: 'ALLOWED',
        staffRead: 'ALLOWED',
        denials: fields(
          'foreignTenant foreignProperty revoked inactive missingMapping forgedMetadata staleClaims wrongAssurance',
          'DENIED',
        ),
        disclosedRows: 0,
      },
    },
    A03: {
      name: 'Catalog and privileges',
      needs:
        'Read-only target catalog, effective grants, policies and negative access probes',
      observed: {
        target: same(scope.target),
        readOnlyBeforeWrite: true,
        missingRequiredTables: 0,
        missingKeyCalls: 0,
        brokerRoutines: 22,
        distinctNoLoginOwners: 3,
        forcedRlsBrokerTables: 4,
        controls: fields(
          'minimalGrants defaultGrants columnGrants privateApiExcluded tenantIndexes compositeTenantKeys rls',
          true,
        ),
        attempts: fields('direct raw api definer', 'DENIED'),
      },
    },
    A04: {
      name: 'Original source',
      needs:
        'Approved publication and request binding with pre-claim rejections',
      observed: {
        ...original,
        binding: fields(
          'estimate version publication hash customer property choice note',
          'EXACT',
        ),
        invalid: fields(
          'stalePublication changedScope changedHash wrongCustomer wrongProperty malformedNote unauthorizedChoice',
          'REJECTED_BEFORE_CLAIM',
        ),
        latestFallbacks: 0,
      },
    },
    A05: {
      name: 'Atomic receipt',
      needs:
        'Three commits, one immutable receipt and an induced consumer abort',
      observed: {
        ...original,
        pinnedConnections: distinct(4),
        connectionTargets: Array(4).fill(scope.target),
        finiteOneUsePairs: true,
        commits: ['registrar', 'issuer', 'consumer'],
        commitIdentities: distinct(3),
        admittedBackendAndFullXid: digest,
        claimedBackendAndFullXid: same(bound?.admittedBackendAndFullXid),
        executedBackendAndFullXid: same(bound?.admittedBackendAndFullXid),
        mutationCommit: same(bound?.commitIdentities?.[2]),
        receiptCommit: same(bound?.commitIdentities?.[2]),
        receipt: digest,
        receiptBindings: fields(
          'command tenant actor session source request backendAndFullXid nativeRecord revision watermark',
          'EXACT',
        ),
        receiptUpdates: 'DENIED',
        legacyReceiptsChanged: 0,
        abort: { mutations: 0, receipts: 0, reuse: 'DENIED' },
      },
    },
    A06: {
      name: 'ACK durability',
      needs:
        'D2 durable custody ACK, identity recheck and interrupted acknowledgments',
      observed: {
        receipt,
        canonicalDurableAt: measured,
        independentDurableAt: measured,
        identityRecheckedAt: measured,
        successAt: (t) => {
          const required = [
            sequence.canonicalDurableAt,
            sequence.independentDurableAt,
            sequence.identityRecheckedAt,
          ];
          if (!required.every(measured)) return undefined;
          return measured(t) && t > Math.max(...required);
        },
        identity: 'CURRENT',
        interruptions: fields(
          'lostAck contradictoryAck processLoss journalFailure',
          'UNKNOWN',
        ),
        furtherMutations: 0,
      },
    },
    A07: {
      name: 'Concurrency and revocation',
      needs:
        'Competing original claims and authorization checks after lock waits',
      observed: {
        simultaneousClaims: [scope.request, scope.request],
        executions: (n) => n === 0 || n === 1,
        afterWait: current,
        beforeCommit: current,
        duringWait: { revoked: 'DENIED', sourceChanged: 'DENIED' },
        replacementIds: 0,
        recycledClaims: 0,
      },
    },
    A08: {
      name: 'Exact reconciliation',
      needs: 'Authorized original receipt read and read-only UNKNOWN outcomes',
      observed: {
        ...original,
        originalOutcome: 'UNKNOWN',
        authorizedRead: (v) => v === 'UNKNOWN' || receipt(v),
        unresolved: fields(
          'wrongId missingReceipt foreignStaff revokedStaff contradictory',
          'UNKNOWN',
        ),
        operations: fields(
          'writes retries rebinds replacements publicationBypasses',
          0,
        ),
      },
    },
    A09: {
      name: 'Staff projection',
      needs:
        'Exact staff provenance, safe note, projection and revocation checks',
      observed: {
        ...original,
        receipt,
        staff: 'CURRENT_MEMBER_AAL2',
        fields: (v) =>
          Array.isArray(v) &&
          v.length === 4 &&
          ['customer_name', 'project_name', 'property_label', 'receipt'].every(
            (key) => v.includes(key),
          ),
        note: 'EXACT_SAFE_TEXT',
        leaks: fields(
          'environment credentials otherTenant otherCustomer internalCost staffOnlyToCustomer',
          0,
        ),
        afterRevocation: 'DENIED',
      },
    },
    A10: {
      name: 'Rollback resistance',
      needs: 'Independent fence, spent-claim probes and all-writer quarantine',
      observed: {
        independentFence: true,
        uncoveredWriters: 0,
        authority: fields(
          'rollback savepoint olderDatabase diskRollback restart',
          'SPENT',
        ),
        writes: fields('fenceUnavailable wrongEpoch', 0),
        quarantine: fields('fenceUnavailable wrongEpoch', 'ALL_WRITERS'),
        restoredFromHistoricalEvidence: false,
      },
    },
    A11: {
      name: 'Matched recovery',
      needs:
        'D3 separately authorized recovery, matched set, measured RPO/RTO and cleanup',
      observed: {
        recoveryAuthorization: (v) => digest(v) && v !== scope.authorization,
        backup,
        restored: Object.fromEntries(
          Object.keys(backup).map((key) => [
            key,
            same(records.A11?.observed?.backup?.[key]),
          ]),
        ),
        quarantine: fields('writers providers', 'ALL'),
        externalRevocation: 'CURRENT',
        reconciliation: 'EXACT_READ_ONLY',
        rpoMs: measured,
        rtoMs: measured,
        cleanup: 'VERIFIED',
      },
    },
    A12: {
      name: 'Bounded result',
      needs:
        'Independent A01–A11 acceptance and one internal request, receipt and staff read',
      observed: {
        ...original,
        receipt,
        acceptedArtifacts: Object.fromEntries(
          Array.from({ length: 11 }, (_, index) => {
            const id = 'A' + String(index + 1).padStart(2, '0');
            return [id, same(records[id]?.artifact)];
          }),
        ),
        internalRequests: 1,
        immutableReceipts: 1,
        authorizedStaffReads: 1,
        effects: fields(
          'customerDelivery issuance contract workCompletion payment dispatch provider productionRelease',
          0,
        ),
        additionalAuthority: false,
      },
    },
  };
}
