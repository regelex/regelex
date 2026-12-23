"""Generated from https://regelex.com/openapi.json. Do not edit."""

from __future__ import annotations

from typing import Any, Literal

from regelex.generated import (
    ActRecordResponse,
    ChangeLogResponse,
    CheckCitationResponse,
    CitationNeighbors,
    CitationPath,
    CommissionMeeting,
    CommissionMeetings,
    ComparisonResponse,
    ConsultationDocumentResponse,
    ConsultationResponse,
    ConsultationsListResponse,
    ConsultationSubmissionResponse,
    CouncilDocumentResponse,
    CourtCalendar,
    CourtCase,
    CourtCases,
    DocumentLinksResponse,
    IdentifiedMember,
    MemberProceduresPage,
    MemberVotingSummary,
    NationalActTextResponse,
    NationalCoverageResponse,
    NationalSearchResponse,
    OrganisationResponse,
    ParliamentDebateResponse,
    ParliamentDocumentResponse,
    PeopleResponse,
    PolicyFileResponse,
    PolicyFilesResponse,
    ProcedureResponse,
    ProceduresListResponse,
    PublicStatusResponse,
    RelationsResponse,
    ResolveIdentifierResponse,
    SearchResponse,
    SharedCitationReferences,
    TextResponse,
    TraceFromEitherEnd,
    TranspositionResponse,
    VoteResponse,
    VotesResponse,
)


