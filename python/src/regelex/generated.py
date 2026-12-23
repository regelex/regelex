# ruff: noqa: E501, UP040
"""Generated from https://regelex.com/openapi.json. Do not edit."""

from __future__ import annotations

from typing import Any, Literal, NotRequired, TypeAlias, TypedDict


class ActChangeFeed(TypedDict):
    version: str
    title: str
    description: str
    home_page_url: str
    feed_url: str
    items: list[ActChangeFeedItem]
    next_after: str | None


class ActChangeFeedExtension(TypedDict):
    kind: Literal[
        "amendment_effect",
        "consolidated_version",
        "corrigendum",
        "procedure_milestone",
        "consultation_milestone",
    ]
    subject_key: str
    address: NotRequired[str | None]
    cause_key: NotRequired[str | None]
    event_date: NotRequired[str | None]
    not_yet_in_consolidated_text: bool
    evidence: ChangeLogEvidence


class ActChangeFeedItem(TypedDict):
    id: str
    url: str
    title: str
    content_text: str
    date_published: str
    _regelex: ActChangeFeedExtension


class ActChanged(TypedDict):
    act: str
    places_changed: int
    changed_by: str


class ActConcernedByCase(TypedDict):
    celex: str
    name: str | None
    relation: str
    page: str | None


class ActProcedureReference(TypedDict):
    procedure: str
    stated_as: list[ProcedureReferenceStatement]
    held: bool


class ActProcedureReferences(TypedDict):
    stated_on_the_act: list[ActProcedureReference]
    flags: list[ReadingFlag]
    other_records: NotRequired[int | None]
    reads: NotRequired[str | None]


ActRecordResponse = TypedDict(
    "ActRecordResponse",
    {
        "requested": "str",
        "on": "str",
        "work": "WorkResolution",
        "what": "NotRequired[DocumentKind | None]",
        "name": "NotRequired[str | None]",
        "title": "NotRequired[DocumentTitle | None]",
        "short_title": "NotRequired[DocumentShortTitle | None]",
        "versions": "NotRequired[DocumentVersions | None]",
        "not_yet_in_force": "NotRequired[bool | None]",
        "validity": "NotRequired[DocumentValidity | None]",
        "applicability": "NotRequired[DocumentApplicability | None]",
        "english": "NotRequired[EnglishEdition | None]",
        "outbound": "NotRequired[dict[str, DocumentLinkGroup] | None]",
        "inbound": "NotRequired[InboundDocumentLinks | None]",
        "quality": "NotRequired[list[SourceQualityIssue] | None]",
        "stated_only_in_axioms": "NotRequired[dict[str, list[SourceAnnotation]] | None]",
        "freshness": "NotRequired[ReadingFreshness | None]",
        "text": "NotRequired[ActTextStatus | None]",
        "procedures": "NotRequired[ActProcedureReferences | None]",
        "court": "NotRequired[CourtRecord | None]",
        "wording": "NotRequired[StandaloneWordingStatus | None]",
        "deleted": "NotRequired[SourceDeletion | None]",
        "availability": "NotRequired[DocumentAvailability | None]",
        "languages_and_formats": "NotRequired[LanguagesAndFormats | None]",
        "embargo_until": "NotRequired[str | None]",
        "reading_status": "NotRequired[ReadingStatusSummary | None]",
        "class": "NotRequired[str | None]",
        "sections": "NotRequired[ReadingSections | None]",
    },
)

ActTextStatus = TypedDict(
    "ActTextStatus",
    {
        "served": "ServedVersion",
        "effects": "NotRequired[list[WordingEffect] | None]",
        "flags": "list[ReadingFlag]",
        "class": "str",
        "amended_amenders": "NotRequired[list[str] | None]",
        "corrigenda": "NotRequired[list[WordingCorrection] | None]",
        "applies_later": "NotRequired[list[LaterApplication] | None]",
        "corrigenda_of_amenders": "NotRequired[list[WordingCorrection] | None]",
        "unconsolidated": "NotRequired[int | None]",
        "role_not_classified": "NotRequired[int | None]",
        "not_established": "NotRequired[int | None]",
        "act": "NotRequired[UnderlyingAct | None]",
    },
)


class AdoptedText(TypedDict):
    document: str
    stated_by: str


AdvisoryCommitteeDocumentLinkEnd = TypedDict(
    "AdvisoryCommitteeDocumentLinkEnd",
    {
        "is": "str",
        "title": "NotRequired[str | None]",
        "advisory_body_document": "str",
    },
)


class AmendmentAuthor(TypedDict):
    members: NotRequired[str | None]
    on_behalf_of: NotRequired[str | None]


class AmendmentColumn(TypedDict):
    heading: str | None
    paragraphs: list[list[AmendmentTextRun]]


class AmendmentDocument(TypedDict):
    document: str
    link: str
    stated_by: str
    type: NotRequired[str | None]
    title: NotRequired[str | None]
    date: NotRequired[str | None]
    proposes_changing: NotRequired[str | None]
    file: NotRequired[str | None]
    read: NotRequired[bool | None]
    read_on: NotRequired[str | None]
    amendments: NotRequired[int | None]
    numbers: NotRequired[list[int] | None]
    rapporteur_named: NotRequired[str | None]
    rapporteur_named_reads: NotRequired[str | None]
    standing: NotRequired[str | None]
    marked_reads: NotRequired[str | None]
    reads: NotRequired[str | None]
    other_files: NotRequired[list[str] | None]
    type_label: NotRequired[str | None]


AmendmentInListLinkEnd = TypedDict(
    "AmendmentInListLinkEnd",
    {
        "is": "str",
        "title": "NotRequired[str | None]",
        "list": "str",
        "amendment": "int",
    },
)


class AmendmentOfTextAdoptedStep(TypedDict):
    step: Literal["amendment of the text adopted"]
    how: Literal["our reading", "unavailable"]
    reason: NotRequired[str | None]
    statement: str
    reached: NotRequired[ParliamentDocumentLinkEnd | None]
    amendment_number: int | None
    method: str | None
    error_rate: str | None
    amendments_read: int | None
    readings: HowReadingsAreAskedFor | None
    statements: NotRequired[list[StatementOfReadingOfRegelex | TraceStatement]]


AmendmentRangeLinkEnd = TypedDict(
    "AmendmentRangeLinkEnd",
    {
        "is": "str",
        "title": "NotRequired[str | None]",
        "amended_document": "str",
        "first_amendment": "int",
        "last_amendment": "int",
    },
)


class AmendmentTextRun(TypedDict):
    text: str
    bold_italic: NotRequired[bool | None]


class AmendmentVotedOn(TypedDict):
    amended_document: str | None
    number: int | None
    amendment: str | None
    number_as_printed: str | None
    corresponding_part: str | None
    stated_range: StatedRangeOfAmendments | None
    numbers_decision_names: list[int] | None
    trace: HowTraceFromAmendmentIsAsked | None


class AmendmentsPage(TypedDict):
    documents: list[str]
    tabled_by: str | None
    passage: str | None
    total: int
    offset: int
    limit: int | None
    next_offset: int | None


class AnnotatedSourceValue(TypedDict):
    datatype: NotRequired[str | None]
    kind: str
    lang: str | None
    value: str


class ApiError(TypedDict):
    error: str
    code: str
    feedback: NotRequired[FeedbackHelp | None]
    outcome: NotRequired[str | None]
    nearby: NotRequired[list[str] | None]
    version: NotRequired[str | None]
    reference: NotRequired[str | None]
    tool: NotRequired[SuggestedTool | None]
    url: NotRequired[str | None]
    api: NotRequired[str | None]
    availability: NotRequired[DocumentAvailability | None]
    matches: NotRequired[
        list[RegisteredOrganisation | DocumentByCelexLinkEnd | WorkAddressLinkEnd] | None
    ]


class AppealRuling(TypedDict):
    ruling: UnderlyingAct
    words: str
    date: str | None
    case_numbers: CourtCaseNumbers
    reads: str


class ApplicationAmendmentNotice(TypedDict):
    celex: str
    label: NotRequired[str | None]
    status: Literal[
        "unconsolidated", "consolidated", "not_established", "later", "validity_statement"
    ]
    touches_application_article: bool
    reads: str
    url: str


class ApplicationArticleReference(TypedDict):
    address: str
    name: str
    heading: NotRequired[str | None]
    kind: Literal["application", "transitional"]
    url: str
    text: NotRequired[str | None]


ApplicationProvision = TypedDict(
    "ApplicationProvision",
    {
        "provision": "str",
        "address_for_act_text": "str",
        "pointed_to_from_stated_dates": "list[DatePointingToProvision]",
        "changed_since_adopted": "bool",
        "changes": "list[ProvisionChange]",
        "wording_in_act_as_adopted": "NotRequired[str | None]",
        "act_as_adopted_reads": "NotRequired[str | None]",
        "current_wording_in_consolidated_version": "NotRequired[str | None]",
        "consolidated_version_read": "NotRequired[str | None]",
        "wording_not_repeated": "NotRequired[str | None]",
        "class": "str",
        "reads": "NotRequired[str | None]",
        "flags": "NotRequired[list[ReadingFlag] | None]",
    },
)


class ApplicationStage(TypedDict):
    date: str | None
    partial: bool
    provisional: bool
    comments: list[str]
    comments_in_words: list[str]
    comment_points_to: list[ArticleReference]
    comment_not_read: NotRequired[list[str] | None]
    pointers_not_read: NotRequired[list[UnreadApplicationPointer] | None]
    stated: NotRequired[str | None]
    flags: NotRequired[list[ReadingFlag] | None]
    provisions_this_date_points_to: NotRequired[list[str] | None]


class ArticleReference(TypedDict):
    article: str
    parts: list[str]
    stated: str


AskedCommissionDocument = TypedDict(
    "AskedCommissionDocument",
    {
        "is": "str",
        "title": "NotRequired[str | None]",
        "commission_document": "str",
        "documents": "list[DocumentByCelexLinkEnd | WorkAddressLinkEnd] | None",
    },
)

AskedDocumentByCelex = TypedDict(
    "AskedDocumentByCelex",
    {
        "is": "str",
        "title": "NotRequired[str | None]",
        "celex": "str",
        "page": "str | None",
        "api": "str | None",
        "tool": "SuggestedTool | None",
        "work_address": "str | None",
        "celex_requested": "str | None",
    },
)


class AvailabilityCode(TypedDict):
    code: str
    label: str | None
    tag: NotRequired[str | None]


class ChangeLocationItem(TypedDict):
    code: str | None
    name: str | None
    text: str
    label: NotRequired[str | None]


class ChangeLogEventItem(TypedDict):
    event_id: str
    kind: Literal[
        "amendment_effect",
        "consolidated_version",
        "corrigendum",
        "procedure_milestone",
        "consultation_milestone",
    ]
    subject_kind: Literal["act", "procedure", "consultation"]
    subject_key: str
    address: NotRequired[str | None]
    cause_key: NotRequired[str | None]
    event_date: NotRequired[str | None]
    event_date_label: str
    observed_at: str
    recorded_at: str
    not_yet_in_consolidated_text: bool
    summary: str
    evidence: ChangeLogEvidence


class ChangeLogEvidence(TypedDict):
    source_url: str
    source_system: str
    stated_date: NotRequired[str | None]
    document_date: NotRequired[str | None]
    effect_start_date: NotRequired[str | None]
    action: NotRequired[str | None]
    place_stated: NotRequired[str | None]
    consolidated_acts: NotRequired[list[str] | None]
    previous_reference: NotRequired[str | None]
    current_reference: NotRequired[str | None]


ChangeLogResponse = TypedDict(
    "ChangeLogResponse",
    {
        "items": "list[ChangeLogEventItem]",
        "next_cursor": "str | None",
        "has_more": "bool",
        "class": 'Literal["derived"]',
        "scope": "str",
    },
)


class ChangeStated(TypedDict):
    how: str
    wording_changed_on: str | None
    wording_changed_on_is: str | None
    reads: str | None
    starts_on: str | None
    starts_on_is: str | None


class ChangesExportItem(TypedDict):
    event_id: str
    kind: str
    subject_kind: str
    subject_key: str
    address: NotRequired[str | None]
    cause_key: NotRequired[str | None]
    event_date: NotRequired[str | None]
    observed_at: str
    not_yet_in_consolidated_text: bool
    summary: str
    evidence: ChangeLogEvidence


class ChangesStep(TypedDict):
    how: Literal["stated", "unavailable"]
    reason: NotRequired[str | None]
    statement: str
    statements: NotRequired[list[TraceStatement]]
    step: Literal["changes"]
    reached: RelationsAsked | None
    acts_changed: list[ActChanged]


class CheckCitationResponse(TypedDict):
    asked: CitationCheckAsked
    resolved: bool
    exists: bool
    celex: NotRequired[str | None]
    title: NotRequired[str | None]
    unit_address: NotRequired[str | None]
    unit_name: NotRequired[str | None]
    regelex_url: NotRequired[str | None]
    official_url: NotRequired[str | None]
    served: NotRequired[CitationCheckServed | None]
    cautions: NotRequired[CitationCheckCautions | None]
    wording: NotRequired[str | None]
    wording_truncated: NotRequired[bool]
    quote_check: NotRequired[CitationQuoteCheck | None]
    unavailable_reason: NotRequired[str | None]


class CitationCheckAsked(TypedDict):
    citation: str
    unit_address: NotRequired[str | None]
    on: NotRequired[str | None]
    language: str


class CitationCheckCautions(TypedDict):
    flags: list[CitationCheckFlag]
    unconsolidated_count: int | None
    unconsolidated: list[CitationCheckUnconsolidatedAmendment]


class CitationCheckFlag(TypedDict):
    flag: str
    detail: str


class CitationCheckServed(TypedDict):
    version_celex: NotRequired[str | None]
    version_date: NotRequired[str | None]
    reads: NotRequired[str | None]
    classification: NotRequired[str | None]
    requested_date: NotRequired[str | None]


class CitationCheckUnconsolidatedAmendment(TypedDict):
    celex: NotRequired[str | None]
    title: NotRequired[str | None]
    date: NotRequired[str | None]


class CitationDocument(TypedDict):
    celex: str | None
    title: str | None
    api: str | None


class CitationEdge(TypedDict):
    from_work: str
    to_work: str
    statement: CitationStatement


class CitationNeighbors(TypedDict):
    scope: str
    incomplete_reason: str | None
    documents: dict[str, CitationDocument] | None
    work: str
    direction: Literal["incoming", "outgoing"]
    outcome: Literal["complete", "search_incomplete"]
    items: list[CitationEdge] | None
    next_cursor: str | None