class Operations:
    def _get(self, path: str, **params: Any) -> Any:
        raise NotImplementedError

    def check_citation(
        self,
        citation: str,
        *,
        unit: str | None = None,
        on: str | None = None,
        quote: str | None = None,
        lang: str | None = None,
    ) -> CheckCitationResponse:
        """Check that a citation exists and a quote matches."""
        return self._get(
            "/api/v1/citations/check",
            citation=citation,
            unit=unit,
            on=on,
            quote=quote,
            lang=lang,
        )

    def compare(
        self,
        celex: str,
        address: str,
        *,
        from_date: str | None = None,
        to_date: str | None = None,
        changed_by: str | None = None,
        language: str | None = None,
    ) -> ComparisonResponse:
        """Word-by-word diff of a provision, by date or by amending act."""
        return self._get(
            "/api/v1/compare",
            celex=celex,
            address=address,
            from_date=from_date,
            to_date=to_date,
            changed_by=changed_by,
            language=language,
        )

    def find_commission_meetings(
        self,
        *,
        register_number: str | None = None,
        official: str | None = None,
        subject: str | None = None,
        date_from: str | None = None,
        date_to: str | None = None,
        offset: int | None = None,
        limit: int | None = None,
    ) -> CommissionMeetings:
        """Commission lobby meetings."""
        return self._get(
            "/api/v1/commission-meetings",
            register_number=register_number,
            official=official,
            subject=subject,
            date_from=date_from,
            date_to=date_to,
            offset=offset,
            limit=limit,
        )

    def find_court_cases(
        self,
        *,
        state: Literal["pending", "closed"] | None = None,
        court: Literal["C", "T", "F"] | None = None,
        act: str | None = None,
        lodged_from: str | None = None,
        lodged_to: str | None = None,
        offset: int | None = None,
        limit: int | None = None,
    ) -> CourtCases:
        """Find cases before the EU courts."""
        return self._get(
            "/api/v1/cases",
            state=state,
            court=court,
            act=act,
            lodged_from=lodged_from,
            lodged_to=lodged_to,
            offset=offset,
            limit=limit,
        )

    def get_act(
        self,
        celex: str,
        *,
        wording_date: str | None = None,
        sections: str | None = None,
    ) -> ActRecordResponse:
        """An act's metadata, status and versions."""
        return self._get(
            "/api/v1/act",
            celex=celex,
            wording_date=wording_date,
            sections=sections,
        )

    def get_act_links(
        self,
        celex: str,
        direction: str,
        *,
        link: str | None = None,
        offset: int | None = None,
    ) -> DocumentLinksResponse:
        """Documents an act links to, or that link to it."""
        return self._get(
            "/api/v1/links",
            celex=celex,
            direction=direction,
            link=link,
            offset=offset,
        )

    def get_citation_neighbors(
        self,
        work: str,
        *,
        direction: Literal["incoming", "outgoing"] | None = None,
        limit: int | None = None,
        cursor: str | None = None,
    ) -> CitationNeighbors:
        """Documents cited by or citing a document."""
        return self._get(
            "/api/v1/citations/neighbors",
            work=work,
            direction=direction,
            limit=limit,
            cursor=cursor,
        )

    def get_citation_path(
        self,
        from_work: str,
        to_work: str,
        *,
        max_hops: int | None = None,
    ) -> CitationPath:
        """Shortest citation path between two documents."""
        return self._get(
            "/api/v1/citations/shortest-path",
            from_work=from_work,
            to_work=to_work,
            max_hops=max_hops,
        )

    def get_commission_meeting(
        self,
        meeting: str,
    ) -> CommissionMeeting:
        """One Commission meeting."""
        return self._get(
            "/api/v1/commission-meeting",
            meeting=meeting,
        )

    def get_consultation(
        self,
        initiative_number: str,
        *,
        sections: str | None = None,
        publication: str | None = None,
        kind: str | None = None,
        organisation: str | None = None,
        offset: int | None = None,
        limit: int | None = None,
    ) -> ConsultationResponse:
        """A Have Your Say consultation."""
        return self._get(
            "/api/v1/consultation",
            initiative_number=initiative_number,
            sections=sections,
            publication=publication,
            kind=kind,
            organisation=organisation,
            offset=offset,
            limit=limit,
        )

    def get_consultation_document(
        self,
        document: str,
        *,
        unit: str | None = None,
    ) -> ConsultationDocumentResponse:
        """A consultation document's text."""
        return self._get(
            "/api/v1/consultation-document",
            document=document,
            unit=unit,
        )

    def get_consultation_response(
        self,
        feedback_response: str,
    ) -> ConsultationSubmissionResponse:
        """One organisation's response."""
        return self._get(
            "/api/v1/consultation-response",
            feedback_response=feedback_response,
        )

    def get_council_document(
        self,
        document: str,
        *,
        unit: str | None = None,
    ) -> CouncilDocumentResponse:
        """A Council document and its text."""
        return self._get(
            "/api/v1/council-document",
            document=document,
            unit=unit,
        )

    def get_court_calendar(
        self,
        *,
        date_from: str | None = None,
        date_to: str | None = None,
    ) -> CourtCalendar:
        """Hearings, opinions and judgments by day."""
        return self._get(
            "/api/v1/court-calendar",
            date_from=date_from,
            date_to=date_to,
        )

    def get_court_case(
        self,
        number: str,
    ) -> CourtCase:
        """One court case: state, documents, sittings."""
        return self._get(
            "/api/v1/case",
            number=number,
        )

    def get_member(
        self,
        person: str,
        *,
        expand: Literal[
            "procedures",
            "procedures.evidence",
            "memberships",
            "procedures,memberships",
            "procedures.evidence,memberships",
        ]
        | None = None,
        limit: int | None = None,
    ) -> IdentifiedMember:
        """A Member of the European Parliament."""
        return self._get(
            "/api/v1/members/{person}",
            person=person,
            expand=expand,
            limit=limit,
        )

    def get_member_procedures(
        self,
        person: str,
        *,
        before: str | None = None,
        limit: int | None = None,
        sections: str | None = None,
    ) -> MemberProceduresPage:
        """Procedures a Member works on."""
        return self._get(
            "/api/v1/members/{person}/procedures",
            person=person,
            before=before,
            limit=limit,
            sections=sections,
        )

    def get_member_voting_summary(
        self,
        person: str,
        *,
        days: int | None = None,
    ) -> MemberVotingSummary:
        """How often a Member votes, and how."""
        return self._get(
            "/api/v1/members/{person}/voting-summary",
            person=person,
            days=days,
        )

    def get_national_coverage(
        self,
    ) -> NationalCoverageResponse:
        """National laws held, by country."""
        return self._get(
            "/api/v1/national/coverage",
        )

    def get_national_text(
        self,
        country: str,
        act: str,
        *,
        unit: str | None = None,
    ) -> NationalActTextResponse:
        """The text of a national law."""
        return self._get(
            "/api/v1/national/text",
            country=country,
            act=act,
            unit=unit,
        )

    def get_organisation(
        self,
        *,
        register_number: str | None = None,
        name: str | None = None,
        sections: str | None = None,
        meetings_offset: int | None = None,
        responses_offset: int | None = None,
        limit: int | None = None,
    ) -> OrganisationResponse:
        """An organisation in the Transparency Register."""
        return self._get(
            "/api/v1/organisation",
            register_number=register_number,
            name=name,
            sections=sections,
            meetings_offset=meetings_offset,
            responses_offset=responses_offset,
            limit=limit,
        )

    def get_parliament_debate(
        self,
        document: str,
        *,
        language: str | None = None,
    ) -> ParliamentDebateResponse:
        """A plenary debate transcript."""
        return self._get(
            "/api/v1/parliament-debate",
            document=document,
            language=language,
        )

    def get_parliament_document(
        self,
        document: str,
        *,
        unit: str | None = None,
    ) -> ParliamentDocumentResponse:
        """A Parliament document and its text."""
        return self._get(
            "/api/v1/parliament-document",
            document=document,
            unit=unit,
        )

    def get_policy_file(
        self,
        file: str,
        *,
        kind: Literal["law", "linking", "parliament", "council", "commission", "other"]
        | None = None,
        q: str | None = None,
        offset: int | None = None,
        preview: bool | None = None,
    ) -> PolicyFileResponse:
        """One policy file and its dated events."""
        return self._get(
            "/api/v1/policy-file",
            file=file,
            kind=kind,
            q=q,
            offset=offset,
            preview=preview,
        )

    def get_procedure(
        self,
        reference: str,
        *,
        sections: str | None = None,
        amendments: str | None = None,
        tabled_by: str | None = None,
        passage: str | None = None,
        offset: int | None = None,
        limit: int | None = None,
        vote: str | None = None,
    ) -> ProcedureResponse:
        """A lawmaking procedure: steps, amendments, votes, people."""
        return self._get(
            "/api/v1/procedure",
            reference=reference,
            sections=sections,
            amendments=amendments,
            tabled_by=tabled_by,
            passage=passage,
            offset=offset,
            limit=limit,
            vote=vote,
        )

    def get_relations(
        self,
        *,
        celex: str | None = None,
        procedure: str | None = None,
        document: str | None = None,
        vote: str | None = None,
        un_symbol: str | None = None,
        council_document: str | None = None,
        procedure_record: str | None = None,
        procedure_step: str | None = None,
        work_address: str | None = None,
        initiative: str | None = None,
        publication: str | None = None,
        commission_document: str | None = None,
        initiative_record: str | None = None,
        feedback_response: str | None = None,
        register_number: str | None = None,
        person: str | None = None,
        meeting: str | None = None,
        official_appearance: str | None = None,
        court_case: str | None = None,
        plenary_session: str | None = None,
        commission_procedure: str | None = None,
        kind: str | None = None,
        direction: Literal["out", "in"] | None = None,
        sections: str | None = None,
        offset: int | None = None,
        limit: int | None = None,
    ) -> RelationsResponse:
        """Everything linked to one record."""
        return self._get(
            "/api/v1/relations",
            celex=celex,
            procedure=procedure,
            document=document,
            vote=vote,
            un_symbol=un_symbol,
            council_document=council_document,
            procedure_record=procedure_record,
            procedure_step=procedure_step,
            work_address=work_address,
            initiative=initiative,
            publication=publication,
            commission_document=commission_document,
            initiative_record=initiative_record,
            feedback_response=feedback_response,
            register_number=register_number,
            person=person,
            meeting=meeting,
            official_appearance=official_appearance,
            court_case=court_case,
            plenary_session=plenary_session,
            commission_procedure=commission_procedure,
            kind=kind,
            direction=direction,
            sections=sections,
            offset=offset,
            limit=limit,
        )

    def get_shared_citations(
        self,
        work: str,
        *,
        limit: int | None = None,
        other_work: str | None = None,
    ) -> SharedCitationReferences:
        """References two documents share."""
        return self._get(
            "/api/v1/citations/shared-references",
            work=work,
            limit=limit,
            other_work=other_work,
        )

    def get_status(
        self,
    ) -> PublicStatusResponse:
        """Service status and data freshness."""
        return self._get(
            "/api/v1/status",
        )

    def get_text(
        self,
        celex: str,
        *,
        wording_date: str | None = None,
        address: str | None = None,
        sections: str | None = None,
        edition: Literal["adopted"] | None = None,
        language: str | None = None,
        version: str | None = None,
    ) -> TextResponse:
        """The wording of an act or one provision, on a date, in 24 languages."""
        return self._get(
            "/api/v1/text",
            celex=celex,
            wording_date=wording_date,
            address=address,
            sections=sections,
            edition=edition,
            language=language,
            version=version,
        )

    def get_transposition(
        self,
        celex: str,
        *,
        country: str | None = None,
    ) -> TranspositionResponse:
        """National laws that implement a directive."""
        return self._get(
            "/api/v1/transposition",
            celex=celex,
            country=country,
        )

    def get_vote(
        self,
        identifier: str,
    ) -> VoteResponse:
        """One Parliament vote and how each Member voted."""
        return self._get(
            "/api/v1/votes/{identifier}",
            identifier=identifier,
        )

    def list_changes(
        self,
        *,
        after: str | None = None,
        since: str | None = None,
        celex: str | None = None,
        subject_key: str | None = None,
        address: str | None = None,
        kind: Literal[
            "amendment_effect",
            "consolidated_version",
            "corrigendum",
            "procedure_milestone",
            "consultation_milestone",
        ]
        | None = None,
        limit: int | None = None,
    ) -> ChangeLogResponse:
        """Changes to major EU acts and every act someone watches."""
        return self._get(
            "/api/v1/changes",
            after=after,
            since=since,
            celex=celex,
            subject_key=subject_key,
            address=address,
            kind=kind,
            limit=limit,
        )

    def list_consultations(
        self,
        *,
        offset: int | None = None,
        limit: int | None = None,
    ) -> ConsultationsListResponse:
        """Consultations, newest first."""
        return self._get(
            "/api/v1/consultations",
            offset=offset,
            limit=limit,
        )

    def list_policy_files(
        self,
    ) -> PolicyFilesResponse:
        """Policy files by area."""
        return self._get(
            "/api/v1/policy-files",
        )

    def list_procedures(
        self,
        *,
        offset: int | None = None,
        limit: int | None = None,
    ) -> ProceduresListResponse:
        """Lawmaking procedures, newest first."""
        return self._get(
            "/api/v1/procedures",
            offset=offset,
            limit=limit,
        )

    def resolve(
        self,
        identifier: str,
    ) -> ResolveIdentifierResponse:
        """Turn a URL, CELEX, ECLI or name into a record."""
        return self._get(
            "/api/v1/resolve",
            identifier=identifier,
        )

    def search(
        self,
        query: str,
        *,
        limit: int | None = None,
        language: str | None = None,
        only: str | None = None,
        source: Literal["eu-publications", "council", "parliament", "commission", "national"]
        | None = None,
        jurisdiction: Literal["EU", "AT", "DE", "DK", "ES", "FI", "FR", "NL", "PL", "SE"]
        | None = None,
        include_historical: bool | None = None,
    ) -> SearchResponse:
        """Search EU law by meaning or exact words."""
        return self._get(
            "/api/v1/search",
            query=query,
            limit=limit,
            language=language,
            only=only,
            source=source,
            jurisdiction=jurisdiction,
            include_historical=include_historical,
        )

    def search_national(
        self,
        query: str,
        *,
        country: str | None = None,
        limit: int | None = None,
    ) -> NationalSearchResponse:
        """Search national laws."""
        return self._get(
            "/api/v1/national/search",
            query=query,
            country=country,
            limit=limit,
        )

    def search_people(
        self,
        query: str,
        *,
        limit: int | None = None,
    ) -> PeopleResponse:
        """Find Members, Commissioners and organisations."""
        return self._get(
            "/api/v1/people",
            query=query,
            limit=limit,
        )

    def search_votes(
        self,
        *,
        query: str | None = None,
        since: str | None = None,
        until: str | None = None,
        member: str | None = None,
        limit: int | None = None,
        offset: int | None = None,
        position: Literal["favor", "against", "abstention"] | None = None,
    ) -> VotesResponse:
        """Find Parliament votes."""
        return self._get(
            "/api/v1/votes",
            query=query,
            since=since,
            until=until,
            member=member,
            limit=limit,
            offset=offset,
            position=position,
        )

    def trace(
        self,
        *,
        amendment: str | None = None,
        report: str | None = None,
        number: int | None = None,
        celex: str | None = None,
        procedure: str | None = None,
        sections: str | None = None,
        offset: int | None = None,
        limit: int | None = None,
        lists_offset: int | None = None,
        records_offset: int | None = None,
        opinions_offset: int | None = None,
    ) -> TraceFromEitherEnd:
        """Follow an amendment into law, or a law back to its proposal."""
        return self._get(
            "/api/v1/trace",
            amendment=amendment,
            report=report,
            number=number,
            celex=celex,
            procedure=procedure,
            sections=sections,
            offset=offset,
            limit=limit,
            lists_offset=lists_offset,
            records_offset=records_offset,
            opinions_offset=opinions_offset,
        )