class CitationPath(TypedDict):
    scope: str
    incomplete_reason: str | None
    documents: dict[str, CitationDocument] | None
    from_work: str
    to_work: str
    max_hops: int
    outcome: Literal[
        "found", "reachable_graph_exhausted", "no_path_within_hop_limit", "search_incomplete"
    ]
    citation_path: list[CitationEdge] | None


class CitationQuoteCheck(TypedDict):
    how: Literal["our reading"]
    method: str
    exact_match: bool
    substring_match: bool
    match_kind: Literal["exact", "substring", "case_insensitive_substring", "not_found"]


class CitationStatement(TypedDict):
    how: Literal["stated"]
    reason: None
    stated_by: str
    evidence: LinkEvidence


CommissionDocumentLinkEnd = TypedDict(
    "CommissionDocumentLinkEnd",
    {
        "is": "str",
        "title": "NotRequired[str | None]",
        "commission_document": "str",
    },
)

CommissionExpertGroupLinkEnd = TypedDict(
    "CommissionExpertGroupLinkEnd",
    {
        "is": "str",
        "title": "NotRequired[str | None]",
        "expert_group": "str",
        "link": "str",
    },
)

CommissionInternalProcedureLinkEnd = TypedDict(
    "CommissionInternalProcedureLinkEnd",
    {
        "is": "str",
        "title": "NotRequired[str | None]",
        "commission_procedure": "str",
        "link": "str",
        "workflow_type": "NotRequired[str | None]",
        "responsible_dg": "NotRequired[str | None]",
        "planned_adoption_start": "NotRequired[str | None]",
        "planned_adoption_end": "NotRequired[str | None]",
        "summary": "NotRequired[str | None]",
    },
)


class CommissionMeeting(TypedDict):
    meeting: str
    title: str
    date: str | None
    date_stated: str | None
    location: str | None
    subject: str | None
    officials: list[MeetingOfficial]
    official_identity_note: str
    organisations: list[MeetingOrganisation]
    minutes: MeetingMinutes
    source: str
    stated_by: str
    read_on: str | None
    page: str
    api: str


CommissionMeetingLinkEnd = TypedDict(
    "CommissionMeetingLinkEnd",
    {
        "is": "str",
        "title": "NotRequired[str | None]",
        "meeting": "str",
        "page": "str",
        "api": "str",
    },
)

CommissionMeetingListLinkEnd = TypedDict(
    "CommissionMeetingListLinkEnd",
    {
        "is": "str",
        "title": "NotRequired[str | None]",
        "meeting_list": "str",
        "link": "str",
    },
)


class CommissionMeetings(TypedDict):
    meetings: list[CommissionMeeting]
    page: MeetingsPage
    reads: str


class CommissionMilestone(TypedDict):
    event: str
    stated_date: str
    previous_event: str | None


CommissionOfficialAppearanceLinkEnd = TypedDict(
    "CommissionOfficialAppearanceLinkEnd",
    {
        "is": "str",
        "title": "NotRequired[str | None]",
        "official_appearance": "str",
        "page": "str",
        "api": "str",
    },
)


class CommissionerProcedureRole(TypedDict):
    procedure: str
    role: str | None
    dg: str | None
    title: str | None
    titles_in_other_languages: NotRequired[list[TranslatedTitle] | None]


class CommitteeFinalVote(TypedDict):
    document: str
    link: str
    file: str
    stated_by: str
    heading: str
    role: Literal[
        "committee_responsible",
        "committee_asked_for_opinion",
        "committee_asked_for_budgetary_assessment",
    ]
    committees: list[str]
    date_adopted: NotRequired[str | None]
    counts: CommitteeVoteCounts
    procedure_table_counts: NotRequired[CommitteeVoteCounts | None]
    member_counts: CommitteeVoteCounts
    by_position: CommitteeVoteByPosition


class CommitteeOpinionSummarised(TypedDict):
    opinion: ParliamentDocumentLinkEnd
    type: str | None
    type_label: str | None
    date: str | None


class CommitteeOpinionsStep(TypedDict):
    how: Literal["stated", "unavailable"]
    reason: NotRequired[str | None]
    statement: str
    statements: NotRequired[list[TraceStatement]]
    step: Literal["committee opinions"]
    reached: NotRequired[ProcedureLinkEnd | None]
    opinions: list[CommitteeOpinionSummarised]
    opinions_page: ListPage


class CommitteeVoteByPosition(TypedDict):
    in_favour: list[VoteGroup]
    against: list[VoteGroup]
    abstentions: list[VoteGroup]


class CommitteeVoteCounts(TypedDict):
    in_favour: int
    against: int
    abstentions: int


class ComparedWordingRun(TypedDict):
    op: Literal["equal", "removed", "added"]
    text: str


class ComparisonChange(TypedDict):
    how: list[str]
    within: list[str]
    whole: list[str]
    own_words: NotRequired[list[str] | None]
    also_marked: list[str] | None
    versions_between_not_held: list[str]


ComparisonResponse = TypedDict(
    "ComparisonResponse",
    {
        "language": "NotRequired[ReadingLabel | None]",
        "requested": "str",
        "address": "str",
        "from": "ComparisonSide",
        "to": "ComparisonSide",
        "same_version": "bool | None",
        "reads": "str",
        "compared": "bool",
        "diff": "list[ComparedWordingRun]",
        "renumbered_units": "NotRequired[list[RenumberedUnitComparison] | None]",
        "changed_by": "NotRequired[str | None]",
        "change": "NotRequired[ComparisonChange | None]",
        "same_wording": "NotRequired[bool | None]",
        "why": "NotRequired[str | None]",
    },
)


class ComparisonSide(TypedDict):
    version: str | None
    on: NotRequired[str | None]
    dated: NotRequired[str | None]
    label: NotRequired[str | None]
    reads: NotRequired[str | None]
    nearby: NotRequired[list[str] | None]
    flags: NotRequired[list[ReadingFlag] | None]
    unconsolidated: NotRequired[int | None]


class ConsolidationBase(TypedDict):
    stated: list[str]
    works: list[str]
    celex: list[str]


class ConsultationDocument(TypedDict):
    document: str
    page: str | None
    title: str | None
    language: str | None
    url: str


class ConsultationDocumentResponse(TypedDict):
    document: str
    page: str
    source: str
    stated_by: str
    publications: list[PublicationOccurrence]
    read_on: str | None
    wording: DocumentWording
    outline: list[PublicationDocumentUnit]


class ConsultationFeed(TypedDict):
    title: str
    description: str
    home_page_url: str
    feed_url: str
    version: str
    items: list[ConsultationFeedItem]
    next_after: str | None


class ConsultationFeedItem(TypedDict):
    id: str
    url: str
    content_text: str
    date_published: str
    _commission: CommissionMilestone


class ConsultationListed(TypedDict):
    consultation: str
    title: str | None
    page: str
    api: str


class ConsultationProcedures(TypedDict):
    linked: NotRequired[list[LinkedProcedure] | None]
    reads: NotRequired[str | None]


class ConsultationPublication(TypedDict):
    type: str | None
    type_label: str | None
    stage: str | None
    stage_label: str | None
    reference: str | None
    published: str | None
    feedback: str | None
    feedback_label: str | None
    feedback_from: str | None
    feedback_until: str | None
    feedback_weeks: int | None
    planned_from: str | None
    planned_until: str | None
    feedback_received: int | None
    documents: list[ConsultationDocument]


class ConsultationPublicationResponses(TypedDict):
    attribution_reads: NotRequired[str | None]
    organisations_matching: NotRequired[int | None]
    publication: str
    type: str | None
    type_label: str | None
    stated: int | None
    read: bool
    responses_read: int | None
    reads: str | None
    read_on: NotRequired[str | None]
    by_kind: NotRequired[dict[str, int] | None]
    by_kind_labels: NotRequired[dict[str, str | None]]
    persons: NotRequired[int | None]
    persons_reads: NotRequired[str | None]
    register_number_reads: NotRequired[str | None]
    said_in_english_reads: NotRequired[str | None]
    organisations: NotRequired[list[OrganisationSubmission] | None]


class ConsultationResponse(TypedDict):
    consultation: str
    held: bool
    stated_by: str
    title: str | None
    summary: str | None
    reference: str | None
    department: str | None
    foreseen_act: str | None
    foreseen_act_label: str | None
    legal_basis: list[ContextLegalBasisProvision]
    evaluation: bool | None
    stage: str | None
    stage_label: str | None
    status: str | None
    status_label: str | None
    feedback: str | None
    feedback_label: str | None
    published: str | None
    publications: NotRequired[list[ConsultationPublication] | None]
    responses: NotRequired[list[ConsultationPublicationResponses] | None]
    procedures: ConsultationProcedures
    read_on: str | None
    page: str
    responses_page: NotRequired[ResponsesPage | None]
    sections: NotRequired[ContextSections | None]


class ConsultationSubmissionResponse(TypedDict):
    feedback_response: str
    publication: str | None
    consultation: str | None
    attribution_reads: str | None
    submission: OrganisationSubmission
    read_on: str | None
    stated_by: str


class ConsultationsListResponse(TypedDict):
    total: int
    offset: int
    limit: int
    next_offset: int | None
    consultations: list[ConsultationListed]


class ContainedDocument(TypedDict):
    work: str
    celex: str | None
    document: NotRequired[str | None]
    link: NotRequired[str | None]
    celex_reads: NotRequired[str | None]
    commission_document: NotRequired[str | None]
    council_document: NotRequired[str | None]
    council_document_sources: NotRequired[CouncilDocumentSources | None]
    opinion_document: NotRequired[str | None]


class ContentsEntry(TypedDict):
    address: str
    name: str
    number_stated: str | None
    heading: str | None
    removed: str | None


class ContextDocumentAvailability(TypedDict):
    exists: bool | None
    languages: list[AvailabilityCode] | None
    english_formats: list[AvailabilityCode] | None
    english: ContextEnglishAvailability
    checked_on: str | None
    documents: NotRequired[list[str] | None]
    source_formats: NotRequired[list[LanguageFormats] | None]
    source_last_checked_on: NotRequired[str | None]
    source_latest_reads: NotRequired[str | None]


class ContextDocumentLink(TypedDict):
    document: str
    link: str | None


class ContextEnglishAvailability(TypedDict):
    status: str
    reads: str
    checked_on: NotRequired[str | None]
    source_material_retrieved: NotRequired[bool | None]


class ContextFlag(TypedDict):
    flag: str
    reads: NotRequired[str | None]
    detail: NotRequired[str | None]
    titles: NotRequired[list[str] | None]
    characters: NotRequired[int | None]
    pages: NotRequired[int | None]


class ContextLegalBasisProvision(TypedDict):
    document: str | None
    article: str | None
    paragraph: str | None
    alinea: str | None
    point: str | None
    phrase: str | None
    reads: NotRequired[LegalBasisReading | None]


class ContextLink(TypedDict):
    label: str
    url: str


class ContextMeetingOfficial(TypedDict):
    name: str | None
    title: str | None


class ContextMeetingOrganisation(TypedDict):
    name: str | None
    register_number: str | None


class ContextSections(TypedDict):
    left_out: NotRequired[list[str] | None]
    same_as: NotRequired[dict[str, str] | None]
    included: NotRequired[list[str] | None]


class CouncilDocument(TypedDict):
    document: str
    page: str
    stated_by: str
    standing: str
    council_pdf: CouncilPdfAvailability
    wording: DocumentWordingAvailability
    read_on: NotRequired[str | None]
    marking: NotRequired[CouncilMarking | None]
    first_page: NotRequired[CouncilDocumentFirstPage | None]


class CouncilDocumentCatalogueRecord(TypedDict):
    stated_by: str
    held: bool
    titles: NotRequired[list[str] | None]
    types: NotRequired[list[str] | None]
    type_labels: NotRequired[list[str | None]]
    dates: NotRequired[list[str] | None]
    part_of_this_step: NotRequired[bool | None]
    english_pdf_held: NotRequired[bool | None]
    read_on: NotRequired[str | None]
    reads: NotRequired[str | None]
    records: NotRequired[int | None]


class CouncilDocumentFirstPage(TypedDict):
    subject: NotRequired[CouncilPrintedField | None]
    document_type: NotRequired[CouncilPrintedField | None]
    place_and_date: NotRequired[CouncilPrintedField | None]
    original_language: NotRequired[CouncilPrintedField | None]
    sender: NotRequired[CouncilPrintedField | None]
    recipient: NotRequired[CouncilPrintedField | None]
    dated: NotRequired[CouncilPrintedField | None]
    previous_documents: NotRequired[CouncilPrintedField | None]
    commission_documents: NotRequired[CouncilPrintedField | None]
    interinstitutional_files: NotRequired[list[CouncilProcedureReference] | None]
    date_of_receipt: NotRequired[CouncilPrintedField | None]
    meeting_date: NotRequired[CouncilPrintedField | None]
    meeting_time: NotRequired[CouncilPrintedField | None]
    meeting_venue: NotRequired[CouncilPrintedField | None]


CouncilDocumentLinkEnd = TypedDict(
    "CouncilDocumentLinkEnd",
    {
        "is": "str",
        "title": "NotRequired[str | None]",
        "council_document": "str",
        "page": "str",
        "api": "str",
    },
)


class CouncilDocumentResponse(TypedDict):
    document: CouncilDocument
    wording: NotRequired[DocumentWording | None]
    flags: NotRequired[list[ContextFlag] | None]


class CouncilDocumentSources(TypedDict):
    number: str
    publications_office_record: CouncilDocumentCatalogueRecord
    council_pdf: CouncilPdfAvailability
    wording: NotRequired[DocumentWordingAvailability | None]


class CouncilMarking(TypedDict):
    stated: str
    printed: str
    reads: str


class CouncilPdfAvailability(TypedDict):
    stated_by: str
    served: bool | None
    url: str | None
    checked_on: str | None
    reads: str


class CouncilPrintedField(TypedDict):
    stated: str
    label: NotRequired[str | None]


class CouncilProcedureReference(TypedDict):
    stated: str
    read: str | None


class CourtAppeal(TypedDict):
    reads: NotRequired[str | None]
    rulings: NotRequired[list[AppealRuling] | None]
    not_fetched: NotRequired[list[str] | None]


class CourtCalendar(TypedDict):
    date_from: str
    date_to: str
    events: list[CourtCalendarEvent]
    stated_by: str
    source: str
    read_on: str | None


class CourtCalendarEvent(TypedDict):
    day: str
    time: str | None
    event: str
    name: str | None
    court: str | None
    formation: str | None
    subject: str | None
    room: str | None
    streamed: bool
    case: CourtCaseReference


class CourtCase(TypedDict):
    number: str
    page: str | None
    api: str
    name: str | None
    court: str
    state: Literal["pending", "closed"] | None
    state_label: str
    lodged: str | None
    closed: str | None
    source: str
    procedures: list[CourtProcedure]
    related_cases: list[RelatedCourtCase]
    acts_concerned: list[ActConcernedByCase]
    calendar: list[CourtCalendarEvent]
    documents: list[CourtCaseDocument]
    press_releases: list[CourtPressRelease]
    documents_listed_by_the_court: bool
    stated_by: str
    read_on: str | None
    documents_read_on: str | None


class CourtCaseDocument(TypedDict):
    kind: str | None
    date: str | None
    celex: str | None
    ecli: str | None
    files: list[CourtDocumentFile]
    page: str | None


CourtCaseLinkEnd = TypedDict(
    "CourtCaseLinkEnd",
    {
        "is": "str",
        "title": "NotRequired[str | None]",
        "court_case": "str",
    },
)

CourtCaseNumber = TypedDict(
    "CourtCaseNumber",
    {
        "case": "str",
        "from": "list[str]",
        "from_labels": "list[str | None]",
    },
)


class CourtCaseNumbers(TypedDict):
    language: NotRequired[str | None]
    stated: NotRequired[list[str] | None]
    read: NotRequired[list[CourtCaseNumber] | None]
    reads: NotRequired[str | None]


class CourtCaseReference(TypedDict):
    number: str
    page: str | None
    api: str


class CourtCaseSummary(TypedDict):
    number: str
    page: str | None
    api: str
    name: str | None
    court: str
    state: Literal["pending", "closed"] | None
    state_label: str
    lodged: str | None
    closed: str | None
    source: str


class CourtCases(TypedDict):
    cases: list[ListedCourtCase]
    page: CourtCasesPage
    stated_by: str


class CourtCasesPage(TypedDict):
    offset: int
    limit: int
    total: int
    next_offset: int | None


class CourtDocumentFile(TypedDict):
    language: str
    url: str
    format: Literal["HTML", "PDF"]


class CourtFile(TypedDict):
    language: str
    url: str


class CourtParties(TypedDict):
    stated: NotRequired[list[str] | None]
    language: NotRequired[str | None]
    reads: NotRequired[str | None]


class CourtPressRelease(TypedDict):
    number: str
    day: str
    title: str
    summary: str | None
    files: list[CourtFile]


class CourtProcedure(TypedDict):
    number: str
    name: str | None
    state: Literal["pending", "closed"] | None
    lodged: str | None
    closed: str | None
    language: str | None
    formation: str | None
    advocate_general: str | None
    referring_court: str | None
    kinds_of_procedure: list[str]
    subjects: list[str]


CourtRecord = TypedDict(
    "CourtRecord",
    {
        "kind": "list[str]",
        "court": "str | None",
        "date": "NotRequired[str | None]",
        "ecli": "NotRequired[str | None]",
        "date_and_ecli": "NotRequired[str | None]",
        "case_numbers": "CourtCaseNumbers",
        "parties": "CourtParties",
        "languages_of_the_case": "list[str]",
        "advocate_general": "list[str]",
        "judge_rapporteur": "list[str]",
        "judge_rapporteur_in_text": "NotRequired[list[str] | None]",
        "formation": "list[str]",
        "formation_labels": "list[str | None]",
        "procedure": "list[str]",
        "procedure_labels": "list[str | None]",
        "subject_matter": "dict[str, list[str]]",
        "subject_matter_statement_labels": "dict[str, str | None]",
        "subject_matter_labels": "dict[str, list[str | None]]",
        "stated_appeal_cases": "list[str]",
        "opinion": "list[RelatedDocument]",
        "appeal": "NotRequired[CourtAppeal | None]",
        "flags": "list[ReadingFlag]",
        "class": "str",
    },
)


class DatePointingToProvision(TypedDict):
    stated_date: str | None
    stated_comment: str


class DebateLanguageOption(TypedDict):
    tag: str
    label: str


class DebateRecording(TypedDict):
    url: str
    start: str
    end: str
    embed_url: str


class DebateSpeech(TypedDict):
    id: str
    speaker: str
    paragraphs: list[str]
    language: str | None
    start_time: str | None
    end_time: str | None
    member_id: str | None
    member_name: str | None
    member_page: str | None
    member_profile: str | None
    video: DebateSpeechVideo | None
    edition: DebateSpeechEdition | None


class DebateSpeechEdition(TypedDict):
    activity_id: str
    kind: str
    source_language: str | None
    source_languages: list[str]
    paragraphs: list[str]
    language_tags: list[str]
    language_tag: str | None
    is_machine: bool
    source_url: str


class DebateSpeechVideo(TypedDict):
    url: str
    embed_url: NotRequired[str | None]
    id: str | None
    start: str
    end: str
    local_start_time: str
    member_id: str | None
    activity_id: str | None
    source_language: str | None
    matched_by: str


class DebateTranscriptLanguage(TypedDict):
    available: list[str]
    available_options: list[DebateLanguageOption]
    selected: str
    selected_label: str
    requested: str | None
    requested_label: str | None


class DecisionAndRollCallStep(TypedDict):
    how: Literal["stated", "unavailable"]
    reason: NotRequired[str | None]
    statement: str
    statements: NotRequired[list[TraceStatement]]
    step: Literal["decision and roll call"]
    reached: NotRequired[VoteLinkEnd | None]
    vote: TraceDecisionVote | None


DocumentApplicability = TypedDict(
    "DocumentApplicability",
    {
        "reads": "str | None",
        "note": "str | None",
        "stages": "list[ApplicationStage]",
        "not_fixed": "list[ApplicationStage]",
        "deferred_by": "list[str]",
        "flags": "list[ReadingFlag]",
        "class": "str",
        "provisions_in_the_articles_the_stated_dates_point_to": "NotRequired[list[ApplicationProvision] | None]",
    },
)


class DocumentAuthor(TypedDict):
    person: str
    name: str | None


class DocumentAvailability(TypedDict):
    documents: list[str]
    exists: bool | None
    languages: list[ReadingLabel]
    english_formats: list[ReadingLabel]
    english: EnglishAvailability
    edition: NotRequired[EditionAvailability | None]
    source_last_checked_on: str | None
    checked_on: str | None
    source_latest_reads: NotRequired[str | None]


DocumentByCelexLinkEnd = TypedDict(
    "DocumentByCelexLinkEnd",
    {
        "is": "str",
        "title": "NotRequired[str | None]",
        "celex": "str",
        "page": "str | None",
        "api": "str | None",
        "tool": "SuggestedTool | None",
        "work_address": "str | None",
    },
)

DocumentKind = TypedDict(
    "DocumentKind",
    {
        "celex": "str | None",
        "class": "str",
        "corrigendum": "bool",
        "resource_types": "list[str]",
        "resource_type_labels": "list[str | None]",
        "sector": "str | None",
        "is": "str",
        "kind_label": "str",
        "base_celex": "NotRequired[str | None]",
        "document_category": 'Literal["legislation", "proposal", "preparatory", "court_document"]',
        "is_directive": "bool",
        "flags": "list[ReadingFlag]",
        "consolidation": "NotRequired[str | None]",
        "base": "NotRequired[ConsolidationBase | None]",
        "part_of": "NotRequired[list[str] | None]",
    },
)

DocumentLink = TypedDict(
    "DocumentLink",
    {
        "from": "NotRequired[list[str] | None]",
        "until": "NotRequired[list[str] | None]",
        "end_without_start": "NotRequired[list[str] | None]",
        "role": "NotRequired[list[str] | None]",
        "role_says": "NotRequired[list[str] | None]",
        "where": "NotRequired[list[str] | None]",
        "basis": "NotRequired[list[LegalBasisProvision] | None]",
        "work": "RelatedDocument",
        "reads": "NotRequired[str | None]",
    },
)


class DocumentLinkGroup(TypedDict):
    kind: str
    n: int
    links: NotRequired[list[DocumentLink] | None]
    counted: NotRequired[dict[str, int] | None]
    more: NotRequired[int | None]


DocumentLinkQualifiers = TypedDict(
    "DocumentLinkQualifiers",
    {
        "from": "NotRequired[list[str] | None]",
        "until": "NotRequired[list[str] | None]",
        "end_without_start": "NotRequired[list[str] | None]",
        "role": "NotRequired[list[str] | None]",
        "role_says": "NotRequired[list[str] | None]",
        "where": "NotRequired[list[str] | None]",
        "basis": "NotRequired[list[LegalBasisProvision] | None]",
    },
)


class DocumentLinksResponse(TypedDict):
    requested: str
    direction: Literal["in", "out"]
    offset: int
    links: dict[str, DocumentLinkGroup]


class DocumentNamingProcedure(TypedDict):
    celex: str | None
    link: str | None
    work: str
    stated_as: list[DocumentProcedureStatement]
    stated_by: str


DocumentProcedureStatement = TypedDict(
    "DocumentProcedureStatement",
    {
        "stated": "str",
        "in": "str",
    },
)


class DocumentSearchPassage(TypedDict):
    document: PassageDocument
    language: str
    edition: str
    location: PassageLocation
    snippet: str
    rank: float
    match_basis: Literal["words", "meaning", "words and meaning"]
    qualifications: list[str]


DocumentShortTitle = TypedDict(
    "DocumentShortTitle",
    {
        "short_title": "str",
        "names": "list[str]",
        "display_name": "str",
        "stated_by": "str",
        "flags": "list[ReadingFlag]",
        "class": "str",
    },
)

DocumentTitle = TypedDict(
    "DocumentTitle",
    {
        "title": "str | None",
        "lines": "list[str]",
        "display_title": "str | None",
        "flags": "list[ReadingFlag]",
        "class": "str",
    },
)

DocumentValidity = TypedDict(
    "DocumentValidity",
    {
        "in_force_stated": "list[str]",
        "in_force_stated_means": "str",
        "ends": "NotRequired[list[TypedLegalDate] | None]",
        "ended": "bool",
        "end_date": "str | None",
        "class": "str",
        "validity_statements": "NotRequired[list[ValidityStatement] | None]",
        "flags": "list[ReadingFlag]",
        "never_in_force": "NotRequired[bool | None]",
    },
)


class DocumentVersion(TypedDict):
    celex: NotRequired[str | None]
    work: NotRequired[str | None]
    label: NotRequired[str | None]
    date: NotRequired[str | None]
    date_document: NotRequired[str | None]
    entry_into_force: NotRequired[EntryIntoForce | None]
    layer: NotRequired[str | None]
    version: NotRequired[str | None]
    created: NotRequired[str | None]
    languages: NotRequired[list[str] | None]
    language_tags: NotRequired[list[str] | None]
    consolidates: NotRequired[list[str] | None]
    reads: NotRequired[str | None]


DocumentVersions = TypedDict(
    "DocumentVersions",
    {
        "as_adopted": "DocumentVersion",
        "consolidated": "NotRequired[list[DocumentVersion] | None]",
        "revisions": "NotRequired[list[DocumentVersion] | None]",
        "undated": "NotRequired[list[DocumentVersion] | None]",
        "flags": "list[ReadingFlag]",
        "class": "str",
        "coverage": "VersionCoverage",
    },
)

DocumentWording = TypedDict(
    "DocumentWording",
    {
        "class": "str",
        "version": "NotRequired[str | None]",
        "manifestation": "NotRequired[str | None]",
        "format": "NotRequired[str | None]",
        "unit": "NotRequired[WordingUnit | None]",
        "changes": "NotRequired[list[SourceMarkedChange] | None]",
        "text": "NotRequired[str | None]",
        "structure": "NotRequired[list[StructuredWordingNode] | None]",
        "markdown": "NotRequired[str | None]",
        "address": "NotRequired[str | None]",
        "reads": "NotRequired[str | None]",
        "flags": "NotRequired[list[ReadingFlag] | None]",
    },
)


class DocumentWordingAvailability(TypedDict):
    held: bool
    format: NotRequired[str | None]
    units: NotRequired[int | None]
    pages: NotRequired[int | None]
    page: NotRequired[str | None]
    api: NotRequired[str | None]
    flags: NotRequired[list[ContextFlag] | None]
    reads: NotRequired[str | None]
    availability: NotRequired[ContextDocumentAvailability | None]


class EditionAvailability(TypedDict):
    language: ReadingLabel
    status: str
    reads: str
    source_material_retrieved: bool


EescFileLinkEnd = TypedDict(
    "EescFileLinkEnd",
    {
        "is": "str",
        "title": "NotRequired[str | None]",
        "eesc_file": "str",
    },
)


class EnclosingWordingUnit(TypedDict):
    address: str
    name: str
    number_stated: str | None
    heading: str | None


class EnglishAvailability(TypedDict):
    status: str
    reads: str
    source_material_retrieved: bool


EnglishEdition = TypedDict(
    "EnglishEdition",
    {
        "english": "bool | None",
        "class": "str",
        "reads": "NotRequired[str | None]",
    },
)

EntryIntoForce = TypedDict(
    "EntryIntoForce",
    {
        "date": "str | None",
        "type": "str | None",
        "flags": "list[ReadingFlag]",
        "class": "str",
    },
)

EventActivityTypeLinkEnd = TypedDict(
    "EventActivityTypeLinkEnd",
    {
        "is": "str",
        "title": "NotRequired[str | None]",
        "link": "str",
    },
)


class ExplainedDocumentLink(TypedDict):
    transcript_page: NotRequired[str | None]
    document: str
    link: str | None
    reads: str


class FeedbackHelp(TypedDict):
    page: str
    api: str
    tool: str


class FeedbackReceipt(TypedDict):
    receipt: str
    received: bool
    duplicate: bool
    reads: str


FeedbackResponseLinkEnd = TypedDict(
    "FeedbackResponseLinkEnd",
    {
        "is": "str",
        "title": "NotRequired[str | None]",
        "feedback_response": "str",
        "page": "str",
        "api": "str",
    },
)


class FeedbackSubmission(TypedDict):
    kind: Literal["bug", "document", "feature", "general"]
    message: str
    reference: NotRequired[str | None]
    reply_email: NotRequired[str | None]


class FreshnessGap(TypedDict):
    days: list[str]
    reads: str


class HowKnown(TypedDict):
    how: Literal["stated", "our reading", "unavailable"]
    reason: str | None
    stated_by: str
    method: NotRequired[str | None]
    error_rate: NotRequired[str | None]


class HowReadingsAreAskedFor(TypedDict):
    api: str
    tool: SuggestedTool


class HowTraceFromAmendmentIsAsked(TypedDict):
    api: str
    tool: SuggestedTool


IdentifiedMember = TypedDict(
    "IdentifiedMember",
    {
        "is": "str",
        "title": "NotRequired[str | None]",
        "api": "str",
        "person": "str",
        "page": "str",
        "link": "str",
        "name": "str | None",
        "named_by": "str | None",
        "procedures_api": "str",
        "relations_api": "str",
        "procedures": "NotRequired[MemberProceduresPage | None]",
        "memberships": "NotRequired[MemberMemberships | None]",
    },
)