class AsyncOperations:
    async def _get(self, path: str, **params: Any) -> Any:
        raise NotImplementedError

    async def check_citation(
        self,
        citation: str,
        *,
        unit: str | None = None,
        on: str | None = None,
        quote: str | None = None,
        lang: str | None = None,
    ) -> CheckCitationResponse:
        """Check that a citation exists and a quote matches."""
        return await self._get(
            "/api/v1/citations/check",
            citation=citation,
            unit=unit,
            on=on,
            quote=quote,
            lang=lang,
        )

    async def compare(
        self,
        celex: str,
        address: str,
        *,
        from_date: str | None = None,
        to_date: str | None = None,
        changed_by: str | None = None,
        language: str | None = None,
    ) -> ComparisonResponse:
        """Word-by-word diff of a provision, by date or by amending act."""
        return await self._get(
            "/api/v1/compare",
            celex=celex,
            address=address,
            from_date=from_date,
            to_date=to_date,
            changed_by=changed_by,
            language=language,
        )

    async def find_commission_meetings(
        self,
        *,
        register_number: str | None = None,
        official: str | None = None,
        subject: str | None = None,
        date_from: str | None = None,
        date_to: str | None = None,
        offset: int | None = None,
        limit: int | None = None,
    ) -> CommissionMeetings:
        """Commission lobby meetings."""
        return await self._get(
            "/api/v1/commission-meetings",
            register_number=register_number,
            official=official,
            subject=subject,
            date_from=date_from,
            date_to=date_to,
            offset=offset,
            limit=limit,
        )

    async def find_court_cases(
        self,
        *,
        state: Literal["pending", "closed"] | None = None,
        court: Literal["C", "T", "F"] | None = None,
        act: str | None = None,
        lodged_from: str | None = None,
        lodged_to: str | None = None,
        offset: int | None = None,
        limit: int | None = None,
    ) -> CourtCases:
        """Find cases before the EU courts."""
        return await self._get(
            "/api/v1/cases",
            state=state,
            court=court,
            act=act,
            lodged_from=lodged_from,
            lodged_to=lodged_to,
            offset=offset,
            limit=limit,
        )

    async def get_act(
        self,
        celex: str,
        *,
        wording_date: str | None = None,
        sections: str | None = None,
    ) -> ActRecordResponse:
        """An act's metadata, status and versions."""
        return await self._get(
            "/api/v1/act",
            celex=celex,
            wording_date=wording_date,
            sections=sections,
        )

    async def get_act_links(
        self,
        celex: str,
        direction: str,
        *,
        link: str | None = None,
        offset: int | None = None,
    ) -> DocumentLinksResponse:
        """Documents an act links to, or that link to it."""
        return await self._get(
            "/api/v1/links",
            celex=celex,
            direction=direction,
            link=link,
            offset=offset,
        )

    async def get_citation_neighbors(
        self,
        work: str,
        *,
        direction: Literal["incoming", "outgoing"] | None = None,
        limit: int | None = None,
        cursor: str | None = None,
    ) -> CitationNeighbors:
        """Documents cited by or citing a document."""
        return await self._get(
            "/api/v1/citations/neighbors",
            work=work,
            direction=direction,
            limit=limit,
            cursor=cursor,
        )

    async def get_citation_path(
        self,
        from_work: str,
        to_work: str,
        *,
        max_hops: int | None = None,
    ) -> CitationPath:
        """Shortest citation path between two documents."""
        return await self._get(
            "/api/v1/citations/shortest-path",
            from_work=from_work,
            to_work=to_work,
            max_hops=max_hops,
        )

    async def get_commission_meeting(
        self,
        meeting: str,
    ) -> CommissionMeeting:
        """One Commission meeting."""
        return await self._get(
            "/api/v1/commission-meeting",
            meeting=meeting,
        )

    async def get_consultation(
        self,
        initiative_number: str,
        *,
        sections: str | None = None,
        publication: str | None = None,
        kind: str | None = None,
        organisation: str | None = None,
        offset: int | None = None,
        limit: int | None = None,
    ) -> ConsultationResponse:
        """A Have Your Say consultation."""
        return await self._get(
            "/api/v1/consultation",
            initiative_number=initiative_number,
            sections=sections,
            publication=publication,
            kind=kind,
            organisation=organisation,
            offset=offset,
            limit=limit,
        )

    async def get_consultation_document(
        self,
        document: str,
        *,
        unit: str | None = None,
    ) -> ConsultationDocumentResponse:
        """A consultation document's text."""
        return await self._get(
            "/api/v1/consultation-document",
            document=document,
            unit=unit,
        )

    async def get_consultation_response(
        self,
        feedback_response: str,
    ) -> ConsultationSubmissionResponse:
        """One organisation's response."""
        return await self._get(
            "/api/v1/consultation-response",
            feedback_response=feedback_response,
        )

    async def get_council_document(
        self,
        document: str,
        *,
        unit: str | None = None,
    ) -> CouncilDocumentResponse:
        """A Council document and its text."""
        return await self._get(
            "/api/v1/council-document",
            document=document,
            unit=unit,
        )

    async def get_court_calendar(
        self,
        *,
        date_from: str | None = None,
        date_to: str | None = None,
    ) -> CourtCalendar:
        """Hearings, opinions and judgments by day."""
        return await self._get(
            "/api/v1/court-calendar",
            date_from=date_from,
            date_to=date_to,
        )

    async def get_court_case(
        self,
        number: str,
    ) -> CourtCase:
        """One court case: state, documents, sittings."""
        return await self._get(
            "/api/v1/case",
            number=number,
        )

    async def get_member(
        self,
        person: str,
        *,
        expand: Literal[
            "procedures",
            "procedures.evidence",
            "memberships",
            "procedures,memberships",
            "procedures.evidence,memberships",
        ]
        | None = None,
        limit: int | None = None,
    ) -> IdentifiedMember:
        """A Member of the European Parliament."""
        return await self._get(
            "/api/v1/members/{person}",
            person=person,
            expand=expand,
            limit=limit,
        )

    async def get_member_procedures(
        self,
        person: str,
        *,
        before: str | None = None,
        limit: int | None = None,
        sections: str | None = None,
    ) -> MemberProceduresPage:
        """Procedures a Member works on."""
        return await self._get(
            "/api/v1/members/{person}/procedures",
            person=person,
            before=before,
            limit=limit,
            sections=sections,
        )

    async def get_member_voting_summary(
        self,
        person: str,
        *,
        days: int | None = None,
    ) -> MemberVotingSummary:
        """How often a Member votes, and how."""
        return await self._get(
            "/api/v1/members/{person}/voting-summary",
            person=person,
            days=days,
        )

    async def get_national_coverage(
        self,
    ) -> NationalCoverageResponse:
        """National laws held, by country."""
        return await self._get(
            "/api/v1/national/coverage",
        )

    async def get_national_text(
        self,
        country: str,
        act: str,
        *,
        unit: str | None = None,
    ) -> NationalActTextResponse:
        """The text of a national law."""
        return await self._get(
            "/api/v1/national/text",
            country=country,
            act=act,
            unit=unit,
        )

    async def get_organisation(
        self,
        *,
        register_number: str | None = None,
        name: str | None = None,
        sections: str | None = None,
        meetings_offset: int | None = None,
        responses_offset: int | None = None,
        limit: int | None = None,
    ) -> OrganisationResponse:
        """An organisation in the Transparency Register."""
        return await self._get(
            "/api/v1/organisation",
            register_number=register_number,
            name=name,
            sections=sections,
            meetings_offset=meetings_offset,
            responses_offset=responses_offset,
            limit=limit,
        )

    async def get_parliament_debate(
        self,
        document: str,
        *,
        language: str | None = None,
    ) -> ParliamentDebateResponse:
        """A plenary debate transcript."""
        return await self._get(
            "/api/v1/parliament-debate",
            document=document,
            language=language,
        )

    async def get_parliament_document(
        self,
        document: str,
        *,
        unit: str | None = None,
    ) -> ParliamentDocumentResponse:
        """A Parliament document and its text."""
        return await self._get(
            "/api/v1/parliament-document",
            document=document,
            unit=unit,
        )

    async def get_policy_file(
        self,
        file: str,
        *,
        kind: Literal["law", "linking", "parliament", "council", "commission", "other"]
        | None = None,
        q: str | None = None,
        offset: int | None = None,
        preview: bool | None = None,
    ) -> PolicyFileResponse:
        """One policy file and its dated events."""
        return await self._get(
            "/api/v1/policy-file",
            file=file,
            kind=kind,
            q=q,
            offset=offset,
            preview=preview,
        )

    async def get_procedure(
        self,
        reference: str,
        *,
        sections: str | None = None,
        amendments: str | None = None,
        tabled_by: str | None = None,
        passage: str | None = None,
        offset: int | None = None,
        limit: int | None = None,
        vote: str | None = None,
    ) -> ProcedureResponse:
        """A lawmaking procedure: steps, amendments, votes, people."""
        return await self._get(
            "/api/v1/procedure",
            reference=reference,
            sections=sections,
            amendments=amendments,
            tabled_by=tabled_by,
            passage=passage,
            offset=offset,
            limit=limit,
            vote=vote,
        )

    async def get_relations(
        self,
        *,
        celex: str | None = None,
        procedure: str | None = None,
        document: str | None = None,
        vote: str | None = None,
        un_symbol: str | None = None,
        council_document: str | None = None,
        procedure_record: str | None = None,
        procedure_step: str | None = None,
        work_address: str | None = None,
        initiative: str | None = None,
        publication: str | None = None,
        commission_document: str | None = None,
        initiative_record: str | None = None,
        feedback_response: str | None = None,
        register_number: str | None = None,
        person: str | None = None,
        meeting: str | None = None,
        official_appearance: str | None = None,
        court_case: str | None = None,
        plenary_session: str | None = None,
        commission_procedure: str | None = None,
        kind: str | None = None,
        direction: Literal["out", "in"] | None = None,
        sections: str | None = None,
        offset: int | None = None,
        limit: int | None = None,
    ) -> RelationsResponse:
        """Everything linked to one record."""
        return await self._get(
            "/api/v1/relations",
            celex=celex,
            procedure=procedure,
            document=document,
            vote=vote,
            un_symbol=un_symbol,
            council_document=council_document,
            procedure_record=procedure_record,
            procedure_step=procedure_step,
            work_address=work_address,
            initiative=initiative,
            publication=publication,
            commission_document=commission_document,
            initiative_record=initiative_record,
            feedback_response=feedback_response,
            register_number=register_number,
            person=person,
            meeting=meeting,
            official_appearance=official_appearance,
            court_case=court_case,
            plenary_session=plenary_session,
            commission_procedure=commission_procedure,
            kind=kind,
            direction=direction,
            sections=sections,
            offset=offset,
            limit=limit,
        )

    async def get_shared_citations(
        self,
        work: str,
        *,
        limit: int | None = None,
        other_work: str | None = None,
    ) -> SharedCitationReferences:
        """References two documents share."""
        return await self._get(
            "/api/v1/citations/shared-references",
            work=work,
            limit=limit,
            other_work=other_work,
        )

    async def get_status(
        self,
    ) -> PublicStatusResponse:
        """Service status and data freshness."""
        return await self._get(
            "/api/v1/status",
        )

    async def get_text(
        self,
        celex: str,
        *,
        wording_date: str | None = None,
        address: str | None = None,
        sections: str | None = None,
        edition: Literal["adopted"] | None = None,
        language: str | None = None,
        version: str | None = None,
    ) -> TextResponse:
        """The wording of an act or one provision, on a date, in 24 languages."""
        return await self._get(
            "/api/v1/text",
            celex=celex,
            wording_date=wording_date,
            address=address,
            sections=sections,
            edition=edition,
            language=language,
            version=version,
        )

    async def get_transposition(
        self,
        celex: str,
        *,
        country: str | None = None,
    ) -> TranspositionResponse:
        """National laws that implement a directive."""
        return await self._get(
            "/api/v1/transposition",
            celex=celex,
            country=country,
        )

    async def get_vote(
        self,
        identifier: str,
    ) -> VoteResponse:
        """One Parliament vote and how each Member voted."""
        return await self._get(
            "/api/v1/votes/{identifier}",
            identifier=identifier,
        )

    async def list_changes(
        self,
        *,
        after: str | None = None,
        since: str | None = None,
        celex: str | None = None,
        subject_key: str | None = None,
        address: str | None = None,
        kind: Literal[
            "amendment_effect",
            "consolidated_version",
            "corrigendum",
            "procedure_milestone",
            "consultation_milestone",
        ]
        | None = None,
        limit: int | None = None,
    ) -> ChangeLogResponse:
        """Changes to major EU acts and every act someone watches."""
        return await self._get(
            "/api/v1/changes",
            after=after,
            since=since,
            celex=celex,
            subject_key=subject_key,
            address=address,
            kind=kind,
            limit=limit,
        )

    async def list_consultations(
        self,
        *,
        offset: int | None = None,
        limit: int | None = None,
    ) -> ConsultationsListResponse:
        """Consultations, newest first."""
        return await self._get(
            "/api/v1/consultations",
            offset=offset,
            limit=limit,
        )

    async def list_policy_files(
        self,
    ) -> PolicyFilesResponse:
        """Policy files by area."""
        return await self._get(
            "/api/v1/policy-files",
        )

    async def list_procedures(
        self,
        *,
        offset: int | None = None,
        limit: int | None = None,
    ) -> ProceduresListResponse:
        """Lawmaking procedures, newest first."""
        return await self._get(
            "/api/v1/procedures",
            offset=offset,
            limit=limit,
        )

    async def resolve(
        self,
        identifier: str,
    ) -> ResolveIdentifierResponse:
        """Turn a URL, CELEX, ECLI or name into a record."""
        return await self._get(
            "/api/v1/resolve",
            identifier=identifier,
        )

    async def search(
        self,
        query: str,
        *,
        limit: int | None = None,
        language: str | None = None,
        only: str | None = None,
        source: Literal["eu-publications", "council", "parliament", "commission", "national"]
        | None = None,
        jurisdiction: Literal["EU", "AT", "DE", "DK", "ES", "FI", "FR", "NL", "PL", "SE"]
        | None = None,
        include_historical: bool | None = None,
    ) -> SearchResponse:
        """Search EU law by meaning or exact words."""
        return await self._get(
            "/api/v1/search",
            query=query,
            limit=limit,
            language=language,
            only=only,
            source=source,
            jurisdiction=jurisdiction,
            include_historical=include_historical,
        )

    async def search_national(
        self,
        query: str,
        *,
        country: str | None = None,
        limit: int | None = None,
    ) -> NationalSearchResponse:
        """Search national laws."""
        return await self._get(
            "/api/v1/national/search",
            query=query,
            country=country,
            limit=limit,
        )

    async def search_people(
        self,
        query: str,
        *,
        limit: int | None = None,
    ) -> PeopleResponse:
        """Find Members, Commissioners and organisations."""
        return await self._get(
            "/api/v1/people",
            query=query,
            limit=limit,
        )

    async def search_votes(
        self,
        *,
        query: str | None = None,
        since: str | None = None,
        until: str | None = None,
        member: str | None = None,
        limit: int | None = None,
        offset: int | None = None,
        position: Literal["favor", "against", "abstention"] | None = None,
    ) -> VotesResponse:
        """Find Parliament votes."""
        return await self._get(
            "/api/v1/votes",
            query=query,
            since=since,
            until=until,
            member=member,
            limit=limit,
            offset=offset,
            position=position,
        )

    async def trace(
        self,
        *,
        amendment: str | None = None,
        report: str | None = None,
        number: int | None = None,
        celex: str | None = None,
        procedure: str | None = None,
        sections: str | None = None,
        offset: int | None = None,
        limit: int | None = None,
        lists_offset: int | None = None,
        records_offset: int | None = None,
        opinions_offset: int | None = None,
    ) -> TraceFromEitherEnd:
        """Follow an amendment into law, or a law back to its proposal."""
        return await self._get(
            "/api/v1/trace",
            amendment=amendment,
            report=report,
            number=number,
            celex=celex,
            procedure=procedure,
            sections=sections,
            offset=offset,
            limit=limit,
            lists_offset=lists_offset,
            records_offset=records_offset,
            opinions_offset=opinions_offset,
        )