class InboundDocumentLinks(TypedDict):
    by_link: NotRequired[dict[str, DocumentLinkGroup] | None]
    completeness: LinkCoverage


InitiativeLinkEnd = TypedDict(
    "InitiativeLinkEnd",
    {
        "is": "str",
        "title": "NotRequired[str | None]",
        "initiative": "str",
        "page": "str",
        "api": "str",
        "tool": "SuggestedTool",
    },
)

InitiativeRecordLinkEnd = TypedDict(
    "InitiativeRecordLinkEnd",
    {
        "is": "str",
        "title": "NotRequired[str | None]",
        "initiative_record": "str",
        "link": "str",
    },
)

JsonValue: TypeAlias = "Any"


class LanguageFormats(TypedDict):
    language: str
    formats: list[str]


class LanguagesAndFormats(TypedDict):
    reads: str
    listed: NotRequired[list[ListedFile] | None]


class LaterApplication(TypedDict):
    act: str
    applies_from: str
    regions: int
    reads: str


class LegalBasisProvision(TypedDict):
    code: str
    address: NotRequired[str | None]
    label: NotRequired[str | None]
    reads: NotRequired[str | None]
    address_note: NotRequired[str | None]
    article: NotRequired[str | None]
    provision: NotRequired[str | None]
    stated_article: NotRequired[str | None]
    readings: NotRequired[list[str] | None]


class LegalBasisReading(TypedDict):
    celex: NotRequired[str | None]
    treaty: NotRequired[str | None]
    version: NotRequired[str | None]
    protocol: NotRequired[int | None]


LinkCoverage = TypedDict(
    "LinkCoverage",
    {
        "class": "str",
        "stated": "NotRequired[int | None]",
        "fetched": "NotRequired[int | None]",
        "not_fetched": "NotRequired[int | None]",
        "complete": "NotRequired[bool | None]",
        "as_of": "NotRequired[str | None]",
        "listed_in_part": "NotRequired[list[str] | None]",
        "flags": "NotRequired[list[ReadingFlag] | None]",
        "reads": "NotRequired[str | None]",
    },
)


class LinkEvidence(TypedDict):
    stated_value: str | None
    record: str
    link: str
    read_on: str | None


LinkKindCount = TypedDict(
    "LinkKindCount",
    {
        "kind": "str",
        "means": "str",
        "category": 'Literal["amendments", "trace", "case_law", "citations", "votes_people", "consultations", "other"]',
        "out": "int",
        "in": "int",
    },
)


class LinkOfKind(TypedDict):
    direction: Literal["out", "in"]
    kind: str
    category: Literal[
        "amendments", "trace", "case_law", "citations", "votes_people", "consultations", "other"
    ]
    other: (
        PlaceInActLinkEnd
        | DocumentByCelexLinkEnd
        | ProcedureLinkEnd
        | ParliamentPersonLinkEnd
        | InitiativeLinkEnd
        | PublicationLinkEnd
        | CommissionDocumentLinkEnd
        | AdvisoryCommitteeDocumentLinkEnd
        | ParliamentPeNumberLinkEnd
        | InitiativeRecordLinkEnd
        | CouncilDocumentLinkEnd
        | UnitedNationsDocumentLinkEnd
        | CommissionExpertGroupLinkEnd
        | CommissionMeetingLinkEnd
        | CommissionOfficialAppearanceLinkEnd
        | CommissionMeetingListLinkEnd
        | FeedbackResponseLinkEnd
        | RegisterOrganisationLinkEnd
        | ProcedureRecordLinkEnd
        | ProcedureStepLinkEnd
        | WorkAddressLinkEnd
        | ProcedureReferenceLinkEnd
        | EventActivityTypeLinkEnd
        | ParliamentDocumentLinkEnd
        | VoteItemLinkEnd
        | VoteLinkEnd
        | SittingEventLinkEnd
        | VotingListNumberLinkEnd
        | AmendmentRangeLinkEnd
        | AmendmentInListLinkEnd
        | PrintedAnnexNumberLinkEnd
        | ResultsOfVotesPlaceLinkEnd
        | CourtCaseLinkEnd
        | PlenarySessionLinkEnd
        | EescFileLinkEnd
        | CommissionInternalProcedureLinkEnd
        | None
    )
    at: NotRequired[PlaceInActLinkEnd | None]
    provision_at_place: NotRequired[ProvisionAtPlace | None]
    statements: list[LinkStatement | ReadingOfRegelex]


class LinkStatement(TypedDict):
    how: Literal["stated", "unavailable"]
    reason: str | None
    stated_by: str
    respondent: NotRequired[str | None]
    evidence: NotRequired[LinkEvidence | None]
    qualifiers: NotRequired[list[DocumentLinkQualifiers] | None]
    change: NotRequired[ChangeStated | None]


class LinkedConsultation(TypedDict):
    consultation: str
    how: list[str]
    held: bool


class LinkedNationalAct(TypedDict):
    jurisdiction: str
    act_key: str
    title: str
    official_url: str
    regelex_api_url: str
    how: Literal["stated", "our reading"]
    method: NotRequired[str | None]


class LinkedProcedure(TypedDict):
    procedure: str
    how: list[str]


class ListOfAmendmentsSummarised(TypedDict):
    list: ParliamentDocumentLinkEnd
    amendments: int | None
    numbers: list[int | None] | None
    reads: str | None


class ListPage(TypedDict):
    total: int
    offset: int
    limit: int | None
    next_offset: int | None


class ListedCourtCase(TypedDict):
    number: str
    page: str | None
    api: str
    name: str | None
    court: str
    state: Literal["pending", "closed"] | None
    state_label: str
    lodged: str | None
    closed: str | None
    source: str
    relation_to_act: str | None


class ListedFile(TypedDict):
    languages: list[ReadingLabel]
    format: ReadingLabel
    link: str | None
    held: bool
    served: bool
    reads: str


class ListsOfAmendmentsStep(TypedDict):
    how: Literal["stated", "unavailable"]
    reason: NotRequired[str | None]
    statement: str
    statements: NotRequired[list[TraceStatement]]
    step: Literal["lists of amendments"]
    reached: NotRequired[ParliamentDocumentLinkEnd | None]
    lists: list[ListOfAmendmentsSummarised]
    lists_page: ListPage


class MatchedTitle(TypedDict):
    title_in: str
    title: str


class MeetingMinutes(TypedDict):
    available: bool
    url: str | None
    language: str | None
    wording: DocumentWording | None


class MeetingOfficial(TypedDict):
    official_appearance: str
    name: str
    role: str | None
    page: str


class MeetingOrganisation(TypedDict):
    name: str | None
    register_number: str | None
    page: str | None


class MeetingsPage(TypedDict):
    offset: int
    limit: int
    total: int
    next_offset: int | None


class MemberAffiliations(TypedDict):
    political_groups: list[str]
    reads: NotRequired[str | None]


class MemberCountry(TypedDict):
    code: str
    label: str


class MemberCurrentAffiliations(TypedDict):
    countries: list[MemberCountry]
    political_groups: list[MemberOrganisationSummary]
    national_parties: list[MemberOrganisationSummary]
    terms: list[int]


class MemberDatedAffiliation(TypedDict):
    id: str | None
    code: str | None
    name: str | None
    start: str
    end: str | None


class MemberGroupAlignment(TypedDict):
    how: HowKnown
    compared_votes: int
    aligned_votes: int
    different_votes: int
    aligned_percent: float | None
    different_percent: float | None
    groups_observed: list[str]
    non_attached_votes: int
    group_tie_votes: int
    without_annex_votes: int
    largest_breaks: list[MemberGroupBreak]


class MemberGroupBreak(TypedDict):
    vote: str
    date: str | None
    title: str | None
    outcome: str | None
    outcome_label: str | None
    procedures: list[str]
    member_position: str
    member_position_label: str
    member_group: str
    group_majority_position: str
    group_majority_position_label: str
    group_majority_count: int
    group_voting_total: int
    group_majority_percent: float


class MemberIntendedPosition(TypedDict):
    position: str
    position_label: str


class MemberMandate(TypedDict):
    term: int | None
    organisation: str | None
    start: str
    end: str | None
    countries: list[MemberCountry]


class MemberMemberships(TypedDict):
    held: bool
    stated_by: str
    read_on: str | None
    is_active_member: bool
    current: MemberCurrentAffiliations
    mandates: list[MemberMandate]
    political_groups: list[MemberDatedAffiliation]
    national_parties: list[MemberDatedAffiliation]
    reads: str


class MemberObservatoryOccurrence(TypedDict):
    name: NotRequired[str | None]
    role: NotRequired[str | None]
    group: NotRequired[str | None]
    person: NotRequired[str | None]
    api: NotRequired[str | None]
    heading: str | None
    committee: NotRequired[str | None]
    institution: str
    committee_name: NotRequired[str | None]
    committee_notes: NotRequired[list[str] | None]
    link: str | None
    stated: NotRequired[str | None]
    statement: NotRequired[str | None]
    date: NotRequired[str | None]
    dg: NotRequired[str | None]
    configuration: NotRequired[str | None]
    meeting: NotRequired[str | None]
    source_statement: LinkStatement


class MemberObservatoryRole(TypedDict):
    name: NotRequired[str | None]
    role: NotRequired[str | None]
    group: NotRequired[str | None]
    person: NotRequired[str | None]
    api: NotRequired[str | None]
    heading: str | None
    committee: NotRequired[str | None]
    institution: str
    committee_name: NotRequired[str | None]
    committee_notes: NotRequired[list[str] | None]
    link: str | None
    stated: NotRequired[str | None]
    statement: NotRequired[str | None]
    date: NotRequired[str | None]
    dg: NotRequired[str | None]
    configuration: NotRequired[str | None]
    meeting: NotRequired[str | None]
    procedure: str
    title: str | None
    titles_in_other_languages: NotRequired[list[TranslatedTitle] | None]


class MemberOrganisationSummary(TypedDict):
    id: str | None
    code: str | None
    name: str | None


class MemberParliamentOccurrence(TypedDict):
    role: str | None
    committee: str | None
    group: str | None
    term: int | None
    stage: str | None
    date: str | None
    role_label: str | None
    stage_label: str | None
    source_statement: LinkStatement


class MemberProcedureRole(TypedDict):
    role: str | None
    committee: str | None
    group: str | None
    term: int | None
    stage: str | None
    date: str | None
    role_label: str | None
    stage_label: str | None
    procedure: str
    title: str | None
    titles_in_other_languages: NotRequired[list[TranslatedTitle] | None]


class MemberProceduresPage(TypedDict):
    person: str
    items: list[ProcedureNamingMember]
    next: str | None


class MemberStateTransposition(TypedDict):
    country_code: str
    country_code_iso3: str
    country_name: str
    how: Literal["stated", "unavailable"]
    measure_count: int
    measures: list[TranspositionMeasure]
    unavailable_reason: NotRequired[str | None]


class MemberVotingSummary(TypedDict):
    person: str
    window_days: int
    window_start: str | None
    window_end: str | None
    latest_sitting_held: str | None
    votes_cast: int
    favor: int
    against: int
    abstention: int
    sittings_voted: int
    corrections_noted: int
    stated_by: str
    group_alignment: MemberGroupAlignment
    caveat: str


class MembershipCount(TypedDict):
    code: str | None
    label: str | None
    counts: dict[str, int]


class MembershipCounts(TypedDict):
    political_groups: list[MembershipCount]


class MembershipOrganisation(TypedDict):
    id: str
    label: str
    name: str | None
    source: NotRequired[MembershipSource | None]


class MembershipSource(TypedDict):
    url: str
    read_on: str | None
    verified_on: str | None


class MembershipSources(TypedDict):
    members: dict[str, MembershipSource]


class NamedCommissioner(TypedDict):
    name: str | None
    procedures: list[CommissionerProcedureRole]
    named_by: str


class NamedMember(TypedDict):
    api: str
    person: str
    name: str | None
    named_by: str
    parliament: list[MemberProcedureRole]
    observatory: list[MemberObservatoryRole]


class NamedOrganisationResponse(TypedDict):
    consultation_reads: NotRequired[str | None]
    consultation: str | None
    publication: str
    date: str | None
    stated: str
    url: str | None


class NamedRespondentOrganisation(TypedDict):
    organisation: str
    spellings: list[OrganisationNameSpelling]
    kind: str | None
    kind_label: str | None
    register_numbers: list[str]
    responses_held: int
    consultations_held: int
    responses: list[NamedOrganisationResponse]
    named_by: str


class NationalActTextResponse(TypedDict):
    jurisdiction: str
    country_name: str
    act_key: str
    eli: NotRequired[str | None]
    title: NotRequired[str | None]
    short_title: NotRequired[str | None]
    abbreviation: NotRequired[str | None]
    act_type: NotRequired[str | None]
    language_code: NotRequired[str | None]
    date_document: NotRequired[str | None]
    date_entry_into_force: NotRequired[str | None]
    consolidation_date: NotRequired[str | None]
    in_force_stated: NotRequired[bool | None]
    official_url: NotRequired[str | None]
    publisher: NotRequired[str | None]
    licence: NotRequired[str | None]
    unit_filter: NotRequired[str | None]
    unit_count: int
    truncated: bool
    contents: list[NationalActTocEntry]
    units: list[NationalActUnit]
    related_eu_acts: NotRequired[list[RelatedEuropeanUnionAct]]
    how: Literal["stated", "unavailable"]
    unavailable_reason: NotRequired[str | None]


class NationalActTocEntry(TypedDict):
    unit_address: str
    unit_order: int
    unit_type: str
    number_stated: NotRequired[str | None]
    heading: NotRequired[str | None]


class NationalActUnit(TypedDict):
    unit_address: str
    unit_order: int
    parent_address: NotRequired[str | None]
    unit_type: str
    number_stated: NotRequired[str | None]
    heading: NotRequired[str | None]
    body_text: str


class NationalCoverageResponse(TypedDict):
    jurisdictions_with_acts: int
    jurisdictions_total: int
    total_acts: int
    total_units: int
    total_nims: int
    qualification: str
    jurisdictions: list[NationalJurisdictionCoverage]


class NationalExportItem(TypedDict):
    jurisdiction: str
    act_key: str
    eli: NotRequired[str | None]
    title: NotRequired[str | None]
    short_title: NotRequired[str | None]
    abbreviation: NotRequired[str | None]
    act_type: NotRequired[str | None]
    language_code: NotRequired[str | None]
    date_document: NotRequired[str | None]
    date_entry_into_force: NotRequired[str | None]
    consolidation_date: NotRequired[str | None]
    in_force_stated: NotRequired[bool | None]
    official_url: NotRequired[str | None]
    publisher: NotRequired[str | None]
    licence: NotRequired[str | None]
    regelex_url: str


class NationalJurisdictionCoverage(TypedDict):
    country_code: str
    country_code_iso3: str
    country_name: str
    language_code: str
    act_count: int
    unit_count: int
    nim_count: int
    publishers: list[str]
    licences: list[str]
    latest_consolidation_date: NotRequired[str | None]
    how: Literal["stated", "unavailable"]
    unavailable_reason: NotRequired[str | None]


class NationalMatchingUnitSnippet(TypedDict):
    unit_address: str
    unit_type: str
    number_stated: NotRequired[str | None]
    heading: NotRequired[str | None]
    snippet: str


class NationalSearchResponse(TypedDict):
    query: str
    country_filter: NotRequired[str | None]
    limit: int
    total_matches: int
    how: Literal["stated", "unavailable"]
    unavailable_reason: NotRequired[str | None]
    qualification: str
    results: list[NationalSearchResult]


class NationalSearchResult(TypedDict):
    jurisdiction: str
    country_name: str
    act_key: str
    eli: NotRequired[str | None]
    title: str
    short_title: NotRequired[str | None]
    abbreviation: NotRequired[str | None]
    act_type: NotRequired[str | None]
    language_code: str
    date_document: NotRequired[str | None]
    consolidation_date: NotRequired[str | None]
    official_url: str
    publisher: str
    licence: str
    how: Literal["stated"]
    matching_units: list[NationalMatchingUnitSnippet]


class NegotiationStep(TypedDict):
    date: str | None
    stated_by: str
    id: NotRequired[str | None]
    record: NotRequired[str | None]
    code: NotRequired[str | None]
    code_label: NotRequired[str | None]
    status: NotRequired[str | None]
    status_label: NotRequired[str | None]
    references: NotRequired[list[ProcedureDocumentReference] | None]
    contains: NotRequired[list[ContainedDocument] | None]
    mandate_of: NotRequired[str | None]
    stated: NotRequired[str | None]
    reference: NotRequired[str | None]
    documents: NotRequired[list[str] | None]
    document_links: NotRequired[list[ExplainedDocumentLink] | None]
    projected: NotRequired[str | None]


class ObservatoryDocumentCell(TypedDict):
    label: str
    text: str
    links: list[ObservatorySourceLink]


class ObservatoryEvent(TypedDict):
    date: str | None
    label: str | None
    ordinal: int
    reference: str | None
    reads: NotRequired[str | None]


class ObservatoryInformationField(TypedDict):
    label: str
    values: list[ObservatoryInformationValue]


class ObservatoryInformationValue(TypedDict):
    text: str
    links: list[ObservatorySourceLink]


class ObservatoryListedDocument(TypedDict):
    institution: str | None
    label: str | None
    date: str | None
    reference: str | None
    cells: list[ObservatoryDocumentCell]


class ObservatoryParticipant(TypedDict):
    name: NotRequired[str | None]
    role: NotRequired[str | None]
    group: NotRequired[str | None]
    person: NotRequired[str | None]
    api: NotRequired[str | None]
    heading: str | None
    committee: NotRequired[str | None]
    institution: str
    committee_name: NotRequired[str | None]
    committee_notes: NotRequired[list[str] | None]
    link: str | None
    stated: NotRequired[str | None]
    statement: NotRequired[str | None]
    date: NotRequired[str | None]
    dg: NotRequired[str | None]
    configuration: NotRequired[str | None]
    meeting: NotRequired[str | None]


class ObservatoryProcedureSource(TypedDict):
    basic_information: NotRequired[list[ObservatoryInformationField] | None]
    basic_information_reads: NotRequired[str | None]
    technical_information: NotRequired[list[ObservatoryInformationField] | None]
    technical_information_reads: NotRequired[str | None]
    documentation_gateway: NotRequired[list[ObservatoryListedDocument] | None]
    documentation_gateway_reads: NotRequired[str | None]
    additional_information: NotRequired[list[ObservatoryListedDocument] | None]
    additional_information_reads: NotRequired[str | None]
    record: NotRequired[str | None]
    stated_by: NotRequired[str | None]
    title: NotRequired[str | None]
    reference: NotRequired[str | None]
    type: NotRequired[str | None]
    stage: NotRequired[ProcedureStage | None]
    summaries: NotRequired[list[OfficialSummary] | None]
    key_events: NotRequired[list[ObservatoryEvent] | str | None]
    forecasts: NotRequired[list[ProcedureForecast] | None]
    forecasts_stated: NotRequired[str | None]
    acts: NotRequired[list[ResultingAct] | None]
    final_act: NotRequired[str | None]
    key_players: NotRequired[list[ObservatoryParticipant] | None]
    rapporteurs: NotRequired[list[ObservatoryParticipant] | None]
    key_players_reads: NotRequired[str | None]
    read_on: NotRequired[str | None]
    reads: NotRequired[str | None]
    read: NotRequired[bool | None]
    page: NotRequired[str | None]
    title_reads: NotRequired[str | None]


class ObservatorySourceLink(TypedDict):
    text: str
    link: str


class OfficialSummary(TypedDict):
    title: NotRequired[str | None]
    url: NotRequired[str | None]
    date: NotRequired[str | None]
    text: NotRequired[str | None]
    read_on: NotRequired[str | None]
    reads: NotRequired[str | None]
    stated_by: NotRequired[str | None]
    kind: NotRequired[str | None]
    html: NotRequired[str | None]
    reference: NotRequired[str | None]
    references: NotRequired[list[str] | None]
    links: NotRequired[list[SummaryLink] | None]
    documents: NotRequired[list[str] | None]


class OfficialVoteContext(TypedDict):
    title: str
    date: str | None
    url: str
    text: str
    html: str
    stated_by: str
    kind: str
    read_on: str | None
    reference: NotRequired[str | None]
    references: NotRequired[list[str] | None]
    links: NotRequired[list[ContextLink] | None]
    documents: NotRequired[list[str] | None]
    link_how: NotRequired[HowKnown | None]


class OrganisationConsultationResponse(TypedDict):
    consultation_reads: NotRequired[str | None]
    consultation: str | None
    publication: str
    date: str | None
    organisation: str | None
    kind: str | None
    kind_label: str | None
    url: str | None


class OrganisationMeeting(TypedDict):
    date: str | None
    cabinet: str | None
    directorate_general: str | None
    directorate_general_code: str | None
    met: list[ContextMeetingOfficial]
    location: str | None
    subject: str | None
    organisations: list[ContextMeetingOrganisation]
    listed_in: str


class OrganisationNameSpelling(TypedDict):
    stated: str
    responses: int


class OrganisationRegister(TypedDict):
    held: bool
    name: str | None
    name_in_latin_alphabet: str | None
    acronym: str | None
    category: str | None
    entity_form: str | None
    website: str | None
    head_office_country: str | None
    eu_office_country: str | None
    represents: str | None
    fields_of_interest: list[str | None]
    levels_of_interest: list[str | None]
    goals: str | None
    proposals_and_policies_targeted: str | None
    communication_activities: NotRequired[str | None]
    parliament_groupings: NotRequired[str | None]
    forums_and_platforms: NotRequired[str | None]
    memberships: NotRequired[str | None]
    members_and_partners: NotRequired[str | None]
    persons_involved: str | None
    full_time_equivalent: str | None
    persons_accredited_to_parliament: str | None
    people_reads: str
    registered_on: str | None
    last_updated_on: str | None
    list_exported_on: str | None
    read_on: str | None
    stated_by: str
    url: str


class OrganisationRegisterPage(TypedDict):
    read: bool
    status: str | None
    public_consultations: NotRequired[list[RegisterConsultation] | None]
    roadmaps: NotRequired[list[RegisterConsultation] | None]
    expert_groups: NotRequired[list[RegisterExpertGroup] | None]
    lists_read: str
    read_on: str | None
    stated_by: str
    url: str


class OrganisationResponse(TypedDict):
    register_number: str
    register: OrganisationRegister | UnavailableRegister
    register_page: NotRequired[OrganisationRegisterPage | SourceUnavailable | None]
    meetings_held: int
    meetings_reads: str
    meetings_lists_read_on: dict[str, str | None]
    meetings: NotRequired[list[OrganisationMeeting] | None]
    consultation_responses_held: int
    consultation_responses_reads: str
    consultation_responses: NotRequired[list[OrganisationConsultationResponse] | None]
    meetings_page: NotRequired[ListPage | None]
    consultation_responses_page: NotRequired[ListPage | None]
    sections: NotRequired[ContextSections | None]


class OrganisationSubmission(TypedDict):
    feedback_response: str
    page: str
    organisation: str | None
    kind: str | None
    kind_label: str | None
    country: str | None
    register_number: str | None
    register_page: NotRequired[str | None]
    date: str | None
    language: str | None
    said: str | None
    said_in_english: str | None
    attachments: list[ResponseAttachment]
    url: str | None


class ParliamentDebateResponse(TypedDict):
    identifier: str
    page: str
    date: str
    title: str
    source_url: str
    procedures: list[str]
    recording: DebateRecording | None
    speeches: list[DebateSpeech]
    transcript_language: DebateTranscriptLanguage


class ParliamentDocument(TypedDict):
    document: str
    link: str
    stated_by: str
    read: bool
    read_on: NotRequired[str | None]
    type: NotRequired[str | None]
    type_label: NotRequired[str | None]
    label: NotRequired[str | None]
    title: NotRequired[str | None]
    date: NotRequired[str | None]
    committees: NotRequired[list[str] | None]
    authors: NotRequired[list[DocumentAuthor] | None]
    procedures_stated: NotRequired[list[str] | None]
    amends: NotRequired[str | None]
    files: NotRequired[list[PublishedDocumentFile] | None]
    wording: NotRequired[DocumentWordingAvailability | None]
    reads: NotRequired[str | None]


ParliamentDocumentLinkEnd = TypedDict(
    "ParliamentDocumentLinkEnd",
    {
        "is": "str",
        "title": "NotRequired[str | None]",
        "document": "str",
        "link": "str | None",
        "page": "str | None",
        "api": "str | None",
    },
)


class ParliamentDocumentResponse(TypedDict):
    document: ParliamentDocument
    committee_votes: NotRequired[list[CommitteeFinalVote] | None]
    wording: NotRequired[DocumentWording | None]
    flags: NotRequired[list[ContextFlag] | None]


class ParliamentEvent(TypedDict):
    date: str | None
    id: str | None
    kind: str | None
    types: list[str | None]
    stated_types: str | list[str] | dict[str, str] | None
    readings: list[str | None]
    documents: list[str]
    document_links: list[ExplainedDocumentLink]
    carried_out: list[str]
    type_labels: list[str | None]


ParliamentPeNumberLinkEnd = TypedDict(
    "ParliamentPeNumberLinkEnd",
    {
        "is": "str",
        "title": "NotRequired[str | None]",
        "pe_number": "str",
    },
)

ParliamentPersonLinkEnd = TypedDict(
    "ParliamentPersonLinkEnd",
    {
        "is": "str",
        "title": "NotRequired[str | None]",
        "api": "str",
        "person": "str",
        "page": "str",
        "link": "str",
    },
)


class ParliamentProcedureSource(TypedDict):
    record: str
    stated_by: str
    reference: str | None
    type: str | None
    title: str | None
    stage: ProcedureStage | None
    texts_adopted: list[str]
    committees: list[ProcedureCommittee]
    people: NotRequired[list[ProcedureMember] | None]
    people_reads: NotRequired[str | None]
    rapporteurs: list[ProcedureMember]
    names_read_on: str | None
    amendment_documents: list[AmendmentDocument]
    amendments: NotRequired[dict[str, list[TabledAmendment]] | None]
    vote_items: list[ProcedureVoteItem]
    votes_reads: str
    votes: NotRequired[list[VoteSummary] | None]
    votes_by_member: NotRequired[dict[str, RollCall] | None]
    committee_votes: NotRequired[list[CommitteeFinalVote] | None]
    events: NotRequired[list[ParliamentEvent] | None]
    forecasts: NotRequired[list[ProcedureForecast] | None]
    read_on: str | None
    documents: NotRequired[list[ParliamentDocument] | None]
    documents_of_other_procedures: list[str]
    documents_reads: NotRequired[str | None]
    titles_in_other_languages: NotRequired[list[TranslatedTitle] | None]
    amendments_page: NotRequired[AmendmentsPage | None]
    votes_page: NotRequired[VotesPage | None]


class PassageDocument(TypedDict):
    title: str | None
    kind: str
    url: str
    source_url: str
    source: Literal["eu-publications", "council", "parliament", "commission", "national"]
    jurisdiction: str | None


class PassageLocation(TypedDict):
    address: str | None
    name: str


class PendingProcedureVoteContext(TypedDict):
    procedure: str
    reads: str
    link_how: NotRequired[HowKnown | None]


class PeopleResponse(TypedDict):
    q: str
    members: list[NamedMember]
    commissioners: list[NamedCommissioner]
    organisations: list[NamedRespondentOrganisation]
    organisations_grouped: str
    registered_organisations: list[RegisteredOrganisation]


PlaceInActLinkEnd = TypedDict(
    "PlaceInActLinkEnd",
    {
        "is": "str",
        "title": "NotRequired[str | None]",
        "celex": "str",
        "page": "str | None",
        "api": "str | None",
        "tool": "SuggestedTool | None",
        "work_address": "str | None",
        "place": "str",
    },
)

PlenarySessionLinkEnd = TypedDict(
    "PlenarySessionLinkEnd",
    {
        "is": "str",
        "title": "NotRequired[str | None]",
        "plenary_session": "str",
    },
)


class PolicyFileCommittee(TypedDict):
    name: str
    role: str | None
    reads: str | None


class PolicyFileEvent(TypedDict):
    day: str
    kind: str
    title: str | None
    stated_by: str
    page: str | None
    official_url: str | None
    official_site: str | None
    note: str | None
    in_kinds: list[str]
    vote: PolicyFileVote | None


class PolicyFileInSameArea(TypedDict):
    file: str
    name: str
    page: str


class PolicyFileKeyProvision(TypedDict):
    celex: str
    address: str
    name: str
    page: str


class PolicyFileKind(TypedDict):
    kind: str | None
    name: str
    count: int
    page: str


class PolicyFileLinkCount(TypedDict):
    kind: str
    count: int
    page: str


class PolicyFileListed(TypedDict):
    file: str
    name: str
    area: str
    page: str
    description: str
    latest: PolicyFileEvent | None
    records: list[PolicyFileRecord]


class PolicyFileMember(TypedDict):
    name: str | None
    group: str | None
    group_name: str | None
    role: str | None
    date: str | None
    date_reads: str | None
    link: str | None


class PolicyFileNotListed(TypedDict):
    kind: str
    count: int
    reads: str
    list: str
    in_kinds: list[str]


class PolicyFilePlannedStep(TypedDict):
    planned_from: str | None
    planned_until: str | None
    kind: str
    title: str | None
    stated_by: str
    page: str | None


class PolicyFileReading(TypedDict):
    what: str
    gives: str | None
    stated_by: str
    method: str
    error_rate: str


PolicyFileRecord = TypedDict(
    "PolicyFileRecord",
    {
        "is": "str",
        "record": "str",
        "name": "str",
        "title": "str | None",
        "page": "str",
        "held": "bool",
        "sources": "list[PolicyFileRecordSource]",
    },
)


class PolicyFileRecordSource(TypedDict):
    stated_by: str
    read_on: NotRequired[str | None]
    read_up_to: NotRequired[str | None]


class PolicyFileResponse(TypedDict):
    file: str
    name: str
    area: str
    page: str
    title: str
    description: str
    on: str
    latest: PolicyFileEvent | None
    planned: list[PolicyFilePlannedStep]
    links_to_acts: list[PolicyFileLinkCount]
    key_provisions: list[PolicyFileKeyProvision]
    kind: str | None
    kinds: list[PolicyFileKind]
    events_heading: str
    events: list[PolicyFileEvent]
    events_reads: str | None
    not_listed: list[PolicyFileNotListed]
    who: list[PolicyFileWho]
    readings: list[PolicyFileReading]
    records: list[PolicyFileRecord]
    files_in_same_area: list[PolicyFileInSameArea]
    wp29: WP29Register | None


class PolicyFileVote(TypedDict):
    outcome: str | None
    method: str | None
    counts: list[PolicyFileVoteCount]
    listed_by: str | None


class PolicyFileVoteCount(TypedDict):
    position: str
    count: int


class PolicyFileWho(TypedDict):
    procedure: str
    reference: str
    title: str | None
    page: str
    stated_by: str
    committees: list[PolicyFileCommittee]
    members: list[PolicyFileMember]
    reads: list[str]


class PolicyFilesResponse(TypedDict):
    files: list[PolicyFileListed]


class PolicyRecordLink(TypedDict):
    record: (
        PlaceInActLinkEnd
        | DocumentByCelexLinkEnd
        | ProcedureLinkEnd
        | ParliamentPersonLinkEnd
        | InitiativeLinkEnd
        | PublicationLinkEnd
        | CommissionDocumentLinkEnd
        | AdvisoryCommitteeDocumentLinkEnd
        | ParliamentPeNumberLinkEnd
        | InitiativeRecordLinkEnd
        | CouncilDocumentLinkEnd
        | UnitedNationsDocumentLinkEnd
        | CommissionExpertGroupLinkEnd
        | CommissionMeetingLinkEnd
        | CommissionOfficialAppearanceLinkEnd
        | CommissionMeetingListLinkEnd
        | FeedbackResponseLinkEnd
        | RegisterOrganisationLinkEnd
        | ProcedureRecordLinkEnd
        | ProcedureStepLinkEnd
        | WorkAddressLinkEnd
        | ProcedureReferenceLinkEnd
        | EventActivityTypeLinkEnd
        | ParliamentDocumentLinkEnd
        | VoteItemLinkEnd
        | VoteLinkEnd
        | SittingEventLinkEnd
        | VotingListNumberLinkEnd
        | AmendmentRangeLinkEnd
        | AmendmentInListLinkEnd
        | PrintedAnnexNumberLinkEnd
        | ResultsOfVotesPlaceLinkEnd
        | CourtCaseLinkEnd
        | PlenarySessionLinkEnd
        | EescFileLinkEnd
        | CommissionInternalProcedureLinkEnd
    )
    link: LinkOfKind
    publication: NotRequired[PublicationLinkEnd | None]


PrintedAnnexNumberLinkEnd = TypedDict(
    "PrintedAnnexNumberLinkEnd",
    {
        "is": "str",
        "title": "NotRequired[str | None]",
        "results_of_votes_file": "str",
        "printed_number": "str",
    },
)

PriorWording = TypedDict(
    "PriorWording",
    {
        "class": "str",
        "reads": "str",
        "version": "NotRequired[str | None]",
        "text": "NotRequired[str | None]",
        "detail": "NotRequired[str | list[ReadingFlag] | None]",
    },
)


class ProcedureCommittee(TypedDict):
    committee: str
    role: str
    role_label: str | None


class ProcedureDocumentReference(TypedDict):
    reference: str
    link: str | None
    reads: str
    contained_as: NotRequired[list[str] | None]
    council_document_sources: NotRequired[CouncilDocumentSources | None]


class ProcedureEnd(TypedDict):
    statements: list[ProcedureEndStatement]
    open: list[ProcedureEndStatement]
    flags: list[ContextFlag]
    reads: NotRequired[str | None]
    unclassified: NotRequired[list[ProcedureEndStatement] | None]


class ProcedureEndStatement(TypedDict):
    stated_by: str
    date: NotRequired[str | None]
    stated: str | list[str] | dict[str, str]
    reads: NotRequired[str | None]
    label: NotRequired[str | None]
    read_on: NotRequired[str | None]
    dates_on_the_record: NotRequired[list[str] | None]
    combined: NotRequired[bool | None]


class ProcedureForecast(TypedDict):
    date: str | None
    reads: str
    id: NotRequired[str | None]
    types: NotRequired[list[str | None]]
    agenda_point: NotRequired[str | None]
    type_labels: NotRequired[list[str | None]]
    stated_by: NotRequired[str | None]
    label: NotRequired[str | None]
    ordinal: NotRequired[int | None]
    reference: NotRequired[str | None]
    code: NotRequired[str | None]
    code_label: NotRequired[str | None]
    status: NotRequired[str | None]
    status_label: NotRequired[str | None]
    record: NotRequired[str | None]
    projected: NotRequired[str | None]
    references: NotRequired[list[ProcedureDocumentReference] | None]
    contains: NotRequired[list[ContainedDocument] | None]
    institution: NotRequired[list[str] | None]
    classes: NotRequired[list[str] | None]


ProcedureLinkEnd = TypedDict(
    "ProcedureLinkEnd",
    {
        "is": "str",
        "title": "NotRequired[str | None]",
        "procedure": "str",
        "page": "str | None",
        "api": "str | None",
        "tool": "SuggestedTool | None",
    },
)


class ProcedureListed(TypedDict):
    procedure: str
    title: str | None
    page: str
    api: str


class ProcedureMember(TypedDict):
    role: str | None
    committee: str | None
    group: str | None
    term: int | None
    stage: str | None
    date: str | None
    role_label: str | None
    stage_label: str | None
    api: str
    link: str
    person: str
    name: str | None


class ProcedureNamingMember(TypedDict):
    procedure: str
    api: str
    parliament: list[MemberParliamentOccurrence]
    observatory: list[MemberObservatoryOccurrence]


class ProcedureNegotiations(TypedDict):
    mandates: list[NegotiationStep]
    trilogues: list[NegotiationStep]
    agreement: list[NegotiationStep]
    not_stated: str
    reads: str


class ProcedureRecord(TypedDict):
    record: str
    stated_by: str
    reference: str | None
    type: str | None
    type_concept: list[str]
    title: str | None
    state: list[ProcedureStage]
    dates: ProcedureRecordDates
    read_on: str | None
    titles_in_other_languages: NotRequired[list[TranslatedTitle] | None]
    not_shown: NotRequired[str | None]
    flags: NotRequired[list[ContextFlag] | None]


class ProcedureRecordDates(TypedDict):
    adopted: list[str]
    withdrawn: list[str]


ProcedureRecordLinkEnd = TypedDict(
    "ProcedureRecordLinkEnd",
    {
        "is": "str",
        "title": "NotRequired[str | None]",
        "procedure_record": "str",
        "link": "str",
    },
)

ProcedureReferenceLinkEnd = TypedDict(
    "ProcedureReferenceLinkEnd",
    {
        "is": "str",
        "title": "NotRequired[str | None]",
        "reference": "str",
        "link": "str",
        "tool": "SuggestedTool",
    },
)

ProcedureReferenceStatement = TypedDict(
    "ProcedureReferenceStatement",
    {
        "stated": "str",
        "in": "str",
    },
)


class ProcedureResponse(TypedDict):
    procedure: str
    held: bool
    reference: str
    types: list[ProcedureType]
    title: str | None
    title_stated_by: NotRequired[str | None]
    end: ProcedureEnd
    related_by_number: list[str]
    consultations: list[LinkedConsultation]
    scheduled: list[ProcedureForecast]
    negotiations: ProcedureNegotiations
    acts: list[ResultingAct]
    acts_reads: NotRequired[str | None]
    texts_adopted: list[AdoptedText]
    documents_naming_it: list[DocumentNamingProcedure]
    sources: ProcedureSources
    flags: list[ContextFlag]
    reads: NotRequired[str | None]
    documents_naming_it_reads: NotRequired[str | None]
    titles_in_other_languages: NotRequired[list[TranslatedTitle] | None]
    title_reads: NotRequired[str | None]
    sections: NotRequired[ContextSections | None]


class ProcedureSources(TypedDict):
    parliament: ParliamentProcedureSource | SourceUnavailable
    oeil: ObservatoryProcedureSource | SourceUnavailable
    cellar: PublicationsOfficeProcedureSource | SourceUnavailable


class ProcedureStage(TypedDict):
    stated: str | None
    reads: str | None
    label: NotRequired[str | None]


ProcedureStepLinkEnd = TypedDict(
    "ProcedureStepLinkEnd",
    {
        "is": "str",
        "title": "NotRequired[str | None]",
        "procedure_step": "str",
    },
)


class ProcedureType(TypedDict):
    type: str
    stated_by: str
    label: str | None


class ProcedureVoteItem(TypedDict):
    vote_item: str
    sitting: str | None
    date: str | None
    stated_by: str
    title: NotRequired[str | None]
    label: NotRequired[str | None]
    based_on: NotRequired[list[ContextDocumentLink] | None]
    procedures_stated: NotRequired[list[str] | None]
    votes: NotRequired[int | None]
    votes_how: NotRequired[HowKnown | None]
    votes_counted: NotRequired[str | None]
    roll_calls: NotRequired[int | None]
    read: bool
    read_on: NotRequired[str | None]
    titles_in_other_languages: NotRequired[list[TranslatedTitle] | None]
    reads: NotRequired[str | None]


class ProceduresListResponse(TypedDict):
    total: int
    offset: int
    limit: int
    next_offset: int | None
    procedures: list[ProcedureListed]


class ProvisionApplicationClause(TypedDict):
    applies_from: NotRequired[str | None]
    relative_to_entry_into_force: NotRequired[str | None]
    qualified: bool
    qualification_reasons: list[str]
    evidence_unit: str
    evidence_name: str
    source_clause: str
    match_scope: Literal[
        "exact", "parent_unit", "enclosing_division", "act_default", "child_exception"
    ]
    matched_target: str


ProvisionApplicationSchedule = TypedDict(
    "ProvisionApplicationSchedule",
    {
        "class": 'Literal["derived"]',
        "how": 'Literal["our reading"]',
        "unit_address": "str",
        "status": 'Literal["dated", "qualified", "abstained", "see_application_article"]',
        "applies_from": "NotRequired[str | None]",
        "qualified": "bool",
        "qualification_note": "NotRequired[str | None]",
        "evidence_unit": "NotRequired[str | None]",
        "source_clause": "NotRequired[str | None]",
        "reads": "str",
        "abstention_reason": "NotRequired[str | None]",
        "entry_into_force": "NotRequired[str | None]",
        "matched_clauses": "NotRequired[list[ProvisionApplicationClause] | None]",
        "amended_by": "list[ApplicationAmendmentNotice]",
        "postponement_warning": "NotRequired[str | None]",
        "application_articles": "list[ApplicationArticleReference]",
    },
)


class ProvisionAtPlace(TypedDict):
    how: Literal["our reading", "unavailable"]
    reason: str | None
    stated_by: str
    method: NotRequired[str | None]
    error_rate: NotRequired[str | None]
    provision: str | None
    address_for_act_text: str | None
    version_read: str | None
    tool: SuggestedTool | None


class ProvisionChange(TypedDict):
    how: str
    by_act: str | None
    where_in_that_act: str | None
    reaches: NotRequired[str | None]


class PublicStatusResponse(TypedDict):
    status: Literal["operational", "degraded"]
    checked_at: str
    hosting: StatusHosting
    components: list[StatusComponent]
    corpus: StatusCorpus


class PublicationDocumentUnit(TypedDict):
    address: str
    name: str
    number_stated: str | None
    heading: str | None
    kind: str


PublicationLinkEnd = TypedDict(
    "PublicationLinkEnd",
    {
        "is": "str",
        "title": "NotRequired[str | None]",
        "publication": "str",
    },
)


class PublicationOccurrence(TypedDict):
    initiative: str
    publication: str | None
    title: str | None
    language: str | None
    publication_type: str | None
    publication_type_label: str | None
    reference: str | None
    published: str | None
    page: str
    source: str


class PublicationOfVoteLine(TypedDict):
    sitting_date: str | None
    results_of_votes_file: str
    agenda_item: int
    agenda_item_title: str | None
    agenda_item_label: str | None
    line: int


class PublicationsOfficeEvent(TypedDict):
    date: str | None
    id: str
    classes: list[str]
    code: str | None
    status: str | None
    reads: str
    contains: list[ContainedDocument]
    references: list[ProcedureDocumentReference]
    institution: list[str]
    record: str
    code_label: str | None
    status_label: str | None
    projected: NotRequired[str | None]


class PublicationsOfficeProcedureSource(TypedDict):
    record: NotRequired[str | None]
    stated_by: NotRequired[str | None]
    reference: NotRequired[str | None]
    type: NotRequired[str | None]
    title: NotRequired[str | None]
    read_on: NotRequired[str | None]
    records: NotRequired[list[ProcedureRecord] | None]
    events: NotRequired[list[PublicationsOfficeEvent] | None]
    acts: NotRequired[list[ContainedDocument] | None]
    forecasts: NotRequired[list[ProcedureForecast] | None]
    reads: NotRequired[str | None]
    read: NotRequired[bool | None]
    titles_in_other_languages: NotRequired[list[TranslatedTitle] | None]
    flags: NotRequired[list[ContextFlag] | None]


class PublishedDocumentFile(TypedDict):
    file: str
    format: str


class ReadingFlag(TypedDict):
    flag: str
    detail: str


ReadingFreshness = TypedDict(
    "ReadingFreshness",
    {
        "class": "str",
        "stated": "str",
        "last_checked": "NotRequired[str | None]",
        "since": "NotRequired[str | None]",
        "content_up_to": "NotRequired[str | None]",
        "feed_read_up_to": "NotRequired[str | None]",
        "feed": "NotRequired[str | None]",
        "latest": "NotRequired[SourceDeletion | None]",
        "reads": "NotRequired[str | None]",
        "feed_gaps": "NotRequired[FreshnessGap | None]",
    },
)


class ReadingLabel(TypedDict):
    code: str
    label: str | None
    tag: NotRequired[str | None]


class ReadingOfRegelex(TypedDict):
    how: Literal["our reading"]
    reason: None
    stated_by: str
    method: str
    error_rate: str
    evidence: NotRequired[LinkEvidence | None]


class ReadingSections(TypedDict):
    left_out: list[str]
    same_as: NotRequired[dict[str, str] | None]
    included: NotRequired[list[str] | None]


class ReadingStatusSummary(TypedDict):
    status_label: str | None
    status_tone: Literal["in-force", "caution", "removed", "neutral"] | None
    legal_force: NotRequired[Literal["InForce", "NotInForce", "PartiallyInForce"] | None]
    date_summary: str | None
    unconsolidated_label: str | None
    is_historical_reading_date: bool


class RegisterConsultation(TypedDict):
    consultation: str | None
    title: str | None
    url: str | None


class RegisterExpertGroup(TypedDict):
    code: str | None
    name: str | None
    membership: str | None
    interest_represented: str | None
    url: str | None


RegisterOrganisationLinkEnd = TypedDict(
    "RegisterOrganisationLinkEnd",
    {
        "is": "str",
        "title": "NotRequired[str | None]",
        "register_number": "str",
        "page": "str",
        "api": "str",
    },
)


class RegisteredOrganisation(TypedDict):
    register_number: str
    name: str | None
    acronym: str | None
    category: str | None
    head_office_country: str | None
    named_by: str


class RelatedCourtCase(TypedDict):
    number: str
    page: str | None
    api: str
    relation: Literal[
        "joined_with",
        "appealed_in",
        "appeal_from",
        "reviewed_in",
        "review_of",
        "transferred_to",
        "transferred_from",
    ]
    relation_label: str


RelatedDocument = TypedDict(
    "RelatedDocument",
    {
        "work": "NotRequired[str | None]",
        "is": "NotRequired[str | None]",
        "celex": "NotRequired[str | None]",
        "title": "NotRequired[str | None]",
        "date": "NotRequired[str | None]",
        "in_force": "NotRequired[str | None]",
        "named": "NotRequired[str | None]",
        "reads": "NotRequired[str | None]",
    },
)


class RelatedEuropeanUnionAct(TypedDict):
    celex: str
    title: NotRequired[str | None]
    relation_kind: Literal["implements", "cites"]
    regelex_url: NotRequired[str | None]
    official_url: str
    how: Literal["stated", "our reading"]
    stated_by: NotRequired[str | None]
    method: NotRequired[str | None]


class RelatedPolicyRecords(TypedDict):
    items: list[PolicyRecordLink]
    page: ListPage
    first_offset_by_kind: dict[str, int]
    reads: str


class RelationsAsked(TypedDict):
    celex: str
    api: str
    tool: SuggestedTool


class RelationsResponse(TypedDict):
    asked: (
        AskedDocumentByCelex
        | ProcedureLinkEnd
        | ParliamentDocumentLinkEnd
        | VoteLinkEnd
        | ParliamentPersonLinkEnd
        | InitiativeLinkEnd
        | PublicationLinkEnd
        | UnitedNationsDocumentLinkEnd
        | AskedCommissionDocument
        | InitiativeRecordLinkEnd
        | CouncilDocumentLinkEnd
        | CommissionMeetingLinkEnd
        | CommissionOfficialAppearanceLinkEnd
        | CommissionMeetingListLinkEnd
        | FeedbackResponseLinkEnd
        | RegisterOrganisationLinkEnd
        | ProcedureRecordLinkEnd
        | ProcedureStepLinkEnd
        | WorkAddressLinkEnd
        | CourtCaseLinkEnd
        | PlenarySessionLinkEnd
        | CommissionInternalProcedureLinkEnd
    )
    kind: str | None
    direction: Literal["out", "in"] | None
    kinds: list[LinkKindCount]
    links: list[LinkOfKind]
    links_page: ListPage
    our_readings_left_out: int
    reads: str
    sections: NotRequired[ContextSections | None]


class RenumberedUnitComparison(TypedDict):
    from_address: str
    to_address: str
    from_label: str
    to_label: str
    similarity: float
    diff: list[ComparedWordingRun]


class ResolveIdentifierResponse(TypedDict):
    asked: str
    resolved: bool
    kind: Literal["act", "court_document", "court_case", "procedure", "unresolved"]
    celex: NotRequired[str | None]
    work: NotRequired[str | None]
    procedure: NotRequired[str | None]
    case: NotRequired[str | None]
    title: NotRequired[str | None]
    unit_address: NotRequired[str | None]
    regelex_url: NotRequired[str | None]
    regelex_api: NotRequired[str | None]
    official_url: NotRequired[str | None]
    matched_by: str
    candidates: NotRequired[list[ResolvedCandidate]]
    unavailable_reason: NotRequired[str | None]


class ResolvedCandidate(TypedDict):
    celex: str
    title: NotRequired[str | None]
    kind: str


class ResponseAttachment(TypedDict):
    url: str
    pages: int | None


class ResponsesPage(TypedDict):
    publication: str | None
    kind: str | None
    organisation: str | None
    total: int
    offset: int
    limit: int | None
    next_offset: int | None


class ResultingAct(TypedDict):
    celex: str | None
    label: NotRequired[str | None]
    link: str | None
    stated_by: NotRequired[str | None]
    work: NotRequired[str | None]
    document: NotRequired[str | None]
    opinion_document: NotRequired[str | None]
    celex_reads: NotRequired[str | None]
    commission_document: NotRequired[str | None]
    council_document: NotRequired[str | None]


ResultsOfVotesPlaceLinkEnd = TypedDict(
    "ResultsOfVotesPlaceLinkEnd",
    {
        "is": "str",
        "title": "NotRequired[str | None]",
        "results_of_votes_file": "str",
        "agenda_item": "int",
        "line": "int | None",
    },
)


class RollCall(TypedDict):
    vote: str
    positions: list[VotePosition]
    names: NotRequired[dict[str, str] | None]
    names_read_on: NotRequired[str | None]
    groups_stated_by: NotRequired[str | None]
    groups_reads: NotRequired[str | None]
    corrections_reads: NotRequired[str | None]
    member_details: NotRequired[dict[str, MemberAffiliations] | None]
    membership_how: NotRequired[HowKnown | None]
    membership_organisations: NotRequired[dict[str, MembershipOrganisation] | None]
    membership_stats: NotRequired[MembershipCounts | None]
    membership_stats_reads: NotRequired[str | None]
    membership_sources: NotRequired[MembershipSources | None]
    membership_reads: NotRequired[str | None]
    countries_and_national_parties_how: NotRequired[HowKnown | None]
    non_participation_how: NotRequired[HowKnown | None]


class SearchAttachment(TypedDict):
    address: str
    name: str
    heading: str | None


class SearchConsultation(TypedDict):
    consultation: str
    title: str | None
    status: str | None
    status_label: str | None
    feedback: str | None
    feedback_label: str | None
    found_by: list[str]
    url: str


SearchDocument = TypedDict(
    "SearchDocument",
    {
        "work": "str",
        "celex": "str | None",
        "title": "str | None",
        "in_force_stated": "list[str]",
        "is": "str",
        "status_label": "NotRequired[str | None]",
        "status_tone": 'NotRequired[Literal["in-force", "caution", "removed", "neutral"] | None]',
        "court_document_kinds": "NotRequired[list[str] | None]",
        "name": "NotRequired[str | None]",
        "short_name": "NotRequired[SearchShortName | None]",
        "matched_by": "NotRequired[str | None]",
        "title_words_matched": "NotRequired[list[str] | None]",
        "found_by": "NotRequired[MatchedTitle | None]",
    },
)


class SearchFlag(TypedDict):
    flag: str
    detail: str


class SearchPassage(TypedDict):
    language: NotRequired[str]
    act: SearchDocument
    version: str
    work: str
    address: str
    name: str
    subdivision_type: str
    number_stated: str | None
    heading: str | None
    start: int
    end: int
    rank: float
    match_basis: NotRequired[Literal["words", "meaning", "words and meaning"] | None]
    snippet: str
    source_document: NotRequired[SearchAttachment | None]
    served: NotRequired[SearchServedWording | None]


class SearchProcedure(TypedDict):
    procedure: str
    title: str
    title_stated_by: str
    url: str


class SearchResponse(TypedDict):
    q: str
    acts: list[SearchDocument]
    kinds: dict[str, int]
    wording: list[SearchPassage | DocumentSearchPassage]
    procedures: list[SearchProcedure]
    cases: NotRequired[list[CourtCaseSummary] | None]
    consultations: NotRequired[list[SearchConsultation] | None]
    reads: NotRequired[str | None]


SearchServedWording = TypedDict(
    "SearchServedWording",
    {
        "reads": "str",
        "fetched": "NotRequired[str | None]",
        "last_checked": "NotRequired[str | None]",
        "class": "str",
        "flags": "list[SearchFlag]",
        "requested_date": "NotRequired[str | None]",
    },
)


class SearchShortName(TypedDict):
    name: str
    stated_by: str
    reads: str
    source: NotRequired[str | None]
    source_says: NotRequired[str | None]


ServedVersion = TypedDict(
    "ServedVersion",
    {
        "version": "NotRequired[DocumentVersion | None]",
        "served": "NotRequired[DocumentVersion | None]",
        "served_date": "NotRequired[str | None]",
        "class": "NotRequired[str | None]",
        "reads": "NotRequired[str | None]",
        "note": "NotRequired[str | None]",
        "later_versions": "NotRequired[str | None]",
        "availability": "NotRequired[DocumentAvailability | None]",
        "adopted_wording_held": "NotRequired[bool | None]",
        "fetched": "NotRequired[str | None]",
        "last_checked": "NotRequired[str | None]",
        "latest": "NotRequired[SourceDeletion | None]",
    },
)


class SharedCitationReference(TypedDict):
    reference: str
    citations: list[Any]


class SharedCitationReferences(TypedDict):
    scope: str
    incomplete_reason: str | None
    documents: dict[str, CitationDocument] | None
    work: str
    other_work: str | None
    outcome: Literal["complete", "search_incomplete"]
    items: list[WorkWithSharedCitationReferences] | None


SittingEventLinkEnd = TypedDict(
    "SittingEventLinkEnd",
    {
        "is": "str",
        "title": "NotRequired[str | None]",
        "event": "str",
    },
)


class SourceAnnotation(TypedDict):
    target: str


class SourceDeletion(TypedDict):
    reads: str


class SourceMarkedChange(TypedDict):
    category: Literal["amendment", "corrigendum"]
    action: str
    by: str | None
    label: str
    link: NotRequired[str | None]
    addresses: list[str]
    whole: list[str]
    own_words: NotRequired[list[str] | None]
    passage_reads: NotRequired[str | None]


SourceQualityIssue = TypedDict(
    "SourceQualityIssue",
    {
        "statement": "str",
        "value": "str",
        "issue": "str",
        "label": "str | None",
        "class": "str",
        "message": "NotRequired[list[str] | None]",
        "original_value": "NotRequired[list[str] | None]",
    },
)


class SourceUnavailable(TypedDict):
    reads: str
    read: bool
    page: NotRequired[str | None]
    stated_by: NotRequired[str | None]


StandaloneWordingStatus = TypedDict(
    "StandaloneWordingStatus",
    {
        "reads": "str",
        "class": "str",
        "availability": "NotRequired[DocumentAvailability | None]",
        "fetched": "NotRequired[str | None]",
        "last_checked": "NotRequired[str | None]",
        "latest": "NotRequired[SourceDeletion | None]",
        "flags": "NotRequired[list[ReadingFlag] | None]",
    },
)


class StatedRangeOfAmendments(TypedDict):
    first_amendment: int
    last_amendment: int


class StatementOfReadingOfRegelex(TypedDict):
    how: Literal["our reading"]
    reason: None
    stated_by: str
    method: str
    error_rate: str
    evidence: NotRequired[LinkEvidence | None]
    states: str
    kind: str


class StatusComponent(TypedDict):
    name: str
    status: Literal["operational", "degraded"]
    detail: str
    last_updated: NotRequired[str | None]


class StatusCorpus(TypedDict):
    eu_languages_held: int
    latest_change_observed: NotRequired[str | None]
    jurisdictions_with_acts: int
    jurisdictions_total: int
    total_acts: int
    total_units: int
    total_nims: int
    live_jurisdictions: list[StatusLiveJurisdiction]


class StatusHosting(TypedDict):
    provider: str
    region: str
    customer_pii_in_api: bool


class StatusLiveJurisdiction(TypedDict):
    country_code: str
    country_name: str
    act_count: int
    nim_count: int
    latest_consolidation_date: NotRequired[str | None]


class StructuredContainerNode(TypedDict):
    kind: Literal[
        "table",
        "tbody",
        "tr",
        "td",
        "th",
        "p",
        "strong",
        "em",
        "sup",
        "sub",
        "u",
        "s",
        "caption",
        "list",
        "item",
        "heading",
        "link",
        "reference",
    ]
    children: list[StructuredWordingNode]
    url: NotRequired[str | None]
    col: NotRequired[int | None]
    rowspan: NotRequired[int | None]
    colspan: NotRequired[int | None]
    reference_type: NotRequired[str | None]
    link_reads: NotRequired[str | None]
    identifiers: NotRequired[dict[str, str] | None]


class StructuredImageNode(TypedDict):
    kind: Literal["image"]
    label: str
    url: NotRequired[str | None]


class StructuredTextNode(TypedDict):
    kind: Literal["text"]
    text: str


class StructuredUnitStartNode(TypedDict):
    kind: Literal["unit"]
    address: str


StructuredWordingNode: TypeAlias = (
    "StructuredTextNode | StructuredImageNode | StructuredUnitStartNode | StructuredContainerNode"
)


class SuggestedTool(TypedDict):
    name: str
    arguments: dict[str, str]


class SummaryLink(TypedDict):
    label: str
    url: str


class TabledAmendment(TypedDict):
    by: list[AmendmentAuthor]
    amends: str | None
    number: int
    target: str | None
    columns: list[AmendmentColumn] | None
    original: str | None
    other_lines: list[str]
    justification: str | None


class TabledAmendmentStep(TypedDict):
    how: Literal["stated", "unavailable"]
    reason: NotRequired[str | None]
    statement: str
    statements: NotRequired[list[TraceStatement]]
    step: Literal["amendment as tabled"]
    reached: NotRequired[ParliamentDocumentLinkEnd | None]
    tabled: TraceTabledAmendment | None


class TextAdoptedStep(TypedDict):
    how: Literal["stated", "unavailable"]
    reason: NotRequired[str | None]
    statement: str
    statements: NotRequired[list[TraceStatement]]
    step: Literal["text adopted"]
    reached: NotRequired[ParliamentDocumentLinkEnd | None]
    date: str | None


class TextResponse(TypedDict):
    language: NotRequired[ReadingLabel | None]
    requested: str
    on: str
    served: ServedVersion | None
    unconsolidated: int | None
    applies_later: list[LaterApplication] | None
    flags: list[ReadingFlag]
    wording: DocumentWording
    prior: NotRequired[PriorWording | None]
    act: NotRequired[UnderlyingAct | None]
    deleted: NotRequired[SourceDeletion | None]
    not_established: NotRequired[int | None]
    version_currency: NotRequired[VersionCurrencySummary | None]
    reading_status: NotRequired[ReadingStatusSummary | None]
    application_schedule: NotRequired[ProvisionApplicationSchedule | None]
    contents: NotRequired[list[ContentsEntry] | None]
    sections: NotRequired[ReadingSections | None]


class ThingReachedStep(TypedDict):
    how: Literal["stated", "unavailable"]
    reason: NotRequired[str | None]
    statement: str
    statements: NotRequired[list[TraceStatement]]
    step: Literal["document amended", "procedure", "final act"]
    reached: NotRequired[
        ParliamentDocumentLinkEnd | ProcedureLinkEnd | DocumentByCelexLinkEnd | None
    ]


class TraceAsked(TypedDict):
    amendment: ParliamentDocumentLinkEnd
    amended_document: ParliamentDocumentLinkEnd
    amendment_number: int


class TraceBackFromActAsked(TypedDict):
    celex: AskedDocumentByCelex


class TraceBackFromProcedureAsked(TypedDict):
    procedure: ProcedureLinkEnd


class TraceBackResponse(TypedDict):
    asked: TraceBackFromActAsked | TraceBackFromProcedureAsked
    related_records: NotRequired[RelatedPolicyRecords | None]
    steps: list[
        ThingReachedStep
        | AmendmentOfTextAdoptedStep
        | TextAdoptedStep
        | ListsOfAmendmentsStep
        | VoteOnAmendmentToDocumentStep
        | DecisionAndRollCallStep
        | CommitteeOpinionsStep
    ]
    votes_page: ListPage
    our_readings_left_out: int
    reads: str
    sections: NotRequired[ContextSections | None]


class TraceDecisionVote(TypedDict):
    vote: str
    date: str | None
    title: str | None
    method: str | None
    method_label: str | None
    outcome: str | None
    outcome_label: str | None
    favor: int | None
    against: int | None
    abstention: int | None
    roll_call: bool


TraceFromEitherEnd: TypeAlias = "TraceResponse | TraceBackResponse"


class TraceResponse(TypedDict):
    asked: TraceAsked
    steps: list[
        TabledAmendmentStep
        | VoteStep
        | DecisionAndRollCallStep
        | ThingReachedStep
        | AmendmentOfTextAdoptedStep
        | TextAdoptedStep
        | ChangesStep
    ]
    votes_page: ListPage
    our_readings_left_out: int
    reads: str
    sections: NotRequired[ContextSections | None]


class TraceStatement(TypedDict):
    states: str
    kind: str | None
    how: Literal["stated", "unavailable"]
    reason: str | None
    stated_by: str
    evidence: NotRequired[LinkEvidence | None]


class TraceTabledAmendment(TypedDict):
    number: int | None
    by: list[AmendmentAuthor]
    amends: str | None
    target: str | None
    original: str | None
    standing: str


class TraceVoteLine(TypedDict):
    published_under: list[PublicationOfVoteLine]
    subject: str | None
    label: str | None
    amendment_number: str | None
    amendment_number_part: str | None
    corresponding_part: str | None
    stated_range: StatedRangeOfAmendments | None
    author: str | None
    remarks: str | None
    remarks_type_code: str | None
    result_code: str | None
    result_type_code: str | None
    result_symbol: str | None
    result_symbol_meaning: str | None
    in_favour: str | None
    against: str | None
    abstentions: str | None
    voters_count: str | None
    voting_number: str | None


class TranslatedTitle(TypedDict):
    language: str
    title: str
    stated_by: NotRequired[str | None]


class TranspositionCoverage(TypedDict):
    member_states_with_measures: int
    member_states_total: int
    total_measures: int


class TranspositionMeasure(TypedDict):
    celex: NotRequired[str | None]
    work: str
    eli: NotRequired[str | None]
    title: NotRequired[str | None]
    document_date: NotRequired[str | None]
    notification_date: NotRequired[str | None]
    entry_into_force_date: NotRequired[str | None]
    official_url: str
    how: Literal["stated"]
    stated_by: str
    source_url: str
    national_act: NotRequired[LinkedNationalAct | None]


class TranspositionResponse(TypedDict):
    celex: str
    work: NotRequired[str | None]
    title: NotRequired[str | None]
    act_held: bool
    country_filter: NotRequired[str | None]
    transposition_deadlines: list[str]
    how: Literal["stated", "unavailable"]
    stated_by: str
    official_url: str
    regelex_url: NotRequired[str | None]
    coverage: TranspositionCoverage
    qualification: str
    unavailable_reason: NotRequired[str | None]
    member_states: list[MemberStateTransposition]


class TypedLegalDate(TypedDict):
    stated: str
    date: str | None
    not_a_date: str | None
    types: list[str]
    comments: list[str]
    comment_codes: list[list[str]]
    malformed: list[str]
    reads: NotRequired[str | None]


class UnavailableRegister(TypedDict):
    held: bool
    reads: str
    read: bool
    list_exported_on: NotRequired[str | None]
    read_on: NotRequired[str | None]


class UnavailableVoteContext(TypedDict):
    url: str
    reads: str
    link_how: NotRequired[HowKnown | None]


class UnderlyingAct(TypedDict):
    celex: str | None
    work: str


UnitedNationsDocumentLinkEnd = TypedDict(
    "UnitedNationsDocumentLinkEnd",
    {
        "is": "str",
        "title": "NotRequired[str | None]",
        "un_symbol": "str",
        "link": "str",
    },
)


class UnreadApplicationPointer(TypedDict):
    stated: str
    reads: str


ValidityStatement = TypedDict(
    "ValidityStatement",
    {
        "by": "str",
        "link": "str",
        "roles": "list[str]",
        "reads": "str",
        "from": "NotRequired[list[str] | None]",
        "until": "NotRequired[list[str] | None]",
        "where": "NotRequired[list[str] | None]",
    },
)


class VersionCoverage(TypedDict):
    not_fetched: NotRequired[list[str] | None]
    complete: bool
    stated: NotRequired[int | None]
    stored: NotRequired[int | None]
    as_of: NotRequired[str | None]
    reads: NotRequired[str | None]


class VersionCurrencySummary(TypedDict):
    is_latest: bool
    label: str
    tone: Literal["latest", "caution", "neutral"]
    latest_celex: str | None
    latest_date: str | None
    upcoming_celex: NotRequired[str | None]
    upcoming_date: NotRequired[str | None]
    reason: str


class VoteDocument(TypedDict):
    document: str
    link: str | None


class VoteGroup(TypedDict):
    group: str | None
    members: list[str]


VoteItemLinkEnd = TypedDict(
    "VoteItemLinkEnd",
    {
        "is": "str",
        "title": "NotRequired[str | None]",
        "vote_item": "str",
        "sitting": "str",
    },
)

VoteLinkEnd = TypedDict(
    "VoteLinkEnd",
    {
        "is": "str",
        "title": "NotRequired[str | None]",
        "vote": "str",
        "sitting": "str",
        "page": "str",
        "api": "str",
        "tool": "SuggestedTool",
    },
)


class VoteListSummary(TypedDict):
    vote: str
    vote_item: str | None
    vote_item_how: HowKnown
    date: str | None
    time: str | None
    title: str | None
    heading: str | None
    reference_text: str | None
    about: str | None
    documents: list[VoteDocument] | None
    document_parts: list[VoteDocument] | None
    documents_reads: NotRequired[str | None]
    method: str | None
    method_label: str | None
    outcome: str | None
    outcome_label: str | None
    outcome_reads: NotRequired[str | None]
    favor: int | None
    against: int | None
    abstention: int | None
    attendees: int | None
    comment: str | None
    requested: list[VoteRequest]
    roll_call: bool
    stated_by: str
    member_position: NotRequired[str | None]
    member_position_label: NotRequired[str | None]
    member_intended_positions: NotRequired[list[MemberIntendedPosition] | None]
    procedures: NotRequired[list[str] | None]


class VoteOnAmendmentToDocumentStep(TypedDict):
    how: Literal["stated", "unavailable"]
    reason: NotRequired[str | None]
    statement: str
    statements: NotRequired[list[TraceStatement]]
    step: Literal["vote"]
    reached: NotRequired[ResultsOfVotesPlaceLinkEnd | None]
    lines: list[TraceVoteLine]
    abbreviations: NotRequired[list[list[str | None]] | None]
    amendment_voted_on: AmendmentVotedOn | None


class VotePosition(TypedDict):
    position: str
    position_label: str
    members: int
    groups: list[VoteGroup]


class VoteRequest(TypedDict):
    request: str | None
    type: str | None
    type_label: str | None
    on: str | None
    by: str | None


class VoteResponse(TypedDict):
    vote: str
    vote_item: str | None
    vote_item_how: HowKnown
    date: str | None
    time: str | None
    title: str | None
    heading: str | None
    reference_text: str | None
    about: str | None
    documents: list[VoteDocument] | None
    document_parts: list[VoteDocument] | None
    documents_reads: NotRequired[str | None]
    method: str | None
    method_label: str | None
    outcome: str | None
    outcome_label: str | None
    outcome_reads: NotRequired[str | None]
    favor: int | None
    against: int | None
    abstention: int | None
    attendees: int | None
    comment: str | None
    requested: list[VoteRequest]
    roll_call: bool
    stated_by: str
    referenced_documents: list[str]
    members: RollCall | None
    procedures: list[str]
    sources: list[str]
    read_on: str | None
    context: list[OfficialVoteContext | UnavailableVoteContext | PendingProcedureVoteContext]


class VoteStep(TypedDict):
    how: Literal["stated", "unavailable"]
    reason: NotRequired[str | None]
    statement: str
    statements: NotRequired[list[TraceStatement]]
    step: Literal["vote"]
    reached: NotRequired[ResultsOfVotesPlaceLinkEnd | None]
    lines: list[TraceVoteLine]
    abbreviations: NotRequired[list[list[str | None]] | None]


class VoteSummary(TypedDict):
    vote: str
    vote_item: str | None
    vote_item_how: HowKnown
    date: str | None
    time: str | None
    title: str | None
    heading: str | None
    reference_text: str | None
    about: str | None
    documents: list[VoteDocument] | None
    document_parts: list[VoteDocument] | None
    documents_reads: NotRequired[str | None]
    method: str | None
    method_label: str | None
    outcome: str | None
    outcome_label: str | None
    outcome_reads: NotRequired[str | None]
    favor: int | None
    against: int | None
    abstention: int | None
    attendees: int | None
    comment: str | None
    requested: list[VoteRequest]
    roll_call: bool
    stated_by: str


class VotesPage(TypedDict):
    total: int
    offset: int
    limit: int | None
    next_offset: int | None
    vote: NotRequired[str | None]


class VotesResponse(TypedDict):
    votes: list[VoteListSummary]
    offset: int
    limit: int
    next_offset: int | None
    coverage: str


VotingListNumberLinkEnd = TypedDict(
    "VotingListNumberLinkEnd",
    {
        "is": "str",
        "title": "NotRequired[str | None]",
        "sitting": "str",
        "voting_number": "str",
    },
)


class WP29Document(TypedDict):
    symbol: str
    link: str


class WP29Preview(TypedDict):
    number: str
    scope: str
    base: WP29Document
    publication: str | None
    before: str
    instruction: str
    source: str
    after: str


class WP29Proposal(TypedDict):
    regulation: str
    title: str
    basis: str
    reference: str
    decision: str | None
    date: str | None
    page: str | None
    meeting: str | None
    documents: list[WP29Document]
    working_documents: list[WP29Document]
    readings: list[WP29Preview]
    votes: list[WP29Vote]


class WP29Register(TypedDict):
    query: str
    offset: int
    total: int
    previous: int | None
    next: int | None
    preview: bool
    items: list[WP29Proposal]


class WP29Vote(TypedDict):
    symbol: str
    regulation: str
    subject: str
    document: str
    series: str
    remarks: list[str]
    caveat: str | None
    represented: int
    for_count: int
    against: int
    abstentions: int
    report: WP29Document


WordingCorrection = TypedDict(
    "WordingCorrection",
    {
        "corrigendum": "str",
        "reads": "str",
        "class": "NotRequired[str | None]",
        "of": "NotRequired[str | None]",
    },
)

WordingEffect = TypedDict(
    "WordingEffect",
    {
        "amender": "str",
        "class": "str",
        "reads": "str",
        "start": "NotRequired[str | None]",
        "start_is": "NotRequired[str | None]",
        "label": "NotRequired[str | None]",
        "retroactive": "NotRequired[bool | None]",
        "changed_later_by": "NotRequired[list[str] | None]",
        "role": "NotRequired[str | None]",
        "location": "NotRequired[list[str] | None]",
        "location_items": "NotRequired[list[list[ChangeLocationItem]] | None]",
        "link": "NotRequired[str | None]",
        "flagged": "NotRequired[bool | None]",
        "until": "NotRequired[str | None]",
    },
)


class WordingUnit(TypedDict):
    address: str
    name: str
    cite_path: str | None
    subdivision_type: str
    number_stated: str | None
    heading: str | None
    within: list[EnclosingWordingUnit]
    former_address: NotRequired[str | None]


WorkAddressLinkEnd = TypedDict(
    "WorkAddressLinkEnd",
    {
        "is": "str",
        "title": "NotRequired[str | None]",
        "work_address": "str",
    },
)

WorkResolution = TypedDict(
    "WorkResolution",
    {
        "celex_requested": "str",
        "class": "str",
        "flags": "list[ReadingFlag]",
        "work": "str | None",
        "via": "NotRequired[str | None]",
        "stated": "NotRequired[str | None]",
        "last_checked": "NotRequired[str | None]",
    },
)


class WorkWithSharedCitationReferences(TypedDict):
    work: str
    shared_reference_count: int
    shared_references: list[SharedCitationReference]
