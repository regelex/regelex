/* eslint-disable */
/* AUTO-GENERATED from FastAPI OpenAPI schema (`regelex.server.app:app.openapi()`).
 * Do not edit by hand. Regenerate with: `mise run //apps/regelex:generate-api-types`.
 */

export interface paths {
    "/api/v1/act": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * What the Publications Office states about an act or a court document, as JSON.
         * @description What the Publications Office states about an act or a court document, as JSON.
         */
        get: operations["getAct"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/case": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Read one case before the EU courts: its state, documents, sittings and related cases.
         * @description Read one case before the EU courts: its state, documents, sittings and related cases.
         */
        get: operations["getCourtCase"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/cases": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Find cases before the EU courts by state, court, lodging date and the act concerned.
         * @description Find cases before the EU courts by state, court, lodging date and the act concerned.
         */
        get: operations["findCourtCases"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/changes": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List official EU legal and legislative changes with opaque cursor pagination.
         * @description List official EU legal and legislative changes with opaque cursor pagination.
         */
        get: operations["listChanges"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/citations/check": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Verify an EU legal citation against official wording, cautions, and a quote.
         * @description Verify an EU legal citation against official wording, cautions, and a quote.
         */
        get: operations["checkLegalCitation"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/citations/neighbors": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List source-stated document citations from or to a public document.
         * @description List source-stated document citations from or to a public document.
         */
        get: operations["getCitationNeighbors"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/citations/shared-references": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Compare two documents' outgoing references or rank other works by shared references.
         * @description Compare two documents' outgoing references or rank other works by shared references.
         */
        get: operations["getSharedCitationReferences"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/citations/shortest-path": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Follow one shortest path in the direction each citation states.
         * @description Follow one shortest path in the direction each citation states.
         */
        get: operations["getShortestCitationPath"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/commission-meeting": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Read one Commission meeting, its published participants, subject and minutes link.
         * @description Read one Commission meeting, its published participants, subject and minutes link.
         */
        get: operations["getCommissionMeeting"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/commission-meetings": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Find Commission meetings by organisation, published official name, date and subject.
         * @description Find Commission meetings by organisation, published official name, date and subject.
         */
        get: operations["findCommissionMeetings"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/compare": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * One provision's wording on two dates, each with the version that dates serve, or before and after one amending act's change to it, and the words removed and added.
         * @description One provision's wording on two dates, each with the version that dates serve, or before and after one amending act's change to it, and the words removed and added.
         */
        get: operations["compareText"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/consultation": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * What Have Your Say states about one of its initiatives, as JSON.
         * @description What Have Your Say states about one of its initiatives, as JSON.
         */
        get: operations["getConsultation"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/consultation-document": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Read a published Commission consultation document, whole or by article or page, with its source, publication stage and qualifications about the document structure.
         * @description Read a published Commission consultation document, whole or by article or page, with its source, publication stage and qualifications about the document structure.
         */
        get: operations["getConsultationDocument"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/consultation-response": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Read one named organisation’s published Have Your Say submission and attachments.
         * @description Read one named organisation’s published Have Your Say submission and attachments.
         */
        get: operations["getConsultationResponse"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/consultations": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Every Commission consultation held, newest first, each with its title as Have Your Say states it, as JSON.
         * @description Every Commission consultation held, newest first, each with its title as Have Your Say states it, as JSON.
         */
        get: operations["listConsultations"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/council-document": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * A document of the Council of the European Union (a working document, not law) as JSON: what the Council's documents site and the document's first page state, its LIMITE marking as printed, and its wording, whole or one unit, with the format it was read from.
         * @description A document of the Council of the European Union (a working document, not law) as JSON: what the Council's documents site and the document's first page state, its LIMITE marking as printed, and its wording, whole or one unit, with the format it was read from.
         */
        get: operations["getCouncilDocument"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/court-calendar": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Read the EU courts' hearings, Advocate General's opinions and judgments by day.
         * @description Read the EU courts' hearings, Advocate General's opinions and judgments by day.
         */
        get: operations["getCourtCalendar"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/export/changes.ndjson": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Stream changes to major EU acts and every watched act as NDJSON, page by page.
         * @description Stream changes to major EU acts and every watched act as NDJSON, page by page.
         */
        get: operations["exportChangesNdjson"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/export/national.ndjson": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Stream held national legislation metadata as NDJSON with delta and cursor sync.
         * @description Stream held national legislation metadata as NDJSON with delta and cursor sync.
         */
        get: operations["exportNationalNdjson"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/feedback": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Submit feedback or a document or feature request and receive a receipt.
         * @description Submit feedback or a document or feature request and receive a receipt.
         */
        post: operations["submitFeedback"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/feeds/acts/{celex}.{format_name}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Read observed legal changes for an act or article in Atom, RSS or JSON Feed format.
         * @description Read observed legal changes for an act or article in Atom, RSS or JSON Feed format.
         */
        get: operations["getActChangeFeed"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/feeds/consultations/{initiative_number}.{format_name}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Read published Commission milestones for a transport file in Atom, RSS or JSON.
         * @description Read published Commission milestones for a transport file in Atom, RSS or JSON.
         */
        get: operations["getConsultationFeed"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/links": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * The links between an act and other documents (acts, court rulings, notices), one direction at a time, as JSON; each names the document and what it is.
         * @description The links between an act and other documents (acts, court rulings, notices), one direction at a time, as JSON; each names the document and what it is.
         */
        get: operations["getActLinks"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/members/{person}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Identify a Member by European Parliament number and optionally expand their dated mandates, affiliations and procedure roles.
         * @description Identify a Member by European Parliament number and optionally expand their dated mandates, affiliations and procedure roles.
         */
        get: operations["getMember"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/members/{person}/procedures": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Read the procedures naming a Member, newest reference first, with the roles Parliament and its Legislative Observatory each state.
         * @description Read the procedures naming a Member, newest reference first, with the roles Parliament and its Legislative Observatory each state.
         */
        get: operations["getMemberProcedures"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/members/{person}/votes.csv": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Download a Member's recorded European Parliament roll-call votes as CSV.
         * @description Download a Member's recorded European Parliament roll-call votes as CSV.
         */
        get: operations["exportMemberVotesCsv"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/members/{person}/voting-summary": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Rolling plenary roll-call ballot totals and political-group alignment for a Member, counted from Parliament's published roll-call annexes.
         * @description Rolling plenary roll-call ballot totals and political-group alignment for a Member, counted from Parliament's published roll-call annexes.
         */
        get: operations["getMemberVotingSummary"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/national/coverage": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * EU-27 national legislation coverage: held official acts, units, publishers, licences, and notified national implementing measure counts by Member State.
         * @description EU-27 national legislation coverage: held official acts, units, publishers, licences, and notified national implementing measure counts by Member State.
         */
        get: operations["get_national_coverage"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/national/search": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Full-text search across held official national Member State legislation titles and provisions, optionally filtered to one EU Member State.
         * @description Full-text search across held official national Member State legislation titles and provisions, optionally filtered to one EU Member State.
         */
        get: operations["search_national_law"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/national/text": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Official metadata, table of contents, and provision text for one held national act, looked up by jurisdiction and native act identifier or ELI.
         * @description Official metadata, table of contents, and provision text for one held national act, looked up by jurisdiction and native act identifier or ELI.
         */
        get: operations["get_national_act_text"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/organisation": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * What the EU Transparency Register, the Commission's lists of meetings and Have Your Say state about one organisation, by its register number or name, as JSON.
         * @description What the EU Transparency Register, the Commission's lists of meetings and Have Your Say state about one organisation, by its register number or name, as JSON.
         */
        get: operations["getOrganisation"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/parliament-debate": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * A European Parliament plenary debate transcript, its recorded speeches and available language editions.
         * @description A European Parliament plenary debate transcript, its recorded speeches and available language editions.
         */
        get: operations["getParliamentDebate"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/parliament-document": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * A European Parliament document of a procedure (a report, text adopted, opinion, provisional agreement or list of plenary amendments) as JSON: what its record states and its wording, whole or one unit, with the format it was read from.
         * @description A European Parliament document of a procedure (a report, text adopted, opinion, provisional agreement or list of plenary amendments) as JSON: what its record states and its wording, whole or one unit, with the format it was read from.
         */
        get: operations["getParliamentDocument"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/people": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Members of the European Parliament, Commissioners and organisations by name, with what each source states they did, as JSON.
         * @description Members of the European Parliament, Commissioners and organisations by name, with what each source states they did, as JSON.
         */
        get: operations["searchPeople"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/policy-file": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * One policy file's records, dated events (by kind), Parliament's votes and who works on it, planned steps and sources, as JSON.
         * @description One policy file's records, dated events (by kind), Parliament's votes and who works on it, planned steps and sources, as JSON.
         */
        get: operations["getPolicyFile"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/policy-files": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Every policy file by area, each with its latest dated event and the records it groups, as JSON.
         * @description Every policy file by area, each with its latest dated event and the records it groups, as JSON.
         */
        get: operations["listPolicyFiles"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/procedure": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * What the sources state about an EU procedure, as JSON.
         * @description What the sources state about an EU procedure, as JSON.
         */
        get: operations["getProcedure"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/procedures": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Every EU decision-making procedure held, newest reference first, each with its title as the European Parliament states it, as JSON.
         * @description Every EU decision-making procedure held, newest reference first, each with its title as the European Parliament states it, as JSON.
         */
        get: operations["listProcedures"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/relations": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * The links Regelex holds from and to one act, procedure, European Parliament document, vote, consultation, publication, Commission or Council document, or Publications Office record, as JSON: each link's kind, the other end, who states it and where, and whether it is stated or unavailable. One kind is Regelex's own reading and says so, with its method and its measured error rate: which amendment of a text adopted a tabled amendment is, by the printed number alone.
         * @description The links Regelex holds from and to one act, procedure, European Parliament document, vote, consultation, publication, Commission or Council document, or Publications Office record, as JSON: each link's kind, the other end, who states it and where, and whether it is stated or unavailable. One kind is Regelex's own reading and says so, with its method and its measured error rate: which amendment of a text adopted a tabled amendment is, by the printed number alone.
         */
        get: operations["getRelations"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/resolve": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Resolve an EU legal URL, CELEX number, ECLI, procedure ref, or short name.
         * @description Resolve an EU legal URL, CELEX number, ECLI, procedure ref, or short name.
         */
        get: operations["resolveLegalIdentifier"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/search": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Search results as JSON.
         * @description Search results as JSON.
         */
        get: operations["searchRecords"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/status": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Inspect live API status, EU hosting facts, and corpus freshness across EU and national sources.
         * @description Inspect live API status, EU hosting facts, and corpus freshness across EU and national sources.
         */
        get: operations["getPublicStatus"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/text": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * An act's wording as JSON, whole or one unit, with which version it is and what it may be missing; a court document's as held now. Optional structured JSON or Markdown.
         * @description An act's wording as JSON, whole or one unit, with which version it is and what it may be missing; a court document's as held now. Optional structured JSON or Markdown.
         */
        get: operations["getText"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/trace": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * From one amendment tabled for a plenary vote of the European Parliament, forward through what the sources state, as JSON: who tabled it, each vote on it and its result, the roll call, the report it amends, the texts adopted with their dates, the procedure, the final act and the changes it makes to other acts. Or from an adopted act or a procedure, back: the procedure and its final act, the texts adopted, the report each adopts, the lists of amendments tabled to it and each line of the results of votes under its agenda items, with the amendment it is a vote on where the records state it; then the committee's draft report with the lists of amendments tabled to it in committee, and the opinions committees gave. The records section follows source statements to consultations, their respondents, Council documents and later acts. A step no source states is listed as unavailable with its reason. One step is Regelex's own reading and says so, with its method and its measured error rate: which amendment of a text adopted a tabled amendment is, by the printed number alone.
         * @description From one amendment tabled for a plenary vote of the European Parliament, forward through what the sources state, as JSON: who tabled it, each vote on it and its result, the roll call, the report it amends, the texts adopted with their dates, the procedure, the final act and the changes it makes to other acts. Or from an adopted act or a procedure, back: the procedure and its final act, the texts adopted, the report each adopts, the lists of amendments tabled to it and each line of the results of votes under its agenda items, with the amendment it is a vote on where the records state it; then the committee's draft report with the lists of amendments tabled to it in committee, and the opinions committees gave. The records section follows source statements to consultations, their respondents, Council documents and later acts. A step no source states is listed as unavailable with its reason. One step is Regelex's own reading and says so, with its method and its measured error rate: which amendment of a text adopted a tabled amendment is, by the printed number alone.
         */
        get: operations["traceRelationships"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/transposition": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * EU-27 national implementing measures notified for a directive or other EU act, grouped by Member State with coverage counts and qualification.
         * @description EU-27 national implementing measures notified for a directive or other EU act, grouped by Member State with coverage counts and qualification.
         */
        get: operations["getNationalTransposition"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/votes": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Find European Parliament votes by title, date or voting member.
         * @description Find European Parliament votes by title, date or voting member.
         */
        get: operations["searchVotes"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/votes/{identifier}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * A Parliament vote and how each member voted.
         * @description A Parliament vote and how each member voted.
         */
        get: operations["getVote"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
}
export type webhooks = Record<string, never>;
export interface components {
    schemas: {
        /**
         * ActChanged
         * @description An act the final act's record states it changes, with how many places in it.
         */
        ActChanged: {
            /**
             * Act
             * @description The act changed, by its CELEX number.
             */
            act: string;
            /**
             * Changed By
             * @description The final act that changes it, by its CELEX number.
             */
            changed_by: string;
            /**
             * Places Changed
             * @description How many places in it the record states a change at, as the relations answer counts its links: a place several changes state once, and the act itself once where a change states no place.
             */
            places_changed: number;
        };
        /**
         * ActChangeFeed
         * @description Latest act changes first; supply next_after to read subsequent observations in order.
         */
        ActChangeFeed: {
            /**
             * Description
             * @description Scope note stating when observation history begins.
             */
            description: string;
            /**
             * Feed Url
             * @description Canonical URL of this feed.
             */
            feed_url: string;
            /**
             * Home Page Url
             * @description Regelex reading page URL for the act or provision.
             */
            home_page_url: string;
            /**
             * Items
             * @description Recorded changes for the requested act or provision.
             */
            items: components["schemas"]["ActChangeFeedItem"][];
            /**
             * Next After
             * @description Opaque cursor to pass as after to poll only subsequent observations.
             */
            next_after: string | null;
            /**
             * Title
             * @description Human-readable feed title naming the act and optional provision.
             */
            title: string;
            /**
             * Version
             * @description JSON Feed specification version URL.
             */
            version: string;
        };
        /**
         * ActChangeFeedExtension
         * @description Regelex structured metadata attached to each JSON Feed 1.1 act change item.
         */
        ActChangeFeedExtension: {
            /**
             * Address
             * @default null
             */
            address?: string | null;
            /**
             * Cause Key
             * @default null
             */
            cause_key?: string | null;
            /**
             * Event Date
             * @default null
             */
            event_date?: string | null;
            evidence: components["schemas"]["ChangeLogEvidence"];
            /**
             * Kind
             * @enum {string}
             */
            kind: "amendment_effect" | "consolidated_version" | "corrigendum" | "procedure_milestone" | "consultation_milestone";
            /** Not Yet In Consolidated Text */
            not_yet_in_consolidated_text: boolean;
            /** Subject Key */
            subject_key: string;
        };
        /**
         * ActChangeFeedItem
         * @description One JSON Feed 1.1 item representing a recorded change to an act or provision.
         */
        ActChangeFeedItem: {
            /** @description Structured legal change metadata for programmatic consumers. */
            _regelex: components["schemas"]["ActChangeFeedExtension"];
            /**
             * Content Text
             * @description Factual summary with the Regelex observation date.
             */
            content_text: string;
            /**
             * Date Published
             * @description UTC timestamp when Regelex first observed this change.
             */
            date_published: string;
            /**
             * Id
             * @description Stable deterministic event identifier.
             */
            id: string;
            /**
             * Title
             * @description Factual one-line summary of the change.
             */
            title: string;
            /**
             * Url
             * @description Official source URL for this change.
             */
            url: string;
        };
        /** ActConcernedByCase */
        ActConcernedByCase: {
            /** Celex */
            celex: string;
            /** Name */
            name: string | null;
            /** Page */
            page: string | null;
            /** Relation */
            relation: string;
        };
        /** ActProcedureReference */
        ActProcedureReference: {
            /** Held */
            held: boolean;
            /** Procedure */
            procedure: string;
            /** Stated As */
            stated_as: components["schemas"]["ProcedureReferenceStatement"][];
        };
        /** ActProcedureReferences */
        ActProcedureReferences: {
            /**
             * Flags
             * @description Qualifications and uncertainty that must accompany this information.
             */
            flags: components["schemas"]["ReadingFlag"][];
            /**
             * Other Records
             * @default null
             */
            other_records?: number | null;
            /**
             * Reads
             * @default null
             */
            reads?: string | null;
            /** Stated On The Act */
            stated_on_the_act: components["schemas"]["ActProcedureReference"][];
        };
        /**
         * ActRecordResponse
         * @description Legal-document record. Act-only sections are absent on standalone publications.
         *
         *     A requested compact view names its omissions in sections. Unknown publication can
         *     return only identification and availability; it does not establish nonexistence.
         */
        ActRecordResponse: {
            /**
             * @description Stated application dates, timing passages and qualifications.
             * @default null
             */
            applicability?: components["schemas"]["DocumentApplicability"] | null;
            /** @default null */
            availability?: components["schemas"]["DocumentAvailability"] | null;
            /**
             * Class
             * @default null
             */
            class?: string | null;
            /** @default null */
            court?: components["schemas"]["CourtRecord"] | null;
            /** @default null */
            deleted?: components["schemas"]["SourceDeletion"] | null;
            /**
             * Embargo Until
             * @default null
             */
            embargo_until?: string | null;
            /** @default null */
            english?: components["schemas"]["EnglishEdition"] | null;
            /** @default null */
            freshness?: components["schemas"]["ReadingFreshness"] | null;
            /** @default null */
            inbound?: components["schemas"]["InboundDocumentLinks"] | null;
            /** @default null */
            languages_and_formats?: components["schemas"]["LanguagesAndFormats"] | null;
            /**
             * Name
             * @description An act's name, as Regelex's pages show it: its designation from its title when that holds the act's number ('Regulation (EU) 2024/1689'), else its CELEX, never a phrase that names no act ('Commission Decision'); a consolidated version's, its act's and its date ('Regulation (EU) 2016/679, consolidated version of 2016-05-04'); then the first name of the short title the Publications Office states, as stated ('Regulation (EU) 2016/679 (gdpr)'). Absent for a document that is not an act.
             * @default null
             */
            name?: string | null;
            /**
             * Not Yet In Force
             * @default null
             */
            not_yet_in_force?: boolean | null;
            /**
             * On
             * @description Reading date, today by default; not a per-provision application date.
             */
            on: string;
            /**
             * Outbound
             * @default null
             */
            outbound?: {
                [key: string]: components["schemas"]["DocumentLinkGroup"];
            } | null;
            /** @default null */
            procedures?: components["schemas"]["ActProcedureReferences"] | null;
            /**
             * Quality
             * @default null
             */
            quality?: components["schemas"]["SourceQualityIssue"][] | null;
            /**
             * @description Authoritative legal-status, date-clock and unconsolidated-change summary.
             * @default null
             */
            reading_status?: components["schemas"]["ReadingStatusSummary"] | null;
            /**
             * Requested
             * @description Requested legal document identifier, normalized to its canonical spelling.
             */
            requested: string;
            /** @default null */
            sections?: components["schemas"]["ReadingSections"] | null;
            /** @default null */
            short_title?: components["schemas"]["DocumentShortTitle"] | null;
            /**
             * Stated Only In Axioms
             * @default null
             */
            stated_only_in_axioms?: {
                [key: string]: components["schemas"]["SourceAnnotation"][];
            } | null;
            /**
             * @description Published wording version and potentially missing changes.
             * @default null
             */
            text?: components["schemas"]["ActTextStatus"] | null;
            /** @default null */
            title?: components["schemas"]["DocumentTitle"] | null;
            /**
             * @description Stated legal status and end dates; absent for standalone publications.
             * @default null
             */
            validity?: components["schemas"]["DocumentValidity"] | null;
            /** @default null */
            versions?: components["schemas"]["DocumentVersions"] | null;
            /** @default null */
            what?: components["schemas"]["DocumentKind"] | null;
            /** @default null */
            wording?: components["schemas"]["StandaloneWordingStatus"] | null;
            work: components["schemas"]["WorkResolution"];
        };
        /** ActTextStatus */
        ActTextStatus: {
            /** @default null */
            act?: components["schemas"]["UnderlyingAct"] | null;
            /**
             * Amended Amenders
             * @default null
             */
            amended_amenders?: string[] | null;
            /**
             * Applies Later
             * @default null
             */
            applies_later?: components["schemas"]["LaterApplication"][] | null;
            /**
             * Class
             * @description Whether this information is official, derived by Regelex, or unavailable.
             */
            class: string;
            /**
             * Corrigenda
             * @default null
             */
            corrigenda?: components["schemas"]["WordingCorrection"][] | null;
            /**
             * Corrigenda Of Amenders
             * @default null
             */
            corrigenda_of_amenders?: components["schemas"]["WordingCorrection"][] | null;
            /**
             * Effects
             * @default null
             */
            effects?: components["schemas"]["WordingEffect"][] | null;
            /**
             * Flags
             * @description Qualifications and uncertainty that must accompany this information.
             */
            flags: components["schemas"]["ReadingFlag"][];
            /**
             * Not Established
             * @default null
             */
            not_established?: number | null;
            /**
             * Role Not Classified
             * @default null
             */
            role_not_classified?: number | null;
            served: components["schemas"]["ServedVersion"];
            /**
             * Unconsolidated
             * @default null
             */
            unconsolidated?: number | null;
        };
        /** AdoptedText */
        AdoptedText: {
            /** Document */
            document: string;
            /** Stated By */
            stated_by: string;
        };
        /** AdvisoryCommitteeDocumentLinkEnd */
        AdvisoryCommitteeDocumentLinkEnd: {
            /**
             * Advisory Body Document
             * @description The European Economic and Social Committee's or the European Committee of the Regions' number of the document, written as the committee writes it now: EESC 1987-00182.
             */
            advisory_body_document: string;
            /**
             * Is
             * @description What this end of the link is, in words.
             */
            is: string;
            /**
             * Title
             * @description The English title or published name of this end where Regelex holds a record stating one; omitted when none is held.
             * @default null
             */
            title?: string | null;
        };
        /** AmendmentAuthor */
        AmendmentAuthor: {
            /**
             * Members
             * @default null
             */
            members?: string | null;
            /**
             * On Behalf Of
             * @default null
             */
            on_behalf_of?: string | null;
        };
        /** AmendmentColumn */
        AmendmentColumn: {
            /** Heading */
            heading: string | null;
            /** Paragraphs */
            paragraphs: components["schemas"]["AmendmentTextRun"][][];
        };
        /** AmendmentDocument */
        AmendmentDocument: {
            /**
             * Amendments
             * @default null
             */
            amendments?: number | null;
            /**
             * Date
             * @default null
             */
            date?: string | null;
            /** Document */
            document: string;
            /**
             * File
             * @default null
             */
            file?: string | null;
            /** Link */
            link: string;
            /**
             * Marked Reads
             * @default null
             */
            marked_reads?: string | null;
            /**
             * Numbers
             * @default null
             */
            numbers?: number[] | null;
            /**
             * Other Files
             * @default null
             */
            other_files?: string[] | null;
            /**
             * Proposes Changing
             * @default null
             */
            proposes_changing?: string | null;
            /**
             * Rapporteur Named
             * @default null
             */
            rapporteur_named?: string | null;
            /**
             * Rapporteur Named Reads
             * @default null
             */
            rapporteur_named_reads?: string | null;
            /**
             * Read
             * @default null
             */
            read?: boolean | null;
            /**
             * Read On
             * @default null
             */
            read_on?: string | null;
            /**
             * Reads
             * @default null
             */
            reads?: string | null;
            /**
             * Standing
             * @default null
             */
            standing?: string | null;
            /** Stated By */
            stated_by: string;
            /**
             * Title
             * @default null
             */
            title?: string | null;
            /**
             * Type
             * @default null
             */
            type?: string | null;
            /**
             * Type Label
             * @default null
             */
            type_label?: string | null;
        };
        /** AmendmentInListLinkEnd */
        AmendmentInListLinkEnd: {
            /** Amendment */
            amendment: number;
            /**
             * Is
             * @description What this end of the link is, in words.
             */
            is: string;
            /** List */
            list: string;
            /**
             * Title
             * @description The English title or published name of this end where Regelex holds a record stating one; omitted when none is held.
             * @default null
             */
            title?: string | null;
        };
        /**
         * AmendmentOfTextAdoptedStep
         * @description Which amendment of a text adopted a tabled amendment is. No source states it, so this
         *     step is never `stated`: it is Regelex's reading, made by the printed number alone (the
         *     text adopted prints "Amendment 3", and amendment 3 to the report it was adopted on is
         *     read as that amendment), with the method and the measured error rate; or it is
         *     unavailable, with the reason. One step for each text adopted. Walking forward from one
         *     amendment it is about that amendment; walking back it counts the amendments read.
         */
        AmendmentOfTextAdoptedStep: {
            /**
             * Amendment Number
             * @description Walking forward, the number the tabled amendment and the amendment the text adopted prints share; null walking back and when unavailable.
             */
            amendment_number: number | null;
            /**
             * Amendments Read
             * @description Walking back, how many amendments the text adopted prints are read as amendments to its report; null walking forward and when unavailable.
             */
            amendments_read: number | null;
            /**
             * Error Rate
             * @description The share of such readings found wrong in a checked sample, with how and when it was measured; null when unavailable.
             */
            error_rate: string | null;
            /**
             * How
             * @description `our reading`: Regelex worked it out by the printed number; no source states it and the wording is not compared. `unavailable`: the number does not settle it, and `reason` says why: no numbered amendment was read in the text adopted, or none under this number alone; the line under its title names no one report; or the number may name more than one amendment to the report. The relations answer gives the same for the same amendment. The votes on the amendment are steps of their own and do not change this one.
             * @enum {string}
             */
            how: "our reading" | "unavailable";
            /**
             * Method
             * @description How Regelex worked the reading out; null when unavailable.
             */
            method: string | null;
            /**
             * @description The text adopted; null when none is reached. A compact answer gives a value once: where an earlier step of the answer holds the same in this field, the field is left out here and `sections.same_as` names it with that step's field (`steps.7.reached` with `steps.3.reached`, steps counted from 0).
             * @default null
             */
            reached?: components["schemas"]["ParliamentDocumentLinkEnd"] | null;
            /** @description Walking back, how each of those readings is asked for, one link at a time; null walking forward and when unavailable. */
            readings: components["schemas"]["HowReadingsAreAskedFor"] | null;
            /**
             * Reason
             * @description Why it is unavailable; null for a reading. A compact answer gives a value once: where an earlier step of the answer holds the same in this field, the field is left out here and `sections.same_as` names it with that step's field (`steps.7.reached` with `steps.3.reached`, steps counted from 0).
             * @default null
             */
            reason?: string | null;
            /**
             * Statement
             * @description What the step says, in plain words.
             */
            statement: string;
            /**
             * Statements
             * @description What the step rests on: the heading the text adopted prints, as Regelex's reading; or, when unavailable, the record's statement that says why. Empty when it rests on none. A compact answer gives a value once: where an earlier step of the answer holds the same in this field, the field is left out here and `sections.same_as` names it with that step's field (`steps.7.reached` with `steps.3.reached`, steps counted from 0).
             */
            statements?: (components["schemas"]["StatementOfReadingOfRegelex"] | components["schemas"]["TraceStatement"])[];
            /**
             * Step
             * @constant
             */
            step: "amendment of the text adopted";
        };
        /**
         * AmendmentRangeLinkEnd
         * @description A range of amendments as stated, never counted out into each amendment.
         */
        AmendmentRangeLinkEnd: {
            /** Amended Document */
            amended_document: string;
            /** First Amendment */
            first_amendment: number;
            /**
             * Is
             * @description What this end of the link is, in words.
             */
            is: string;
            /** Last Amendment */
            last_amendment: number;
            /**
             * Title
             * @description The English title or published name of this end where Regelex holds a record stating one; omitted when none is held.
             * @default null
             */
            title?: string | null;
        };
        /** AmendmentsPage */
        AmendmentsPage: {
            /** Documents */
            documents: string[];
            /** Limit */
            limit: number | null;
            /** Next Offset */
            next_offset: number | null;
            /** Offset */
            offset: number;
            /** Passage */
            passage: string | null;
            /** Tabled By */
            tabled_by: string | null;
            /** Total */
            total: number;
        };
        /** AmendmentTextRun */
        AmendmentTextRun: {
            /**
             * Bold Italic
             * @default null
             */
            bold_italic?: boolean | null;
            /** Text */
            text: string;
        };
        /**
         * AmendmentVotedOn
         * @description What one line reached by walking back prints as its amendment number, and, only where
         *     the records join the line to it, the amendment that names: one amendment, with how the
         *     trace from it is asked for, or a range as the line states it. Where Parliament's record
         *     names several documents for the line's agenda item, no record states which of them the
         *     number is to: only `number_as_printed` is set, and no amendment of this document is
         *     named. Where the lines that print one number under the agenda item state different
         *     authors, the number may be printed for more than one amendment and no record states
         *     which the line's is: only `amended_document` and `number_as_printed` are set, and no
         *     amendment or range is named.
         */
        AmendmentVotedOn: {
            /**
             * Amended Document
             * @description The document the line's amendment number is to. Null where the records do not join the line to one document.
             */
            amended_document: string | null;
            /**
             * Amendment
             * @description The amendment's id, as a vote's `documents` give it. Null for a range, and where the records do not join the line to one document or to one amendment of it.
             */
            amendment: string | null;
            /**
             * Corresponding Part
             * @description Set when the line's part prints the mark of a "corresponding part", as printed (CP1): the line states a vote on that part of the amendment named. Where the decision under the line's voting number names the whole amendment instead, the vote step says the two records differ.
             */
            corresponding_part: string | null;
            /**
             * Number
             * @description The amendment's number, when the line's part is one number. Null for a range, and where the records do not join the line to one document or to one amendment of it.
             */
            number: number | null;
            /**
             * Number As Printed
             * @description The part of the line's amendment number this step is about, exactly as the line prints it (334D, 13-25). Alone or with `amended_document` only, it names no amendment.
             */
            number_as_printed: string | null;
            /**
             * Numbers Decision Names
             * @description Of a range: the numbers from its first to its last of the amendments to the document that the decision published under the line's voting number names by their ids, each a stated vote on that amendment. The decision is the whole line's: amendments it names outside this range are under the line's other parts. Null for one amendment, and where no decision is joined to the line. Any number can be asked for with `report` and `number`.
             */
            numbers_decision_names: number[] | null;
            /** @description Set when the line's part is a range and the records join the line to that range of amendments to the document: the vote is on the range, which the line does not list. */
            stated_range: components["schemas"]["StatedRangeOfAmendments"] | null;
            /** @description How the trace from the amendment is asked for. Null for a range, and where the records do not join the line to one document or to one amendment of it. */
            trace: components["schemas"]["HowTraceFromAmendmentIsAsked"] | null;
        };
        /** AnnotatedSourceValue */
        AnnotatedSourceValue: {
            /**
             * Datatype
             * @default null
             */
            datatype?: string | null;
            /** Kind */
            kind: string;
            /** Lang */
            lang: string | null;
            /** Value */
            value: string;
        };
        /**
         * ApiError
         * @description An unsuccessful request. Optional outcome/context fields explain what to try next.
         */
        ApiError: {
            /**
             * Api
             * @default null
             */
            api?: string | null;
            /** @default null */
            availability?: components["schemas"]["DocumentAvailability"] | null;
            /**
             * Code
             * @description Machine-readable code. If an outcome is present, code equals outcome.
             */
            code: string;
            /**
             * Error
             * @description Human-readable explanation.
             */
            error: string;
            /**
             * @description Feedback destinations; omitted by the network rate limiter.
             * @default null
             */
            feedback?: components["schemas"]["FeedbackHelp"] | null;
            /**
             * Matches
             * @description What the request may have meant: the organisations a name matches, or the documents a Commission number names where no held link names it.
             * @default null
             */
            matches?: (components["schemas"]["RegisteredOrganisation"] | components["schemas"]["DocumentByCelexLinkEnd"] | components["schemas"]["WorkAddressLinkEnd"])[] | null;
            /**
             * Nearby
             * @description Suggested passage addresses or related procedure references.
             * @default null
             */
            nearby?: string[] | null;
            /**
             * Outcome
             * @description Machine-readable named outcome, if any.
             * @default null
             */
            outcome?: string | null;
            /**
             * Reference
             * @default null
             */
            reference?: string | null;
            /** @default null */
            tool?: components["schemas"]["SuggestedTool"] | null;
            /**
             * Url
             * @default null
             */
            url?: string | null;
            /**
             * Version
             * @default null
             */
            version?: string | null;
        };
        /** AppealRuling */
        AppealRuling: {
            case_numbers: components["schemas"]["CourtCaseNumbers"];
            /** Date */
            date: string | null;
            /** Reads */
            reads: string;
            ruling: components["schemas"]["UnderlyingAct"];
            /** Words */
            words: string;
        };
        /**
         * ApplicationAmendmentNotice
         * @description An amending or deferring act relevant to application timing.
         */
        ApplicationAmendmentNotice: {
            /** Celex */
            celex: string;
            /**
             * Label
             * @description Official human designation from the act's English title (for example 'Regulation (EU) 2026/471') when held locally; null when only CELEX is known.
             * @default null
             */
            label?: string | null;
            /** Reads */
            reads: string;
            /**
             * Status
             * @enum {string}
             */
            status: "unconsolidated" | "consolidated" | "not_established" | "later" | "validity_statement";
            /** Touches Application Article */
            touches_application_article: boolean;
            /** Url */
            url: string;
        };
        /**
         * ApplicationArticleReference
         * @description An application, entry-into-force, or transitional article in the served wording.
         */
        ApplicationArticleReference: {
            /** Address */
            address: string;
            /**
             * Heading
             * @default null
             */
            heading?: string | null;
            /**
             * Kind
             * @enum {string}
             */
            kind: "application" | "transitional";
            /** Name */
            name: string;
            /**
             * Text
             * @description Full verbatim public text of the article; omitted in compact answers unless the `application` section is requested.
             * @default null
             */
            text?: string | null;
            /** Url */
            url: string;
        };
        /** ApplicationProvision */
        ApplicationProvision: {
            /**
             * Act As Adopted Reads
             * @default null
             */
            act_as_adopted_reads?: string | null;
            /** Address For Act Text */
            address_for_act_text: string;
            /** Changed Since Adopted */
            changed_since_adopted: boolean;
            /** Changes */
            changes: components["schemas"]["ProvisionChange"][];
            /**
             * Class
             * @description Whether this information is official, derived by Regelex, or unavailable.
             */
            class: string;
            /**
             * Consolidated Version Read
             * @default null
             */
            consolidated_version_read?: string | null;
            /**
             * Current Wording In Consolidated Version
             * @default null
             */
            current_wording_in_consolidated_version?: string | null;
            /**
             * Flags
             * @default null
             */
            flags?: components["schemas"]["ReadingFlag"][] | null;
            /** Pointed To From Stated Dates */
            pointed_to_from_stated_dates: components["schemas"]["DatePointingToProvision"][];
            /** Provision */
            provision: string;
            /**
             * Reads
             * @default null
             */
            reads?: string | null;
            /**
             * Wording In Act As Adopted
             * @default null
             */
            wording_in_act_as_adopted?: string | null;
            /**
             * Wording Not Repeated
             * @default null
             */
            wording_not_repeated?: string | null;
        };
        /** ApplicationStage */
        ApplicationStage: {
            /**
             * Comment Not Read
             * @default null
             */
            comment_not_read?: string[] | null;
            /** Comment Points To */
            comment_points_to: components["schemas"]["ArticleReference"][];
            /** Comments */
            comments: string[];
            /** Comments In Words */
            comments_in_words: string[];
            /** Date */
            date: string | null;
            /**
             * Flags
             * @default null
             */
            flags?: components["schemas"]["ReadingFlag"][] | null;
            /** Partial */
            partial: boolean;
            /**
             * Pointers Not Read
             * @default null
             */
            pointers_not_read?: components["schemas"]["UnreadApplicationPointer"][] | null;
            /** Provisional */
            provisional: boolean;
            /**
             * Provisions This Date Points To
             * @default null
             */
            provisions_this_date_points_to?: string[] | null;
            /**
             * Stated
             * @default null
             */
            stated?: string | null;
        };
        /** ArticleReference */
        ArticleReference: {
            /** Article */
            article: string;
            /** Parts */
            parts: string[];
            /** Stated */
            stated: string;
        };
        /**
         * AskedCommissionDocument
         * @description A Commission document number asked for: its links are those stated with the number.
         */
        AskedCommissionDocument: {
            /** Commission Document */
            commission_document: string;
            /**
             * Documents
             * @description Each document Regelex holds whose record states this number as its own address (its parts and corrections too), its links asked by its own name; empty where none is read so, not that none exists; null for a C number, whose are not read.
             */
            documents: (components["schemas"]["DocumentByCelexLinkEnd"] | components["schemas"]["WorkAddressLinkEnd"])[] | null;
            /**
             * Is
             * @description What this end of the link is, in words.
             */
            is: string;
            /**
             * Title
             * @description The English title or published name of this end where Regelex holds a record stating one; omitted when none is held.
             * @default null
             */
            title?: string | null;
        };
        /**
         * AskedDocumentByCelex
         * @description A document asked for by a CELEX number, named as its links name it.
         */
        AskedDocumentByCelex: {
            /**
             * Api
             * @description Its record as JSON, null where none is held.
             */
            api: string | null;
            /** Celex */
            celex: string;
            /**
             * Celex Requested
             * @description Requested CELEX number, normalized to its canonical spelling, where the document is named by another (`celex`); null where it is named by this one.
             */
            celex_requested: string | null;
            /**
             * Is
             * @description What this end of the link is, in words.
             */
            is: string;
            /**
             * Page
             * @description Its record page, null where none is held.
             */
            page: string | null;
            /**
             * Title
             * @description The English title or published name of this end where Regelex holds a record stating one; omitted when none is held.
             * @default null
             */
            title?: string | null;
            /** @description The MCP tool and arguments that read its record, null where none is held. */
            tool: components["schemas"]["SuggestedTool"] | null;
            /**
             * Work Address
             * @description The Publications Office's address of the work where Regelex holds no record of it; ask this answer for its links with `work_address`. Null elsewhere, among them wherever the number opens a record.
             */
            work_address: string | null;
        };
        /** AvailabilityCode */
        AvailabilityCode: {
            /** Code */
            code: string;
            /** Label */
            label: string | null;
            /**
             * Tag
             * @description Two-letter ISO 639-1 tag when this label names a language (e.g. en, fr).
             * @default null
             */
            tag?: string | null;
        };
        /** ChangeLocationItem */
        ChangeLocationItem: {
            /** Code */
            code: string | null;
            /**
             * Label
             * @default null
             */
            label?: string | null;
            /** Name */
            name: string | null;
            /** Text */
            text: string;
        };
        /**
         * ChangeLogEventItem
         * @description One deterministic, append-only change event observed across official EU records.
         */
        ChangeLogEventItem: {
            /**
             * Address
             * @description Affected provision address (for example art_6 or art_17.par_1), when stated.
             * @default null
             */
            address?: string | null;
            /**
             * Cause Key
             * @description Amending act CELEX, corrigendum CELEX, consolidated version or milestone key.
             * @default null
             */
            cause_key?: string | null;
            /**
             * Event Date
             * @description Date stated by the official source (YYYY-MM-DD), when stated.
             * @default null
             */
            event_date?: string | null;
            /**
             * Event Date Label
             * @description The stated role of event_date, such as document date or start of validity; never a provision application date.
             */
            event_date_label: string;
            /**
             * Event Id
             * @description Deterministic identifier derived from the subject, kind and cause and, for an amendment, the action and place the official record states; the same statement keeps its identifier whichever wording is served. A change whose address changes is listed again later with the same identifier: keep the latest.
             */
            event_id: string;
            /** @description Official source URL, institution and stated metadata for this event. */
            evidence: components["schemas"]["ChangeLogEvidence"];
            /**
             * Kind
             * @description Category of official legal or legislative change.
             * @enum {string}
             */
            kind: "amendment_effect" | "consolidated_version" | "corrigendum" | "procedure_milestone" | "consultation_milestone";
            /**
             * Not Yet In Consolidated Text
             * @description True when an amendment or corrigendum is not yet merged into the consolidated wording.
             */
            not_yet_in_consolidated_text: boolean;
            /**
             * Observed At
             * @description UTC timestamp when Regelex first observed this change.
             */
            observed_at: string;
            /**
             * Recorded At
             * @description UTC timestamp when this event was written to Regelex's change log; since selects events by it.
             */
            recorded_at: string;
            /**
             * Subject Key
             * @description Affected CELEX number, procedure key or consultation initiative number.
             */
            subject_key: string;
            /**
             * Subject Kind
             * @description Kind of EU record affected by the change.
             * @enum {string}
             */
            subject_kind: "act" | "procedure" | "consultation";
            /**
             * Summary
             * @description Factual one-line summary built strictly from official source fields.
             */
            summary: string;
        };
        /**
         * ChangeLogEvidence
         * @description Official provenance and source-stated metadata supporting a change log event.
         */
        ChangeLogEvidence: {
            /**
             * Action
             * @description Source-stated change action in words (for example replaces, adds, deletes).
             * @default null
             */
            action?: string | null;
            /**
             * Consolidated Acts
             * @description CELEX numbers of amending acts stated as included in a consolidated version.
             * @default null
             */
            consolidated_acts?: string[] | null;
            /**
             * Current Reference
             * @description Identifier of the resulting or causing record, when stated.
             * @default null
             */
            current_reference?: string | null;
            /**
             * Document Date
             * @description Document date stated on the causing record (YYYY-MM-DD), when available.
             * @default null
             */
            document_date?: string | null;
            /**
             * Effect Start Date
             * @description Stated start of validity for a wording change (YYYY-MM-DD), not when each provision applies.
             * @default null
             */
            effect_start_date?: string | null;
            /**
             * Place Stated
             * @description Location stated by the official source before provision resolution.
             * @default null
             */
            place_stated?: string | null;
            /**
             * Previous Reference
             * @description Identifier of the earlier record or base act, when stated.
             * @default null
             */
            previous_reference?: string | null;
            /**
             * Source System
             * @description Official publishing institution or system.
             */
            source_system: string;
            /**
             * Source Url
             * @description Official source URL for this recorded change.
             */
            source_url: string;
            /**
             * Stated Date
             * @description Primary date stated by the official source (YYYY-MM-DD), when available.
             * @default null
             */
            stated_date?: string | null;
        };
        /**
         * ChangeLogResponse
         * @description Cursor-paginated list of official EU legal and legislative changes.
         */
        ChangeLogResponse: {
            /**
             * Class
             * @description Classification of how this answer was built from official records.
             * @constant
             */
            class: "derived";
            /**
             * Has More
             * @description True when additional matching events follow this page.
             */
            has_more: boolean;
            /**
             * Items
             * @description Change events ordered by monotonic observation sequence.
             */
            items: components["schemas"]["ChangeLogEventItem"][];
            /**
             * Next Cursor
             * @description Opaque cursor to pass as after for the next page or subsequent observations.
             */
            next_cursor: string | null;
            /**
             * Scope
             * @description Plain-language scope note stating what dates and observations cover.
             */
            scope: string;
        };
        /**
         * ChangesExportItem
         * @description One NDJSON line emitted by `/api/v1/export/changes.ndjson`.
         */
        ChangesExportItem: {
            /**
             * Address
             * @default null
             */
            address?: string | null;
            /**
             * Cause Key
             * @default null
             */
            cause_key?: string | null;
            /**
             * Event Date
             * @default null
             */
            event_date?: string | null;
            /** Event Id */
            event_id: string;
            evidence: components["schemas"]["ChangeLogEvidence"];
            /** Kind */
            kind: string;
            /** Not Yet In Consolidated Text */
            not_yet_in_consolidated_text: boolean;
            /** Observed At */
            observed_at: string;
            /** Subject Key */
            subject_key: string;
            /** Subject Kind */
            subject_kind: string;
            /** Summary */
            summary: string;
        } & {
            [key: string]: unknown;
        };
        /**
         * ChangesStep
         * @description The changes the final act's record states it makes to other acts, the places changed
         *     counted for each act changed; the relations answer gives each place with its changes.
         *     Unavailable when no final act is reached or no change it makes is held.
         */
        ChangesStep: {
            /** Acts Changed */
            acts_changed: components["schemas"]["ActChanged"][];
            /**
             * How
             * @description `stated`: every record the step rests on states it. `unavailable`: no source read states the step; it is listed in its place, never left out, and `reason` says why.
             * @enum {string}
             */
            how: "stated" | "unavailable";
            /** @description The relations answer that gives each change; null when no change is held or several final acts are reached. A compact answer gives a value once: where an earlier step of the answer holds the same in this field, the field is left out here and `sections.same_as` names it with that step's field (`steps.7.reached` with `steps.3.reached`, steps counted from 0). */
            reached: components["schemas"]["RelationsAsked"] | null;
            /**
             * Reason
             * @description Why the step is unavailable; null when stated. A compact answer gives a value once: where an earlier step of the answer holds the same in this field, the field is left out here and `sections.same_as` names it with that step's field (`steps.7.reached` with `steps.3.reached`, steps counted from 0).
             * @default null
             */
            reason?: string | null;
            /**
             * Statement
             * @description What the step says, in plain words.
             */
            statement: string;
            /**
             * Statements
             * @description Each record's statement the step rests on; empty when it rests on none. A compact answer gives a value once: where an earlier step of the answer holds the same in this field, the field is left out here and `sections.same_as` names it with that step's field (`steps.7.reached` with `steps.3.reached`, steps counted from 0).
             */
            statements?: components["schemas"]["TraceStatement"][];
            /**
             * Step
             * @constant
             */
            step: "changes";
        };
        /**
         * ChangeStated
         * @description What one change states beyond its place, as its record states it.
         */
        ChangeStated: {
            /**
             * How
             * @description How the change changes the place: `replaces`, `adds` or `deletes`, as act_text's flags say it, or the Publications Office's own label of another role (`amendment`, `repeal`, `extended validity`); `not stated` when the record states none.
             */
            how: string;
            /**
             * Reads
             * @description Null for a change of wording; otherwise why it is none, as act_text's effects say it: `validity statement, not a change of wording` (a suspension, an extended validity, a deferral, a derogation or a provisional application), `declared null and void`, or `role not classified`.
             */
            reads: string | null;
            /**
             * Starts On
             * @description Only where `reads` is not null: the start the record states for the change (its start of validity: when what it states starts), never a day the wording changed and never the day the provision applies.
             */
            starts_on: string | null;
            /**
             * Starts On Is
             * @description Which of the amending act's dates the record names as that start, in words; null when it states a day.
             */
            starts_on_is: string | null;
            /**
             * Wording Changed On
             * @description Only for a change of wording: the day its wording took effect in the act (its start of validity), never the day the provision applies; null otherwise, or when none is stated or read.
             */
            wording_changed_on: string | null;
            /**
             * Wording Changed On Is
             * @description Which of the amending act's dates the record names as that day, in words; null when it states a day.
             */
            wording_changed_on_is: string | null;
        };
        /**
         * CheckCitationResponse
         * @description Verification of an EU legal citation against the served official wording and cautions.
         */
        CheckCitationResponse: {
            asked: components["schemas"]["CitationCheckAsked"];
            /** @default null */
            cautions?: components["schemas"]["CitationCheckCautions"] | null;
            /**
             * Celex
             * @default null
             */
            celex?: string | null;
            /** Exists */
            exists: boolean;
            /**
             * Official Url
             * @default null
             */
            official_url?: string | null;
            /** @default null */
            quote_check?: components["schemas"]["CitationQuoteCheck"] | null;
            /**
             * Regelex Url
             * @default null
             */
            regelex_url?: string | null;
            /** Resolved */
            resolved: boolean;
            /** @default null */
            served?: components["schemas"]["CitationCheckServed"] | null;
            /**
             * Title
             * @default null
             */
            title?: string | null;
            /**
             * Unavailable Reason
             * @default null
             */
            unavailable_reason?: string | null;
            /**
             * Unit Address
             * @default null
             */
            unit_address?: string | null;
            /**
             * Unit Name
             * @default null
             */
            unit_name?: string | null;
            /**
             * Wording
             * @default null
             */
            wording?: string | null;
            /**
             * Wording Truncated
             * @default false
             */
            wording_truncated?: boolean;
        };
        /** CitationCheckAsked */
        CitationCheckAsked: {
            /** Citation */
            citation: string;
            /** Language */
            language: string;
            /**
             * On
             * @default null
             */
            on?: string | null;
            /**
             * Unit Address
             * @default null
             */
            unit_address?: string | null;
        };
        /** CitationCheckCautions */
        CitationCheckCautions: {
            /** Flags */
            flags: components["schemas"]["CitationCheckFlag"][];
            /**
             * Unconsolidated
             * @description The first ten of those amending effects.
             */
            unconsolidated: components["schemas"]["CitationCheckUnconsolidatedAmendment"][];
            /**
             * Unconsolidated Count
             * @description Amending effects not yet in the version served, as `unconsolidated` on /api/v1/text counts them; null where they were not assessed or do not apply, as for a court document.
             */
            unconsolidated_count: number | null;
        };
        /** CitationCheckFlag */
        CitationCheckFlag: {
            /** Detail */
            detail: string;
            /** Flag */
            flag: string;
        };
        /** CitationCheckServed */
        CitationCheckServed: {
            /**
             * Classification
             * @default null
             */
            classification?: string | null;
            /**
             * Reads
             * @default null
             */
            reads?: string | null;
            /**
             * Requested Date
             * @description The date the wording was read on: the date asked, today by default, as `on` on /api/v1/text states it.
             * @default null
             */
            requested_date?: string | null;
            /**
             * Version Celex
             * @default null
             */
            version_celex?: string | null;
            /**
             * Version Date
             * @default null
             */
            version_date?: string | null;
        };
        /**
         * CitationCheckUnconsolidatedAmendment
         * @description One amending effect not yet in the version served.
         */
        CitationCheckUnconsolidatedAmendment: {
            /**
             * Celex
             * @description The amending act's CELEX number.
             * @default null
             */
            celex?: string | null;
            /**
             * Date
             * @description The date the effect starts.
             * @default null
             */
            date?: string | null;
            /**
             * Title
             * @description The amending act's English title, as its notice states it.
             * @default null
             */
            title?: string | null;
        };
        /** CitationDocument */
        CitationDocument: {
            /**
             * Api
             * @description Regelex reading link when the CELEX leads to this exact public document.
             */
            api: string | null;
            /**
             * Celex
             * @description The CELEX number the document states, when unique.
             */
            celex: string | null;
            /**
             * Title
             * @description The official English title, when one is established.
             */
            title: string | null;
        };
        /** CitationEdge */
        CitationEdge: {
            /**
             * From Work
             * @description The canonical Publications Office address of the citing work.
             */
            from_work: string;
            statement: components["schemas"]["CitationStatement"];
            /**
             * To Work
             * @description The canonical Publications Office address of the cited work.
             */
            to_work: string;
        };
        /** CitationNeighbors */
        CitationNeighbors: {
            /**
             * Direction
             * @enum {string}
             */
            direction: "incoming" | "outgoing";
            /**
             * Documents
             * @description Descriptions of requested and returned documents keyed by their canonical Publications Office address. Null when the search was incomplete.
             */
            documents: {
                [key: string]: components["schemas"]["CitationDocument"];
            } | null;
            /**
             * Incomplete Reason
             * @description Plain-language explanation when outcome is search_incomplete, otherwise null.
             */
            incomplete_reason: string | null;
            /**
             * Items
             * @description Citations in canonical address order. Null when the search was incomplete.
             */
            items: components["schemas"]["CitationEdge"][] | null;
            /**
             * Next Cursor
             * @description The next page's cursor, if more citations were found.
             */
            next_cursor: string | null;
            /**
             * Outcome
             * @enum {string}
             */
            outcome: "complete" | "search_incomplete";
            /** Scope */
            scope: string;
            /**
             * Work
             * @description The canonical Publications Office address of the requested work.
             */
            work: string;
        };
        /** CitationPath */
        CitationPath: {
            /**
             * Citation Path
             * @description One shortest path in citation order, empty when both works are the same. Null when no path was found or the search was incomplete.
             */
            citation_path: components["schemas"]["CitationEdge"][] | null;
            /**
             * Documents
             * @description Descriptions of requested and returned documents keyed by their canonical Publications Office address. Null when the search was incomplete.
             */
            documents: {
                [key: string]: components["schemas"]["CitationDocument"];
            } | null;
            /** From Work */
            from_work: string;
            /**
             * Incomplete Reason
             * @description Plain-language explanation when outcome is search_incomplete, otherwise null.
             */
            incomplete_reason: string | null;
            /** Max Hops */
            max_hops: number;
            /**
             * Outcome
             * @description Found gives one shortest path. Reachable graph exhausted means a complete expansion found no more works. No path within the hop limit means the search reached the requested depth. Search incomplete means the work or time limit was reached. All outcomes apply to resolved public citations held by Regelex.
             * @enum {string}
             */
            outcome: "found" | "reachable_graph_exhausted" | "no_path_within_hop_limit" | "search_incomplete";
            /** Scope */
            scope: string;
            /** To Work */
            to_work: string;
        };
        /** CitationQuoteCheck */
        CitationQuoteCheck: {
            /**
             * Exact Match
             * @description The quote is the whole wording checked, letter case included.
             */
            exact_match: boolean;
            /**
             * How
             * @constant
             */
            how: "our reading";
            /**
             * Match Kind
             * @description `exact` and `substring` agree in letter case; `case_insensitive_substring` is found only when letter case is set aside.
             * @enum {string}
             */
            match_kind: "exact" | "substring" | "case_insensitive_substring" | "not_found";
            /** Method */
            method: string;
            /**
             * Substring Match
             * @description The quote is found in the wording checked as quoted, letter case included; a quote found only in another letter case is not a match, and `match_kind` says so.
             */
            substring_match: boolean;
        };
        /** CitationStatement */
        CitationStatement: {
            evidence: components["schemas"]["LinkEvidence"];
            /**
             * How
             * @constant
             */
            how: "stated";
            /** Reason */
            reason: null;
            /** Stated By */
            stated_by: string;
        };
        /** CommissionDocumentLinkEnd */
        CommissionDocumentLinkEnd: {
            /** Commission Document */
            commission_document: string;
            /**
             * Is
             * @description What this end of the link is, in words.
             */
            is: string;
            /**
             * Title
             * @description The English title or published name of this end where Regelex holds a record stating one; omitted when none is held.
             * @default null
             */
            title?: string | null;
        };
        /** CommissionerProcedureRole */
        CommissionerProcedureRole: {
            /** Dg */
            dg: string | null;
            /** Procedure */
            procedure: string;
            /** Role */
            role: string | null;
            /** Title */
            title: string | null;
            /**
             * Titles In Other Languages
             * @default null
             */
            titles_in_other_languages?: components["schemas"]["TranslatedTitle"][] | null;
        };
        /** CommissionExpertGroupLinkEnd */
        CommissionExpertGroupLinkEnd: {
            /** Expert Group */
            expert_group: string;
            /**
             * Is
             * @description What this end of the link is, in words.
             */
            is: string;
            /** Link */
            link: string;
            /**
             * Title
             * @description The English title or published name of this end where Regelex holds a record stating one; omitted when none is held.
             * @default null
             */
            title?: string | null;
        };
        /**
         * CommissionInternalProcedureLinkEnd
         * @description A European Commission internal procedure (planning, consultation, adoption or replies
         *     workflow). Ask this answer for its links with `commission_procedure`.
         */
        CommissionInternalProcedureLinkEnd: {
            /**
             * Commission Procedure
             * @description The Publications Office UUID of the Commission internal procedure.
             */
            commission_procedure: string;
            /**
             * Is
             * @description What this end of the link is, in words.
             */
            is: string;
            /**
             * Link
             * @description The Publications Office resource address for this Commission internal procedure.
             */
            link: string;
            /**
             * Planned Adoption End
             * @description End of the planned adoption period stated on the procedure (ISO date), or null.
             * @default null
             */
            planned_adoption_end?: string | null;
            /**
             * Planned Adoption Start
             * @description Start of the planned adoption period stated on the procedure (ISO date), or null.
             * @default null
             */
            planned_adoption_start?: string | null;
            /**
             * Responsible Dg
             * @description The responsible Commission Directorate-General code stated on the procedure, or null.
             * @default null
             */
            responsible_dg?: string | null;
            /**
             * Summary
             * @description The English summary stated on the procedure, or null when none is held.
             * @default null
             */
            summary?: string | null;
            /**
             * Title
             * @description The English title or published name of this end where Regelex holds a record stating one; omitted when none is held.
             * @default null
             */
            title?: string | null;
            /**
             * Workflow Type
             * @description The workflow type stated by the Publications Office, for example Planning or Adoption.
             * @default null
             */
            workflow_type?: string | null;
        };
        /** CommissionMeeting */
        CommissionMeeting: {
            /** Api */
            api: string;
            /** Date */
            date: string | null;
            /** Date Stated */
            date_stated: string | null;
            /** Location */
            location: string | null;
            /** Meeting */
            meeting: string;
            minutes: components["schemas"]["MeetingMinutes"];
            /** Official Identity Note */
            official_identity_note: string;
            /** Officials */
            officials: components["schemas"]["MeetingOfficial"][];
            /** Organisations */
            organisations: components["schemas"]["MeetingOrganisation"][];
            /** Page */
            page: string;
            /** Read On */
            read_on: string | null;
            /** Source */
            source: string;
            /** Stated By */
            stated_by: string;
            /** Subject */
            subject: string | null;
            /** Title */
            title: string;
        };
        /** CommissionMeetingLinkEnd */
        CommissionMeetingLinkEnd: {
            /** Api */
            api: string;
            /**
             * Is
             * @description What this end of the link is, in words.
             */
            is: string;
            /** Meeting */
            meeting: string;
            /** Page */
            page: string;
            /**
             * Title
             * @description The English title or published name of this end where Regelex holds a record stating one; omitted when none is held.
             * @default null
             */
            title?: string | null;
        };
        /** CommissionMeetingListLinkEnd */
        CommissionMeetingListLinkEnd: {
            /**
             * Is
             * @description What this end of the link is, in words.
             */
            is: string;
            /**
             * Link
             * @description The Commission's public address of the complete list.
             */
            link: string;
            /**
             * Meeting List
             * @description The Commission's title of its official meeting list.
             */
            meeting_list: string;
            /**
             * Title
             * @description The English title or published name of this end where Regelex holds a record stating one; omitted when none is held.
             * @default null
             */
            title?: string | null;
        };
        /** CommissionMeetings */
        CommissionMeetings: {
            /** Meetings */
            meetings: components["schemas"]["CommissionMeeting"][];
            page: components["schemas"]["MeetingsPage"];
            /** Reads */
            reads: string;
        };
        /** CommissionMilestone */
        CommissionMilestone: {
            /** Event */
            event: string;
            /** Previous Event */
            previous_event: string | null;
            /** Stated Date */
            stated_date: string;
        };
        /** CommissionOfficialAppearanceLinkEnd */
        CommissionOfficialAppearanceLinkEnd: {
            /** Api */
            api: string;
            /**
             * Is
             * @description What this end of the link is, in words.
             */
            is: string;
            /** Official Appearance */
            official_appearance: string;
            /** Page */
            page: string;
            /**
             * Title
             * @description The English title or published name of this end where Regelex holds a record stating one; omitted when none is held.
             * @default null
             */
            title?: string | null;
        };
        /**
         * CommitteeFinalVote
         * @description A committee's final roll-call vote printed in a report or opinion Word file.
         */
        CommitteeFinalVote: {
            by_position: components["schemas"]["CommitteeVoteByPosition"];
            /** Committees */
            committees: string[];
            counts: components["schemas"]["CommitteeVoteCounts"];
            /**
             * Date Adopted
             * @default null
             */
            date_adopted?: string | null;
            /** Document */
            document: string;
            /** File */
            file: string;
            /** Heading */
            heading: string;
            /** Link */
            link: string;
            member_counts: components["schemas"]["CommitteeVoteCounts"];
            /** @default null */
            procedure_table_counts?: components["schemas"]["CommitteeVoteCounts"] | null;
            /**
             * Role
             * @enum {string}
             */
            role: "committee_responsible" | "committee_asked_for_opinion" | "committee_asked_for_budgetary_assessment";
            /** Stated By */
            stated_by: string;
        };
        /**
         * CommitteeOpinionsStep
         * @description The opinions committees gave in the procedure, their drafts and opinions in the form
         *     of a letter, whose records state that the procedure produced them, summarised. Only a
         *     walk back has it, as its last step. An opinion states what a committee proposed to the
         *     committee responsible, never that it was adopted.
         */
        CommitteeOpinionsStep: {
            /**
             * How
             * @description `stated`: every record the step rests on states it. `unavailable`: no source read states the step; it is listed in its place, never left out, and `reason` says why.
             * @enum {string}
             */
            how: "stated" | "unavailable";
            /**
             * Opinions
             * @description A page of the opinions. `statements` holds the statements of the opinions on the page: for each, the record that states the procedure produced it, and its own record's statement of its type and of its date. A compact answer over MCP gives only as many opinions as fit after the page's votes and lists, which can be none; `opinions_page` says how many, and a page asked for fewer votes gives more.
             */
            opinions: components["schemas"]["CommitteeOpinionSummarised"][];
            /** @description The opinions given, of how many: `total`, `offset`, `limit` and `next_offset`, null when none is left. Asked for with `opinions_offset`. */
            opinions_page: components["schemas"]["ListPage"];
            /**
             * @description The procedure that produced the opinions; null when no opinion is reached, and when the walk reached several procedures. A compact answer gives a value once: where an earlier step of the answer holds the same in this field, the field is left out here and `sections.same_as` names it with that step's field (`steps.7.reached` with `steps.3.reached`, steps counted from 0).
             * @default null
             */
            reached?: components["schemas"]["ProcedureLinkEnd"] | null;
            /**
             * Reason
             * @description Why the step is unavailable; null when stated. A compact answer gives a value once: where an earlier step of the answer holds the same in this field, the field is left out here and `sections.same_as` names it with that step's field (`steps.7.reached` with `steps.3.reached`, steps counted from 0).
             * @default null
             */
            reason?: string | null;
            /**
             * Statement
             * @description What the step says, in plain words.
             */
            statement: string;
            /**
             * Statements
             * @description Each record's statement the step rests on; empty when it rests on none. A compact answer gives a value once: where an earlier step of the answer holds the same in this field, the field is left out here and `sections.same_as` names it with that step's field (`steps.7.reached` with `steps.3.reached`, steps counted from 0).
             */
            statements?: components["schemas"]["TraceStatement"][];
            /**
             * Step
             * @constant
             */
            step: "committee opinions";
        };
        /**
         * CommitteeOpinionSummarised
         * @description One opinion a committee gave in the procedure, its draft, or an opinion in the form
         *     of a letter, in a few values.
         */
        CommitteeOpinionSummarised: {
            /**
             * Date
             * @description The opinion's date, as its own record states it; null when that record is not held or states none.
             */
            date: string | null;
            opinion: components["schemas"]["ParliamentDocumentLinkEnd"];
            /**
             * Type
             * @description What the document is, as its own record states it, a code of Parliament's list of document types: OPINION_PARLIAMENTARY_COMMITTEE (an opinion), OPINION_PARLIAMENTARY_COMMITTEE_DRAFT (its draft), OPINION_LETTER_PARLIAMENTARY_COMMITTEE (an opinion in the form of a letter); null when that record is not held or states none.
             */
            type: string | null;
            /**
             * Type Label
             * @description The type's label in Parliament's list of document types; null when the type is, or the list has no such code.
             */
            type_label: string | null;
        };
        /** CommitteeVoteByPosition */
        CommitteeVoteByPosition: {
            /** Abstentions */
            abstentions: components["schemas"]["VoteGroup"][];
            /** Against */
            against: components["schemas"]["VoteGroup"][];
            /** In Favour */
            in_favour: components["schemas"]["VoteGroup"][];
        };
        /** CommitteeVoteCounts */
        CommitteeVoteCounts: {
            /** Abstentions */
            abstentions: number;
            /** Against */
            against: number;
            /** In Favour */
            in_favour: number;
        };
        /** ComparedWordingRun */
        ComparedWordingRun: {
            /**
             * Op
             * @enum {string}
             */
            op: "equal" | "removed" | "added";
            /** Text */
            text: string;
        };
        /** ComparisonChange */
        ComparisonChange: {
            /**
             * Also Marked
             * @description Other changing documents first marked here; null without earlier wording.
             */
            also_marked: string[] | null;
            /** How */
            how: string[];
            /**
             * Own Words
             * @description Of the compared unit and those in `within`, those not in `whole` that enclose another unit in `within` and have non-whitespace wording of their own outside their child units inside the passages the source marks for the document, as `wording.changes[].own_words` on /api/v1/text gives them. Omitted when none.
             * @default null
             */
            own_words?: string[] | null;
            /** Versions Between Not Held */
            versions_between_not_held: string[];
            /**
             * Whole
             * @description Of the compared unit and those in `within`, the ones whose whole wording, from its number to its end, the source marks as changed by the document, as `wording.changes[].whole` on /api/v1/text gives them: a paragraph inserted whole and every unit in it, not a paragraph that only holds an inserted point. A note is measured from the label Regelex prints before it, so a note changed whole may be left out, never the reverse.
             */
            whole: string[];
            /**
             * Within
             * @description The units inside the compared one that a passage the source marks as changed by the document touches, in the source's order: every paragraph and point it overlaps, so a paragraph that only holds an inserted point is listed too. Empty when the mark is on the compared unit alone.
             */
            within: string[];
        };
        /**
         * ComparisonResponse
         * @description Word differences between two published wordings; no inferred application dates.
         */
        ComparisonResponse: {
            /** Address */
            address: string;
            /** @default null */
            change?: components["schemas"]["ComparisonChange"] | null;
            /**
             * Changed By
             * @default null
             */
            changed_by?: string | null;
            /** Compared */
            compared: boolean;
            /** Diff */
            diff: components["schemas"]["ComparedWordingRun"][];
            from: components["schemas"]["ComparisonSide"];
            /**
             * @description Requested language edition when other than the default English.
             * @default null
             */
            language?: components["schemas"]["ReadingLabel"] | null;
            /** Reads */
            reads: string;
            /**
             * Renumbered Units
             * @default null
             */
            renumbered_units?: components["schemas"]["RenumberedUnitComparison"][] | null;
            /**
             * Requested
             * @description Requested legal document identifier, normalized to its canonical spelling.
             */
            requested: string;
            /** Same Version */
            same_version: boolean | null;
            /**
             * Same Wording
             * @default null
             */
            same_wording?: boolean | null;
            to: components["schemas"]["ComparisonSide"];
            /**
             * Why
             * @default null
             */
            why?: string | null;
        };
        /** ComparisonSide */
        ComparisonSide: {
            /**
             * Dated
             * @default null
             */
            dated?: string | null;
            /**
             * Flags
             * @default null
             */
            flags?: components["schemas"]["ReadingFlag"][] | null;
            /**
             * Label
             * @default null
             */
            label?: string | null;
            /**
             * Nearby
             * @default null
             */
            nearby?: string[] | null;
            /**
             * On
             * @default null
             */
            on?: string | null;
            /**
             * Reads
             * @default null
             */
            reads?: string | null;
            /**
             * Unconsolidated
             * @default null
             */
            unconsolidated?: number | null;
            /** Version */
            version: string | null;
        };
        /** ConsolidationBase */
        ConsolidationBase: {
            /** Celex */
            celex: string[];
            /** Stated */
            stated: string[];
            /** Works */
            works: string[];
        };
        /** ConsultationDocument */
        ConsultationDocument: {
            /** Document */
            document: string;
            /** Language */
            language: string | null;
            /** Page */
            page: string | null;
            /** Title */
            title: string | null;
            /** Url */
            url: string;
        };
        /** ConsultationDocumentResponse */
        ConsultationDocumentResponse: {
            /** Document */
            document: string;
            /** Outline */
            outline: components["schemas"]["PublicationDocumentUnit"][];
            /** Page */
            page: string;
            /** Publications */
            publications: components["schemas"]["PublicationOccurrence"][];
            /** Read On */
            read_on: string | null;
            /** Source */
            source: string;
            /** Stated By */
            stated_by: string;
            wording: components["schemas"]["DocumentWording"];
        };
        /**
         * ConsultationFeed
         * @description Latest observations first; supply next_after to read subsequent observations in order.
         */
        ConsultationFeed: {
            /** Description */
            description: string;
            /** Feed Url */
            feed_url: string;
            /** Home Page Url */
            home_page_url: string;
            /** Items */
            items: components["schemas"]["ConsultationFeedItem"][];
            /** Next After */
            next_after: string | null;
            /** Title */
            title: string;
            /** Version */
            version: string;
        };
        /** ConsultationFeedItem */
        ConsultationFeedItem: {
            _commission: components["schemas"]["CommissionMilestone"];
            /** Content Text */
            content_text: string;
            /** Date Published */
            date_published: string;
            /** Id */
            id: string;
            /** Url */
            url: string;
        };
        /** ConsultationListed */
        ConsultationListed: {
            /**
             * Api
             * @description The address of its whole answer as JSON.
             */
            api: string;
            /**
             * Consultation
             * @description The Have Your Say initiative's number, as 12975.
             */
            consultation: string;
            /**
             * Page
             * @description The address of its page.
             */
            page: string;
            /**
             * Title
             * @description Its title as Have Your Say states it; null when it states none.
             */
            title: string | null;
        };
        /** ConsultationProcedures */
        ConsultationProcedures: {
            /**
             * Linked
             * @default null
             */
            linked?: components["schemas"]["LinkedProcedure"][] | null;
            /**
             * Reads
             * @default null
             */
            reads?: string | null;
        };
        /** ConsultationPublication */
        ConsultationPublication: {
            /** Documents */
            documents: components["schemas"]["ConsultationDocument"][];
            /** Feedback */
            feedback: string | null;
            /** Feedback From */
            feedback_from: string | null;
            /** Feedback Label */
            feedback_label: string | null;
            /** Feedback Received */
            feedback_received: number | null;
            /** Feedback Until */
            feedback_until: string | null;
            /** Feedback Weeks */
            feedback_weeks: number | null;
            /** Planned From */
            planned_from: string | null;
            /** Planned Until */
            planned_until: string | null;
            /** Published */
            published: string | null;
            /** Reference */
            reference: string | null;
            /** Stage */
            stage: string | null;
            /** Stage Label */
            stage_label: string | null;
            /** Type */
            type: string | null;
            /** Type Label */
            type_label: string | null;
        };
        /** ConsultationPublicationResponses */
        ConsultationPublicationResponses: {
            /**
             * Attribution Reads
             * @default null
             */
            attribution_reads?: string | null;
            /**
             * By Kind
             * @default null
             */
            by_kind?: {
                [key: string]: number;
            } | null;
            /**
             * By Kind Labels
             * @default null
             */
            by_kind_labels?: {
                [key: string]: string | null;
            };
            /**
             * Organisations
             * @default null
             */
            organisations?: components["schemas"]["OrganisationSubmission"][] | null;
            /**
             * Organisations Matching
             * @description All organisations matching the filters, before pagination.
             * @default null
             */
            organisations_matching?: number | null;
            /**
             * Persons
             * @description Responses counted only: a private person's, or one Have Your Say does not state as a named organisation's; `persons_reads` says so.
             * @default null
             */
            persons?: number | null;
            /**
             * Persons Reads
             * @default null
             */
            persons_reads?: string | null;
            /** Publication */
            publication: string;
            /** Read */
            read: boolean;
            /**
             * Read On
             * @default null
             */
            read_on?: string | null;
            /** Reads */
            reads: string | null;
            /**
             * Register Number Reads
             * @default null
             */
            register_number_reads?: string | null;
            /** Responses Read */
            responses_read: number | null;
            /**
             * Said In English Reads
             * @default null
             */
            said_in_english_reads?: string | null;
            /** Stated */
            stated: number | null;
            /** Type */
            type: string | null;
            /** Type Label */
            type_label: string | null;
        };
        /**
         * ConsultationResponse
         * @description A Commission consultation, its publications, response counts and organisations'
         *     published submissions.
         */
        ConsultationResponse: {
            /** Consultation */
            consultation: string;
            /** Department */
            department: string | null;
            /** Evaluation */
            evaluation: boolean | null;
            /** Feedback */
            feedback: string | null;
            /** Feedback Label */
            feedback_label: string | null;
            /** Foreseen Act */
            foreseen_act: string | null;
            /** Foreseen Act Label */
            foreseen_act_label: string | null;
            /** Held */
            held: boolean;
            /** Legal Basis */
            legal_basis: components["schemas"]["ContextLegalBasisProvision"][];
            /** Page */
            page: string;
            procedures: components["schemas"]["ConsultationProcedures"];
            /**
             * Publications
             * @default null
             */
            publications?: components["schemas"]["ConsultationPublication"][] | null;
            /** Published */
            published: string | null;
            /**
             * Read On
             * @description Date the source was read, not the publication date.
             */
            read_on: string | null;
            /** Reference */
            reference: string | null;
            /**
             * Responses
             * @default null
             */
            responses?: components["schemas"]["ConsultationPublicationResponses"][] | null;
            /** @default null */
            responses_page?: components["schemas"]["ResponsesPage"] | null;
            /** @default null */
            sections?: components["schemas"]["ContextSections"] | null;
            /** Stage */
            stage: string | null;
            /** Stage Label */
            stage_label: string | null;
            /** Stated By */
            stated_by: string;
            /** Status */
            status: string | null;
            /** Status Label */
            status_label: string | null;
            /** Summary */
            summary: string | null;
            /** Title */
            title: string | null;
        };
        /**
         * ConsultationsListResponse
         * @description One page of the Commission consultations held, newest initiative number first.
         */
        ConsultationsListResponse: {
            /** Consultations */
            consultations: components["schemas"]["ConsultationListed"][];
            /**
             * Limit
             * @description The most this answer could hold.
             */
            limit: number;
            /**
             * Next Offset
             * @description The `offset` that continues the list, or null at its end.
             */
            next_offset: number | null;
            /**
             * Offset
             * @description How many were skipped before this answer's first.
             */
            offset: number;
            /**
             * Total
             * @description How many the whole list holds.
             */
            total: number;
        };
        /** ConsultationSubmissionResponse */
        ConsultationSubmissionResponse: {
            /** Attribution Reads */
            attribution_reads: string | null;
            /** Consultation */
            consultation: string | null;
            /** Feedback Response */
            feedback_response: string;
            /** Publication */
            publication: string | null;
            /** Read On */
            read_on: string | null;
            /** Stated By */
            stated_by: string;
            submission: components["schemas"]["OrganisationSubmission"];
        };
        /** ContainedDocument */
        ContainedDocument: {
            /** Celex */
            celex: string | null;
            /**
             * Celex Reads
             * @default null
             */
            celex_reads?: string | null;
            /**
             * Commission Document
             * @default null
             */
            commission_document?: string | null;
            /**
             * Council Document
             * @default null
             */
            council_document?: string | null;
            /** @default null */
            council_document_sources?: components["schemas"]["CouncilDocumentSources"] | null;
            /**
             * Document
             * @default null
             */
            document?: string | null;
            /**
             * Link
             * @default null
             */
            link?: string | null;
            /**
             * Opinion Document
             * @default null
             */
            opinion_document?: string | null;
            /** Work */
            work: string;
        };
        /**
         * ContentsEntry
         * @description One entry of the contents of the version served.
         */
        ContentsEntry: {
            /** Address */
            address: string;
            /** Heading */
            heading: string | null;
            /**
             * Name
             * @description The unit's name in words, as Regelex's pages cite it: 'Article 5, paragraph 1, point (f)', in English whatever wording language is asked. An annex numbered by its position, and a unit at the top level numbered by its position, read by the number their text states ('ANNEX XXIIIB, point (1)'), as the edition asked states it, so that part of a name is in the language of the wording; any other unit numbered by its position reads by its place ('Annex I, first section, point (3)'). A stated number that is only a sign (a dash, asterisks) or a lead-in ('Re:') names nothing, and such a unit reads by its place. A unit numbered by its position whose address holds no place a reader could count reads by its noun alone: an annex whose text states no number that names it ('an annex'), and a unit in a run of repeated numbers after the first ('second list, a point'). A unit whose number the text states again at the same place says which occurrence it is ('Annex I, Appendix 3, point (1) (second occurrence)', 'Appendix 1 (second occurrence)').
             */
            name: string;
            /** Number Stated */
            number_stated: string | null;
            /**
             * Removed
             * @description What removed the unit, in words ('deleted by 32025R2650'); null for a unit that stands.
             */
            removed: string | null;
        };
        /**
         * ContextDocumentAvailability
         * @description Source-listed languages and formats. Unknown values are null; missing text here does not
         *     imply nonexistence.
         */
        ContextDocumentAvailability: {
            /** Checked On */
            checked_on: string | null;
            /**
             * Documents
             * @default null
             */
            documents?: string[] | null;
            english: components["schemas"]["ContextEnglishAvailability"];
            /** English Formats */
            english_formats: components["schemas"]["AvailabilityCode"][] | null;
            /**
             * Exists
             * @description Null means the document's existence is unknown.
             */
            exists: boolean | null;
            /** Languages */
            languages: components["schemas"]["AvailabilityCode"][] | null;
            /**
             * Source Formats
             * @default null
             */
            source_formats?: components["schemas"]["LanguageFormats"][] | null;
            /**
             * Source Last Checked On
             * @default null
             */
            source_last_checked_on?: string | null;
            /**
             * Source Latest Reads
             * @default null
             */
            source_latest_reads?: string | null;
        };
        /** ContextDocumentLink */
        ContextDocumentLink: {
            /** Document */
            document: string;
            /** Link */
            link: string | null;
        };
        /** ContextEnglishAvailability */
        ContextEnglishAvailability: {
            /**
             * Checked On
             * @description When the source last answered for the English files.
             * @default null
             */
            checked_on?: string | null;
            /** Reads */
            reads: string;
            /**
             * Source Material Retrieved
             * @default null
             */
            source_material_retrieved?: boolean | null;
            /** Status */
            status: string;
        };
        /**
         * ContextFlag
         * @description A qualification that must stay with the source statements or wording it describes.
         */
        ContextFlag: {
            /**
             * Characters
             * @default null
             */
            characters?: number | null;
            /**
             * Detail
             * @default null
             */
            detail?: string | null;
            /** Flag */
            flag: string;
            /**
             * Pages
             * @default null
             */
            pages?: number | null;
            /**
             * Reads
             * @default null
             */
            reads?: string | null;
            /**
             * Titles
             * @default null
             */
            titles?: string[] | null;
        };
        /** ContextLegalBasisProvision */
        ContextLegalBasisProvision: {
            /** Alinea */
            alinea: string | null;
            /** Article */
            article: string | null;
            /** Document */
            document: string | null;
            /** Paragraph */
            paragraph: string | null;
            /** Phrase */
            phrase: string | null;
            /** Point */
            point: string | null;
            /** @default null */
            reads?: components["schemas"]["LegalBasisReading"] | null;
        };
        /** ContextLink */
        ContextLink: {
            /** Label */
            label: string;
            /** Url */
            url: string;
        };
        /** ContextMeetingOfficial */
        ContextMeetingOfficial: {
            /** Name */
            name: string | null;
            /** Title */
            title: string | null;
        };
        /** ContextMeetingOrganisation */
        ContextMeetingOrganisation: {
            /** Name */
            name: string | null;
            /** Register Number */
            register_number: string | null;
        };
        /**
         * ContextSections
         * @description Fields intentionally omitted from a compact answer, and paths whose values are repeated
         *     elsewhere.
         */
        ContextSections: {
            /**
             * Included
             * @default null
             */
            included?: string[] | null;
            /**
             * Left Out
             * @default null
             */
            left_out?: string[] | null;
            /**
             * Same As
             * @default null
             */
            same_as?: {
                [key: string]: string;
            } | null;
        };
        /** CouncilDocument */
        CouncilDocument: {
            council_pdf: components["schemas"]["CouncilPdfAvailability"];
            /** Document */
            document: string;
            /** @default null */
            first_page?: components["schemas"]["CouncilDocumentFirstPage"] | null;
            /** @default null */
            marking?: components["schemas"]["CouncilMarking"] | null;
            /** Page */
            page: string;
            /**
             * Read On
             * @default null
             */
            read_on?: string | null;
            /** Standing */
            standing: string;
            /** Stated By */
            stated_by: string;
            wording: components["schemas"]["DocumentWordingAvailability"];
        };
        /** CouncilDocumentCatalogueRecord */
        CouncilDocumentCatalogueRecord: {
            /**
             * Dates
             * @default null
             */
            dates?: string[] | null;
            /**
             * English Pdf Held
             * @default null
             */
            english_pdf_held?: boolean | null;
            /** Held */
            held: boolean;
            /**
             * Part Of This Step
             * @default null
             */
            part_of_this_step?: boolean | null;
            /**
             * Read On
             * @default null
             */
            read_on?: string | null;
            /**
             * Reads
             * @default null
             */
            reads?: string | null;
            /**
             * Records
             * @default null
             */
            records?: number | null;
            /** Stated By */
            stated_by: string;
            /**
             * Titles
             * @default null
             */
            titles?: string[] | null;
            /**
             * Type Labels
             * @default null
             */
            type_labels?: (string | null)[];
            /**
             * Types
             * @default null
             */
            types?: string[] | null;
        };
        /** CouncilDocumentFirstPage */
        CouncilDocumentFirstPage: {
            /** @default null */
            commission_documents?: components["schemas"]["CouncilPrintedField"] | null;
            /** @default null */
            date_of_receipt?: components["schemas"]["CouncilPrintedField"] | null;
            /** @default null */
            dated?: components["schemas"]["CouncilPrintedField"] | null;
            /** @default null */
            document_type?: components["schemas"]["CouncilPrintedField"] | null;
            /**
             * Interinstitutional Files
             * @default null
             */
            interinstitutional_files?: components["schemas"]["CouncilProcedureReference"][] | null;
            /** @default null */
            meeting_date?: components["schemas"]["CouncilPrintedField"] | null;
            /** @default null */
            meeting_time?: components["schemas"]["CouncilPrintedField"] | null;
            /** @default null */
            meeting_venue?: components["schemas"]["CouncilPrintedField"] | null;
            /** @default null */
            original_language?: components["schemas"]["CouncilPrintedField"] | null;
            /** @default null */
            place_and_date?: components["schemas"]["CouncilPrintedField"] | null;
            /** @default null */
            previous_documents?: components["schemas"]["CouncilPrintedField"] | null;
            /** @default null */
            recipient?: components["schemas"]["CouncilPrintedField"] | null;
            /** @default null */
            sender?: components["schemas"]["CouncilPrintedField"] | null;
            /** @default null */
            subject?: components["schemas"]["CouncilPrintedField"] | null;
        };
        /** CouncilDocumentLinkEnd */
        CouncilDocumentLinkEnd: {
            /** Api */
            api: string;
            /** Council Document */
            council_document: string;
            /**
             * Is
             * @description What this end of the link is, in words.
             */
            is: string;
            /** Page */
            page: string;
            /**
             * Title
             * @description The English title or published name of this end where Regelex holds a record stating one; omitted when none is held.
             * @default null
             */
            title?: string | null;
        };
        /**
         * CouncilDocumentResponse
         * @description A Council working document. Its published wording and printed markings do not establish
         *     that it is law.
         */
        CouncilDocumentResponse: {
            document: components["schemas"]["CouncilDocument"];
            /**
             * Flags
             * @default null
             */
            flags?: components["schemas"]["ContextFlag"][] | null;
            /** @default null */
            wording?: components["schemas"]["DocumentWording"] | null;
        };
        /** CouncilDocumentSources */
        CouncilDocumentSources: {
            council_pdf: components["schemas"]["CouncilPdfAvailability"];
            /** Number */
            number: string;
            publications_office_record: components["schemas"]["CouncilDocumentCatalogueRecord"];
            /** @default null */
            wording?: components["schemas"]["DocumentWordingAvailability"] | null;
        };
        /** CouncilMarking */
        CouncilMarking: {
            /** Printed */
            printed: string;
            /** Reads */
            reads: string;
            /** Stated */
            stated: string;
        };
        /** CouncilPdfAvailability */
        CouncilPdfAvailability: {
            /** Checked On */
            checked_on: string | null;
            /** Reads */
            reads: string;
            /** Served */
            served: boolean | null;
            /** Stated By */
            stated_by: string;
            /** Url */
            url: string | null;
        };
        /** CouncilPrintedField */
        CouncilPrintedField: {
            /**
             * Label
             * @default null
             */
            label?: string | null;
            /** Stated */
            stated: string;
        };
        /** CouncilProcedureReference */
        CouncilProcedureReference: {
            /** Read */
            read: string | null;
            /** Stated */
            stated: string;
        };
        /** CourtAppeal */
        CourtAppeal: {
            /**
             * Not Fetched
             * @default null
             */
            not_fetched?: string[] | null;
            /**
             * Reads
             * @default null
             */
            reads?: string | null;
            /**
             * Rulings
             * @default null
             */
            rulings?: components["schemas"]["AppealRuling"][] | null;
        };
        /** CourtCalendar */
        CourtCalendar: {
            /** Date From */
            date_from: string;
            /** Date To */
            date_to: string;
            /** Events */
            events: components["schemas"]["CourtCalendarEvent"][];
            /** Read On */
            read_on: string | null;
            /** Source */
            source: string;
            /** Stated By */
            stated_by: string;
        };
        /** CourtCalendarEvent */
        CourtCalendarEvent: {
            case: components["schemas"]["CourtCaseReference"];
            /** Court */
            court: string | null;
            /** Day */
            day: string;
            /** Event */
            event: string;
            /** Formation */
            formation: string | null;
            /** Name */
            name: string | null;
            /** Room */
            room: string | null;
            /** Streamed */
            streamed: boolean;
            /** Subject */
            subject: string | null;
            /** Time */
            time: string | null;
        };
        /** CourtCase */
        CourtCase: {
            /** Acts Concerned */
            acts_concerned: components["schemas"]["ActConcernedByCase"][];
            /** Api */
            api: string;
            /** Calendar */
            calendar: components["schemas"]["CourtCalendarEvent"][];
            /** Closed */
            closed: string | null;
            /** Court */
            court: string;
            /** Documents */
            documents: components["schemas"]["CourtCaseDocument"][];
            /** Documents Listed By The Court */
            documents_listed_by_the_court: boolean;
            /** Documents Read On */
            documents_read_on: string | null;
            /** Lodged */
            lodged: string | null;
            /** Name */
            name: string | null;
            /** Number */
            number: string;
            /** Page */
            page: string | null;
            /** Press Releases */
            press_releases: components["schemas"]["CourtPressRelease"][];
            /** Procedures */
            procedures: components["schemas"]["CourtProcedure"][];
            /** Read On */
            read_on: string | null;
            /** Related Cases */
            related_cases: components["schemas"]["RelatedCourtCase"][];
            /** Source */
            source: string;
            /** State */
            state: ("pending" | "closed") | null;
            /** State Label */
            state_label: string;
            /** Stated By */
            stated_by: string;
        };
        /** CourtCaseDocument */
        CourtCaseDocument: {
            /** Celex */
            celex: string | null;
            /** Date */
            date: string | null;
            /** Ecli */
            ecli: string | null;
            /** Files */
            files: components["schemas"]["CourtDocumentFile"][];
            /** Kind */
            kind: string | null;
            /** Page */
            page: string | null;
        };
        /**
         * CourtCaseLinkEnd
         * @description A case before the Court of Justice of the European Union. Ask this answer for its links
         *     with `court_case`.
         */
        CourtCaseLinkEnd: {
            /**
             * Court Case
             * @description The normalized case number, for example C-311/18 or T-99/25.
             */
            court_case: string;
            /**
             * Is
             * @description What this end of the link is, in words.
             */
            is: string;
            /**
             * Title
             * @description The English title or published name of this end where Regelex holds a record stating one; omitted when none is held.
             * @default null
             */
            title?: string | null;
        };
        /** CourtCaseNumber */
        CourtCaseNumber: {
            /** Case */
            case: string;
            /** From */
            from: string[];
            /** From Labels */
            from_labels: (string | null)[];
        };
        /** CourtCaseNumbers */
        CourtCaseNumbers: {
            /**
             * Language
             * @default null
             */
            language?: string | null;
            /**
             * Read
             * @default null
             */
            read?: components["schemas"]["CourtCaseNumber"][] | null;
            /**
             * Reads
             * @default null
             */
            reads?: string | null;
            /**
             * Stated
             * @default null
             */
            stated?: string[] | null;
        };
        /** CourtCaseReference */
        CourtCaseReference: {
            /** Api */
            api: string;
            /** Number */
            number: string;
            /** Page */
            page: string | null;
        };
        /** CourtCases */
        CourtCases: {
            /** Cases */
            cases: components["schemas"]["ListedCourtCase"][];
            page: components["schemas"]["CourtCasesPage"];
            /** Stated By */
            stated_by: string;
        };
        /** CourtCasesPage */
        CourtCasesPage: {
            /** Limit */
            limit: number;
            /** Next Offset */
            next_offset: number | null;
            /** Offset */
            offset: number;
            /** Total */
            total: number;
        };
        /** CourtCaseSummary */
        CourtCaseSummary: {
            /** Api */
            api: string;
            /** Closed */
            closed: string | null;
            /** Court */
            court: string;
            /** Lodged */
            lodged: string | null;
            /** Name */
            name: string | null;
            /** Number */
            number: string;
            /** Page */
            page: string | null;
            /** Source */
            source: string;
            /** State */
            state: ("pending" | "closed") | null;
            /** State Label */
            state_label: string;
        };
        /** CourtDocumentFile */
        CourtDocumentFile: {
            /**
             * Format
             * @enum {string}
             */
            format: "HTML" | "PDF";
            /** Language */
            language: string;
            /** Url */
            url: string;
        };
        /** CourtFile */
        CourtFile: {
            /** Language */
            language: string;
            /** Url */
            url: string;
        };
        /** CourtParties */
        CourtParties: {
            /**
             * Language
             * @default null
             */
            language?: string | null;
            /**
             * Reads
             * @default null
             */
            reads?: string | null;
            /**
             * Stated
             * @default null
             */
            stated?: string[] | null;
        };
        /** CourtPressRelease */
        CourtPressRelease: {
            /** Day */
            day: string;
            /** Files */
            files: components["schemas"]["CourtFile"][];
            /** Number */
            number: string;
            /** Summary */
            summary: string | null;
            /** Title */
            title: string;
        };
        /** CourtProcedure */
        CourtProcedure: {
            /** Advocate General */
            advocate_general: string | null;
            /** Closed */
            closed: string | null;
            /** Formation */
            formation: string | null;
            /** Kinds Of Procedure */
            kinds_of_procedure: string[];
            /** Language */
            language: string | null;
            /** Lodged */
            lodged: string | null;
            /** Name */
            name: string | null;
            /** Number */
            number: string;
            /** Referring Court */
            referring_court: string | null;
            /** State */
            state: ("pending" | "closed") | null;
            /** Subjects */
            subjects: string[];
        };
        /** CourtRecord */
        CourtRecord: {
            /** Advocate General */
            advocate_general: string[];
            /** @default null */
            appeal?: components["schemas"]["CourtAppeal"] | null;
            case_numbers: components["schemas"]["CourtCaseNumbers"];
            /**
             * Class
             * @description Whether this information is official, derived by Regelex, or unavailable.
             */
            class: string;
            /** Court */
            court: string | null;
            /**
             * Date
             * @default null
             */
            date?: string | null;
            /**
             * Date And Ecli
             * @default null
             */
            date_and_ecli?: string | null;
            /**
             * Ecli
             * @default null
             */
            ecli?: string | null;
            /**
             * Flags
             * @description Qualifications and uncertainty that must accompany this information.
             */
            flags: components["schemas"]["ReadingFlag"][];
            /** Formation */
            formation: string[];
            /** Formation Labels */
            formation_labels: (string | null)[];
            /**
             * Judge Rapporteur
             * @description The case's Judge-Rapporteur as the Publications Office states it (its data model: 'Name of the Judge-Rapporteur for the case'). On an Advocate General's opinion or an order it is still the case's Judge-Rapporteur, not who gave the document. A record can name a different judge from the one the document's own text names; the text prevails. When the held English text names a rapporteur that disagrees with this field, `judge_rapporteur_in_text` gives the text's name and `flags` includes `judge_rapporteur_disagrees_with_text`.
             */
            judge_rapporteur: string[];
            /**
             * Judge Rapporteur In Text
             * @description Judge-Rapporteur name(s) explicitly named as Rapporteur in the held English court document's own text, when stated; absent on opinions, silent orders, or unheld texts.
             * @default null
             */
            judge_rapporteur_in_text?: string[] | null;
            /** Kind */
            kind: string[];
            /** Languages Of The Case */
            languages_of_the_case: string[];
            /** Opinion */
            opinion: components["schemas"]["RelatedDocument"][];
            parties: components["schemas"]["CourtParties"];
            /** Procedure */
            procedure: string[];
            /** Procedure Labels */
            procedure_labels: (string | null)[];
            /** Stated Appeal Cases */
            stated_appeal_cases: string[];
            /** Subject Matter */
            subject_matter: {
                [key: string]: string[];
            };
            /** Subject Matter Labels */
            subject_matter_labels: {
                [key: string]: (string | null)[];
            };
            /** Subject Matter Statement Labels */
            subject_matter_statement_labels: {
                [key: string]: string | null;
            };
        };
        /** DatePointingToProvision */
        DatePointingToProvision: {
            /** Stated Comment */
            stated_comment: string;
            /** Stated Date */
            stated_date: string | null;
        };
        /** DebateLanguageOption */
        DebateLanguageOption: {
            /** Label */
            label: string;
            /** Tag */
            tag: string;
        };
        /** DebateRecording */
        DebateRecording: {
            /** Embed Url */
            embed_url: string;
            /** End */
            end: string;
            /** Start */
            start: string;
            /** Url */
            url: string;
        };
        /** DebateSpeech */
        DebateSpeech: {
            edition: components["schemas"]["DebateSpeechEdition"] | null;
            /** End Time */
            end_time: string | null;
            /** Id */
            id: string;
            /** Language */
            language: string | null;
            /** Member Id */
            member_id: string | null;
            /** Member Name */
            member_name: string | null;
            /** Member Page */
            member_page: string | null;
            /** Member Profile */
            member_profile: string | null;
            /** Paragraphs */
            paragraphs: string[];
            /** Speaker */
            speaker: string;
            /** Start Time */
            start_time: string | null;
            video: components["schemas"]["DebateSpeechVideo"] | null;
        };
        /** DebateSpeechEdition */
        DebateSpeechEdition: {
            /** Activity Id */
            activity_id: string;
            /** Is Machine */
            is_machine: boolean;
            /** Kind */
            kind: string;
            /** Language Tag */
            language_tag: string | null;
            /** Language Tags */
            language_tags: string[];
            /** Paragraphs */
            paragraphs: string[];
            /** Source Language */
            source_language: string | null;
            /** Source Languages */
            source_languages: string[];
            /** Source Url */
            source_url: string;
        };
        /** DebateSpeechVideo */
        DebateSpeechVideo: {
            /** Activity Id */
            activity_id: string | null;
            /**
             * Embed Url
             * @default null
             */
            embed_url?: string | null;
            /** End */
            end: string;
            /** Id */
            id: string | null;
            /** Local Start Time */
            local_start_time: string;
            /** Matched By */
            matched_by: string;
            /** Member Id */
            member_id: string | null;
            /** Source Language */
            source_language: string | null;
            /** Start */
            start: string;
            /** Url */
            url: string;
        };
        /** DebateTranscriptLanguage */
        DebateTranscriptLanguage: {
            /** Available */
            available: string[];
            /** Available Options */
            available_options: components["schemas"]["DebateLanguageOption"][];
            /** Requested */
            requested: string | null;
            /** Requested Label */
            requested_label: string | null;
            /** Selected */
            selected: string;
            /** Selected Label */
            selected_label: string;
        };
        /**
         * DecisionAndRollCallStep
         * @description The vote Parliament's decisions state under the number of the sitting's voting list the
         *     line states. The same number in both records names one vote.
         */
        DecisionAndRollCallStep: {
            /**
             * How
             * @description `stated`: every record the step rests on states it. `unavailable`: no source read states the step; it is listed in its place, never left out, and `reason` says why.
             * @enum {string}
             */
            how: "stated" | "unavailable";
            /**
             * @description The vote, named so the vote answers and the MCP tool `parliament_vote` open it with how each Member voted. A compact answer gives a value once: where an earlier step of the answer holds the same in this field, the field is left out here and `sections.same_as` names it with that step's field (`steps.7.reached` with `steps.3.reached`, steps counted from 0).
             * @default null
             */
            reached?: components["schemas"]["VoteLinkEnd"] | null;
            /**
             * Reason
             * @description Why the step is unavailable; null when stated. A compact answer gives a value once: where an earlier step of the answer holds the same in this field, the field is left out here and `sections.same_as` names it with that step's field (`steps.7.reached` with `steps.3.reached`, steps counted from 0).
             * @default null
             */
            reason?: string | null;
            /**
             * Statement
             * @description What the step says, in plain words.
             */
            statement: string;
            /**
             * Statements
             * @description Each record's statement the step rests on; empty when it rests on none. A compact answer gives a value once: where an earlier step of the answer holds the same in this field, the field is left out here and `sections.same_as` names it with that step's field (`steps.7.reached` with `steps.3.reached`, steps counted from 0).
             */
            statements?: components["schemas"]["TraceStatement"][];
            /**
             * Step
             * @constant
             */
            step: "decision and roll call";
            vote: components["schemas"]["TraceDecisionVote"] | null;
        };
        /** DocumentApplicability */
        DocumentApplicability: {
            /**
             * Class
             * @description Whether this information is official, derived by Regelex, or unavailable.
             */
            class: string;
            /** Deferred By */
            deferred_by: string[];
            /**
             * Flags
             * @description Qualifications and uncertainty that must accompany this information.
             */
            flags: components["schemas"]["ReadingFlag"][];
            /** Not Fixed */
            not_fixed: components["schemas"]["ApplicationStage"][];
            /** Note */
            note: string | null;
            /**
             * Provisions In The Articles The Stated Dates Point To
             * @default null
             */
            provisions_in_the_articles_the_stated_dates_point_to?: components["schemas"]["ApplicationProvision"][] | null;
            /** Reads */
            reads: string | null;
            /** Stages */
            stages: components["schemas"]["ApplicationStage"][];
        };
        /** DocumentAuthor */
        DocumentAuthor: {
            /** Name */
            name: string | null;
            /** Person */
            person: string;
        };
        /** DocumentAvailability */
        DocumentAvailability: {
            /** Checked On */
            checked_on: string | null;
            /** Documents */
            documents: string[];
            /** @default null */
            edition?: components["schemas"]["EditionAvailability"] | null;
            english: components["schemas"]["EnglishAvailability"];
            /** English Formats */
            english_formats: components["schemas"]["ReadingLabel"][];
            /**
             * Exists
             * @description Null means publication has not been established.
             */
            exists: boolean | null;
            /** Languages */
            languages: components["schemas"]["ReadingLabel"][];
            /** Source Last Checked On */
            source_last_checked_on: string | null;
            /**
             * Source Latest Reads
             * @default null
             */
            source_latest_reads?: string | null;
        };
        /**
         * DocumentByCelexLinkEnd
         * @description A document named by its CELEX number, the number EUR-Lex gives a legal document. Ask
         *     this answer for its links with `celex`, or with `work_address` where one is given.
         */
        DocumentByCelexLinkEnd: {
            /**
             * Api
             * @description Its record as JSON, null where none is held.
             */
            api: string | null;
            /** Celex */
            celex: string;
            /**
             * Is
             * @description What this end of the link is, in words.
             */
            is: string;
            /**
             * Page
             * @description Its record page, null where none is held.
             */
            page: string | null;
            /**
             * Title
             * @description The English title or published name of this end where Regelex holds a record stating one; omitted when none is held.
             * @default null
             */
            title?: string | null;
            /** @description The MCP tool and arguments that read its record, null where none is held. */
            tool: components["schemas"]["SuggestedTool"] | null;
            /**
             * Work Address
             * @description The Publications Office's address of the work where Regelex holds no record of it; ask this answer for its links with `work_address`. Null elsewhere, among them wherever the number opens a record.
             */
            work_address: string | null;
        };
        /** DocumentKind */
        DocumentKind: {
            /** @default null */
            base?: components["schemas"]["ConsolidationBase"] | null;
            /**
             * Base Celex
             * @description Canonical base act CELEX for a consolidated version or corrigendum; null for a base document.
             * @default null
             */
            base_celex?: string | null;
            /** Celex */
            celex: string | null;
            /**
             * Class
             * @description Whether this information is official, derived by Regelex, or unavailable.
             */
            class: string;
            /**
             * Consolidation
             * @default null
             */
            consolidation?: string | null;
            /** Corrigendum */
            corrigendum: boolean;
            /**
             * Document Category
             * @description High-level document category derived from official resource types and sector.
             * @enum {string}
             */
            document_category: "legislation" | "proposal" | "preparatory" | "court_document";
            /**
             * Flags
             * @description Qualifications and uncertainty that must accompany this information.
             */
            flags: components["schemas"]["ReadingFlag"][];
            /** Is */
            is: string;
            /**
             * Is Directive
             * @description Whether this document (or its base act) is an EU directive.
             */
            is_directive: boolean;
            /**
             * Kind Label
             * @description Plain-English document type label shared across pages, JSON API and MCP.
             */
            kind_label: string;
            /**
             * Part Of
             * @default null
             */
            part_of?: string[] | null;
            /**
             * Resource Type Labels
             * @description English labels for `resource_types` from the Publications Office's `authority/resource-type` vocabulary, in order; null where a code is not listed.
             */
            resource_type_labels: (string | null)[];
            /** Resource Types */
            resource_types: string[];
            /** Sector */
            sector: string | null;
        };
        /** DocumentLink */
        DocumentLink: {
            /**
             * Basis
             * @default null
             */
            basis?: components["schemas"]["LegalBasisProvision"][] | null;
            /**
             * End Without Start
             * @default null
             */
            end_without_start?: string[] | null;
            /**
             * From
             * @default null
             */
            from?: string[] | null;
            /**
             * Reads
             * @default null
             */
            reads?: string | null;
            /**
             * Role
             * @default null
             */
            role?: string[] | null;
            /**
             * Role Says
             * @default null
             */
            role_says?: string[] | null;
            /**
             * Until
             * @default null
             */
            until?: string[] | null;
            /**
             * Where
             * @default null
             */
            where?: string[] | null;
            work: components["schemas"]["RelatedDocument"];
        };
        /** DocumentLinkGroup */
        DocumentLinkGroup: {
            /**
             * Counted
             * @default null
             */
            counted?: {
                [key: string]: number;
            } | null;
            /** Kind */
            kind: string;
            /**
             * Links
             * @default null
             */
            links?: components["schemas"]["DocumentLink"][] | null;
            /**
             * More
             * @description Documents after the current page.
             * @default null
             */
            more?: number | null;
            /**
             * N
             * @description Total listed documents of this relationship kind.
             */
            n: number;
        };
        /**
         * DocumentLinkQualifiers
         * @description The dates, role, place and legal basis stated in a document relationship.
         */
        DocumentLinkQualifiers: {
            /**
             * Basis
             * @default null
             */
            basis?: components["schemas"]["LegalBasisProvision"][] | null;
            /**
             * End Without Start
             * @default null
             */
            end_without_start?: string[] | null;
            /**
             * From
             * @default null
             */
            from?: string[] | null;
            /**
             * Role
             * @default null
             */
            role?: string[] | null;
            /**
             * Role Says
             * @default null
             */
            role_says?: string[] | null;
            /**
             * Until
             * @default null
             */
            until?: string[] | null;
            /**
             * Where
             * @default null
             */
            where?: string[] | null;
        };
        /** DocumentLinksResponse */
        DocumentLinksResponse: {
            /**
             * Direction
             * @enum {string}
             */
            direction: "in" | "out";
            /** Links */
            links: {
                [key: string]: components["schemas"]["DocumentLinkGroup"];
            };
            /** Offset */
            offset: number;
            /**
             * Requested
             * @description Requested legal document identifier, normalized to its canonical spelling.
             */
            requested: string;
        };
        /** DocumentNamingProcedure */
        DocumentNamingProcedure: {
            /** Celex */
            celex: string | null;
            /**
             * Link
             * @description Its page, where one opens it.
             */
            link: string | null;
            /** Stated As */
            stated_as: components["schemas"]["DocumentProcedureStatement"][];
            /** Stated By */
            stated_by: string;
            /** Work */
            work: string;
        };
        /** DocumentProcedureStatement */
        DocumentProcedureStatement: {
            /** In */
            in: string;
            /** Stated */
            stated: string;
        };
        /**
         * DocumentSearchPassage
         * @description A passage from a document, without implying that the document is an EU act.
         */
        DocumentSearchPassage: {
            document: components["schemas"]["PassageDocument"];
            /**
             * Edition
             * @description Source-stated edition or the official edition address.
             */
            edition: string;
            /**
             * Language
             * @description Original edition language; und when not established.
             */
            language: string;
            location: components["schemas"]["PassageLocation"];
            /**
             * Match Basis
             * @enum {string}
             */
            match_basis: "words" | "meaning" | "words and meaning";
            /** Qualifications */
            qualifications: string[];
            /**
             * Rank
             * @description Word-match rank; zero for a meaning-only match.
             */
            rank: number;
            /** Snippet */
            snippet: string;
        };
        /** DocumentShortTitle */
        DocumentShortTitle: {
            /**
             * Class
             * @description Whether this information is official, derived by Regelex, or unavailable.
             */
            class: string;
            /**
             * Display Name
             * @description Primary short name formatted for display (for example GDPR, PPWR).
             */
            display_name: string;
            /**
             * Flags
             * @description Qualifications and uncertainty that must accompany this information.
             */
            flags: components["schemas"]["ReadingFlag"][];
            /** Names */
            names: string[];
            /** Short Title */
            short_title: string;
            /** Stated By */
            stated_by: string;
        };
        /** DocumentTitle */
        DocumentTitle: {
            /**
             * Class
             * @description Whether this information is official, derived by Regelex, or unavailable.
             */
            class: string;
            /**
             * Display Title
             * @description Single-line normalized English title with '#' delimiters and non-breaking spaces cleaned for display.
             */
            display_title: string | null;
            /**
             * Flags
             * @description Qualifications and uncertainty that must accompany this information.
             */
            flags: components["schemas"]["ReadingFlag"][];
            /** Lines */
            lines: string[];
            /** Title */
            title: string | null;
        };
        /** DocumentValidity */
        DocumentValidity: {
            /**
             * Class
             * @description Whether this information is official, derived by Regelex, or unavailable.
             */
            class: string;
            /** End Date */
            end_date: string | null;
            /** Ended */
            ended: boolean;
            /**
             * Ends
             * @default null
             */
            ends?: components["schemas"]["TypedLegalDate"][] | null;
            /**
             * Flags
             * @description Qualifications and uncertainty that must accompany this information.
             */
            flags: components["schemas"]["ReadingFlag"][];
            /** In Force Stated */
            in_force_stated: string[];
            /** In Force Stated Means */
            in_force_stated_means: string;
            /**
             * Never In Force
             * @default null
             */
            never_in_force?: boolean | null;
            /**
             * Validity Statements
             * @default null
             */
            validity_statements?: components["schemas"]["ValidityStatement"][] | null;
        };
        /**
         * DocumentVersion
         * @description An official published version. Its date is not a per-provision application date.
         */
        DocumentVersion: {
            /**
             * Celex
             * @default null
             */
            celex?: string | null;
            /**
             * Consolidates
             * @default null
             */
            consolidates?: string[] | null;
            /**
             * Created
             * @default null
             */
            created?: string | null;
            /**
             * Date
             * @default null
             */
            date?: string | null;
            /**
             * Date Document
             * @default null
             */
            date_document?: string | null;
            /** @default null */
            entry_into_force?: components["schemas"]["EntryIntoForce"] | null;
            /**
             * Label
             * @description Regelex's name for this version, never the source's: "as adopted" for the act as the Official Journal published it, "this consolidated version" for a consolidated version asked for by its own number, and "first consolidated version" for at most one consolidated version, given only where the list of versions the Publications Office states is held whole, none is undated, no other version shares its date and it states the consolidation layer "000"; null otherwise, which does not mean it is not the first.
             * @default null
             */
            label?: string | null;
            /**
             * Language Tags
             * @description Two-letter ISO 639-1 language tags matching `languages` (for example en, pl).
             * @default null
             */
            language_tags?: string[] | null;
            /**
             * Languages
             * @default null
             */
            languages?: string[] | null;
            /**
             * Layer
             * @default null
             */
            layer?: string | null;
            /**
             * Reads
             * @default null
             */
            reads?: string | null;
            /**
             * Version
             * @default null
             */
            version?: string | null;
            /**
             * Work
             * @default null
             */
            work?: string | null;
        };
        /** DocumentVersions */
        DocumentVersions: {
            as_adopted: components["schemas"]["DocumentVersion"];
            /**
             * Class
             * @description Whether this information is official, derived by Regelex, or unavailable.
             */
            class: string;
            /**
             * Consolidated
             * @default null
             */
            consolidated?: components["schemas"]["DocumentVersion"][] | null;
            coverage: components["schemas"]["VersionCoverage"];
            /**
             * Flags
             * @description Qualifications and uncertainty that must accompany this information.
             */
            flags: components["schemas"]["ReadingFlag"][];
            /**
             * Revisions
             * @default null
             */
            revisions?: components["schemas"]["DocumentVersion"][] | null;
            /**
             * Undated
             * @default null
             */
            undated?: components["schemas"]["DocumentVersion"][] | null;
        };
        /** DocumentWording */
        DocumentWording: {
            /**
             * Address
             * @default null
             */
            address?: string | null;
            /**
             * Changes
             * @default null
             */
            changes?: components["schemas"]["SourceMarkedChange"][] | null;
            /**
             * Class
             * @description Whether this information is official, derived by Regelex, or unavailable.
             */
            class: string;
            /**
             * Flags
             * @default null
             */
            flags?: components["schemas"]["ReadingFlag"][] | null;
            /**
             * Format
             * @description Source file format, not requested output format.
             * @default null
             */
            format?: string | null;
            /**
             * Manifestation
             * @default null
             */
            manifestation?: string | null;
            /**
             * Markdown
             * @default null
             */
            markdown?: string | null;
            /**
             * Reads
             * @default null
             */
            reads?: string | null;
            /**
             * Structure
             * @default null
             */
            structure?: components["schemas"]["StructuredWordingNode"][] | null;
            /**
             * Text
             * @default null
             */
            text?: string | null;
            /** @default null */
            unit?: components["schemas"]["WordingUnit"] | null;
            /**
             * Version
             * @default null
             */
            version?: string | null;
        };
        /**
         * DocumentWordingAvailability
         * @description Whether readable English wording is available here, its public links, or an explanation
         *     of its absence.
         */
        DocumentWordingAvailability: {
            /**
             * Api
             * @default null
             */
            api?: string | null;
            /** @default null */
            availability?: components["schemas"]["ContextDocumentAvailability"] | null;
            /**
             * Flags
             * @default null
             */
            flags?: components["schemas"]["ContextFlag"][] | null;
            /**
             * Format
             * @default null
             */
            format?: string | null;
            /**
             * Held
             * @description Readable English wording is available in this service.
             */
            held: boolean;
            /**
             * Page
             * @default null
             */
            page?: string | null;
            /**
             * Pages
             * @default null
             */
            pages?: number | null;
            /**
             * Reads
             * @default null
             */
            reads?: string | null;
            /**
             * Units
             * @default null
             */
            units?: number | null;
        };
        /** EditionAvailability */
        EditionAvailability: {
            language: components["schemas"]["ReadingLabel"];
            /** Reads */
            reads: string;
            /** Source Material Retrieved */
            source_material_retrieved: boolean;
            /** Status */
            status: string;
        };
        /**
         * EescFileLinkEnd
         * @description An internal file reference of the European Economic and Social Committee.
         */
        EescFileLinkEnd: {
            /**
             * Eesc File
             * @description The European Economic and Social Committee file reference, for example SOC/573.
             */
            eesc_file: string;
            /**
             * Is
             * @description What this end of the link is, in words.
             */
            is: string;
            /**
             * Title
             * @description The English title or published name of this end where Regelex holds a record stating one; omitted when none is held.
             * @default null
             */
            title?: string | null;
        };
        /**
         * EnclosingWordingUnit
         * @description A unit another lies in, as the held wording states it.
         */
        EnclosingWordingUnit: {
            /** Address */
            address: string;
            /** Heading */
            heading: string | null;
            /**
             * Name
             * @description The unit's name in words, as Regelex's pages cite it: 'Article 5, paragraph 1, point (f)', in English whatever wording language is asked. An annex numbered by its position, and a unit at the top level numbered by its position, read by the number their text states ('ANNEX XXIIIB, point (1)'), as the edition asked states it, so that part of a name is in the language of the wording; any other unit numbered by its position reads by its place ('Annex I, first section, point (3)'). A stated number that is only a sign (a dash, asterisks) or a lead-in ('Re:') names nothing, and such a unit reads by its place. A unit numbered by its position whose address holds no place a reader could count reads by its noun alone: an annex whose text states no number that names it ('an annex'), and a unit in a run of repeated numbers after the first ('second list, a point'). A unit whose number the text states again at the same place says which occurrence it is ('Annex I, Appendix 3, point (1) (second occurrence)', 'Appendix 1 (second occurrence)').
             */
            name: string;
            /** Number Stated */
            number_stated: string | null;
        };
        /** EnglishAvailability */
        EnglishAvailability: {
            /** Reads */
            reads: string;
            /** Source Material Retrieved */
            source_material_retrieved: boolean;
            /**
             * Status
             * @description English reading availability; unknown is not nonexistence.
             */
            status: string;
        };
        /** EnglishEdition */
        EnglishEdition: {
            /**
             * Class
             * @description Whether this information is official, derived by Regelex, or unavailable.
             */
            class: string;
            /** English */
            english: boolean | null;
            /**
             * Reads
             * @default null
             */
            reads?: string | null;
        };
        /** EntryIntoForce */
        EntryIntoForce: {
            /**
             * Class
             * @description Whether this information is official, derived by Regelex, or unavailable.
             */
            class: string;
            /** Date */
            date: string | null;
            /**
             * Flags
             * @description Qualifications and uncertainty that must accompany this information.
             */
            flags: components["schemas"]["ReadingFlag"][];
            /** Type */
            type: string | null;
        };
        /**
         * EventActivityTypeLinkEnd
         * @description The source vocabulary term describing what kind of event occurred.
         */
        EventActivityTypeLinkEnd: {
            /**
             * Is
             * @description What this end of the link is, in words.
             */
            is: string;
            /**
             * Link
             * @description The official vocabulary address of the activity type.
             */
            link: string;
            /**
             * Title
             * @description The English title or published name of this end where Regelex holds a record stating one; omitted when none is held.
             * @default null
             */
            title?: string | null;
        };
        /** ExplainedDocumentLink */
        ExplainedDocumentLink: {
            /** Document */
            document: string;
            /** Link */
            link: string | null;
            /** Reads */
            reads: string;
            /**
             * Transcript Page
             * @default null
             */
            transcript_page?: string | null;
        };
        /** FeedbackHelp */
        FeedbackHelp: {
            /** Api */
            api: string;
            /** Page */
            page: string;
            /** Tool */
            tool: string;
        };
        /** FeedbackReceipt */
        FeedbackReceipt: {
            /** Duplicate */
            duplicate: boolean;
            /** Reads */
            reads: string;
            /** Receipt */
            receipt: string;
            /** Received */
            received: boolean;
        };
        /** FeedbackResponseLinkEnd */
        FeedbackResponseLinkEnd: {
            /** Api */
            api: string;
            /** Feedback Response */
            feedback_response: string;
            /**
             * Is
             * @description What this end of the link is, in words.
             */
            is: string;
            /** Page */
            page: string;
            /**
             * Title
             * @description The English title or published name of this end where Regelex holds a record stating one; omitted when none is held.
             * @default null
             */
            title?: string | null;
        };
        /** FeedbackSubmission */
        FeedbackSubmission: {
            /**
             * Kind
             * @enum {string}
             */
            kind: "bug" | "document" | "feature" | "general";
            /** Message */
            message: string;
            /** Reference */
            reference?: string | null;
            /** Reply Email */
            reply_email?: string | null;
        };
        /** FreshnessGap */
        FreshnessGap: {
            /** Days */
            days: string[];
            /** Reads */
            reads: string;
        };
        /**
         * HowKnown
         * @description How a value of a vote answer is known: stated by Parliament's record; Regelex's
         *     reading, with its method and measured error rate, never a statement of Parliament's; or
         *     unavailable, with the reason. For a vote item: stated by the decision from 15 January
         *     2024, Regelex's reading before then.
         */
        HowKnown: {
            /**
             * Error Rate
             * @description Only on `our reading`: the share of such readings found wrong in a checked sample, with how it was measured and when.
             * @default null
             */
            error_rate?: string | null;
            /**
             * How
             * @description `stated`: Parliament's record states it. `our reading`: Regelex works it out (`method`, `error_rate`). `unavailable`: none is given (`reason`).
             * @enum {string}
             */
            how: "stated" | "our reading" | "unavailable";
            /**
             * Method
             * @description Only on `our reading`: how Regelex read it, in plain words.
             * @default null
             */
            method?: string | null;
            /**
             * Reason
             * @description Why none is given; null otherwise.
             */
            reason: string | null;
            /**
             * Stated By
             * @description Who states it, or who makes the reading.
             */
            stated_by: string;
        };
        /** HowReadingsAreAskedFor */
        HowReadingsAreAskedFor: {
            /**
             * Api
             * @description Each reading of the text adopted's amendments, as JSON.
             */
            api: string;
            /** @description The MCP tool and arguments that give them. */
            tool: components["schemas"]["SuggestedTool"];
        };
        /** HowTraceFromAmendmentIsAsked */
        HowTraceFromAmendmentIsAsked: {
            /**
             * Api
             * @description The trace from that amendment, as JSON.
             */
            api: string;
            /** @description The MCP tool and arguments that give it. */
            tool: components["schemas"]["SuggestedTool"];
        };
        /** IdentifiedMember */
        IdentifiedMember: {
            /** Api */
            api: string;
            /**
             * Is
             * @description What this end of the link is, in words.
             */
            is: string;
            /** Link */
            link: string;
            /**
             * @description Official dated mandates and affiliations when expanded.
             * @default null
             */
            memberships?: components["schemas"]["MemberMemberships"] | null;
            /** Name */
            name: string | null;
            /** Named By */
            named_by: string | null;
            /** Page */
            page: string;
            /** Person */
            person: string;
            /**
             * @description Present when expanded.
             * @default null
             */
            procedures?: components["schemas"]["MemberProceduresPage"] | null;
            /** Procedures Api */
            procedures_api: string;
            /** Relations Api */
            relations_api: string;
            /**
             * Title
             * @description The English title or published name of this end where Regelex holds a record stating one; omitted when none is held.
             * @default null
             */
            title?: string | null;
        };
        /** InboundDocumentLinks */
        InboundDocumentLinks: {
            /**
             * By Link
             * @default null
             */
            by_link?: {
                [key: string]: components["schemas"]["DocumentLinkGroup"];
            } | null;
            completeness: components["schemas"]["LinkCoverage"];
        };
        /** InitiativeLinkEnd */
        InitiativeLinkEnd: {
            /** Api */
            api: string;
            /** Initiative */
            initiative: string;
            /**
             * Is
             * @description What this end of the link is, in words.
             */
            is: string;
            /** Page */
            page: string;
            /**
             * Title
             * @description The English title or published name of this end where Regelex holds a record stating one; omitted when none is held.
             * @default null
             */
            title?: string | null;
            tool: components["schemas"]["SuggestedTool"];
        };
        /** InitiativeRecordLinkEnd */
        InitiativeRecordLinkEnd: {
            /** Initiative Record */
            initiative_record: string;
            /**
             * Is
             * @description What this end of the link is, in words.
             */
            is: string;
            /** Link */
            link: string;
            /**
             * Title
             * @description The English title or published name of this end where Regelex holds a record stating one; omitted when none is held.
             * @default null
             */
            title?: string | null;
        };
        JsonValue: unknown;
        /** LanguageFormats */
        LanguageFormats: {
            /** Formats */
            formats: string[];
            /** Language */
            language: string;
        };
        /**
         * LanguagesAndFormats
         * @description Every language and format the source lists for the document. A file not held here is
         *     still published by the source; nothing listed here implies that an unlisted one does not
         *     exist.
         */
        LanguagesAndFormats: {
            /**
             * Listed
             * @description Null means the source's list has not been read here yet, not that it is empty; absent when a compact answer leaves it out (named in sections.left_out).
             * @default null
             */
            listed?: components["schemas"]["ListedFile"][] | null;
            /** Reads */
            reads: string;
        };
        /** LaterApplication */
        LaterApplication: {
            /** Act */
            act: string;
            /** Applies From */
            applies_from: string;
            /** Reads */
            reads: string;
            /** Regions */
            regions: number;
        };
        /** LegalBasisProvision */
        LegalBasisProvision: {
            /**
             * Address
             * @default null
             */
            address?: string | null;
            /**
             * Address Note
             * @default null
             */
            address_note?: string | null;
            /**
             * Article
             * @default null
             */
            article?: string | null;
            /** Code */
            code: string;
            /**
             * Label
             * @default null
             */
            label?: string | null;
            /**
             * Provision
             * @default null
             */
            provision?: string | null;
            /**
             * Readings
             * @default null
             */
            readings?: string[] | null;
            /**
             * Reads
             * @default null
             */
            reads?: string | null;
            /**
             * Stated Article
             * @default null
             */
            stated_article?: string | null;
        };
        /** LegalBasisReading */
        LegalBasisReading: {
            /**
             * Celex
             * @default null
             */
            celex?: string | null;
            /**
             * Protocol
             * @default null
             */
            protocol?: number | null;
            /**
             * Treaty
             * @default null
             */
            treaty?: string | null;
            /**
             * Version
             * @default null
             */
            version?: string | null;
        };
        /** LinkCoverage */
        LinkCoverage: {
            /**
             * As Of
             * @default null
             */
            as_of?: string | null;
            /**
             * Class
             * @description Whether this information is official, derived by Regelex, or unavailable.
             */
            class: string;
            /**
             * Complete
             * @default null
             */
            complete?: boolean | null;
            /**
             * Fetched
             * @default null
             */
            fetched?: number | null;
            /**
             * Flags
             * @default null
             */
            flags?: components["schemas"]["ReadingFlag"][] | null;
            /**
             * Listed In Part
             * @default null
             */
            listed_in_part?: string[] | null;
            /**
             * Not Fetched
             * @default null
             */
            not_fetched?: number | null;
            /**
             * Reads
             * @default null
             */
            reads?: string | null;
            /**
             * Stated
             * @default null
             */
            stated?: number | null;
        };
        /** LinkedConsultation */
        LinkedConsultation: {
            /** Consultation */
            consultation: string;
            /** Held */
            held: boolean;
            /** How */
            how: string[];
        };
        /**
         * LinkedNationalAct
         * @description One held official national act matched to a notified implementing measure.
         */
        LinkedNationalAct: {
            /**
             * Act Key
             * @description Canonical native identifier of the held national act.
             */
            act_key: string;
            /**
             * How
             * @description `stated` when matched by exact identical ELI or official Member State identifier; `our reading` when matched by canonicalizing an official national identifier.
             * @enum {string}
             */
            how: "stated" | "our reading";
            /**
             * Jurisdiction
             * @description ISO 3166-1 alpha-2 jurisdiction code of the held national act.
             */
            jurisdiction: string;
            /**
             * Method
             * @description Plain-English matching method when `how` is `our reading`; null when `how` is `stated`.
             * @default null
             */
            method?: string | null;
            /**
             * Official Url
             * @description Official government publisher URL for the held national act.
             */
            official_url: string;
            /**
             * Regelex Api Url
             * @description Regelex JSON API path to read the full text of this held national act.
             */
            regelex_api_url: string;
            /**
             * Title
             * @description Official full title of the held national act.
             */
            title: string;
        };
        /** LinkedProcedure */
        LinkedProcedure: {
            /** How */
            how: string[];
            /** Procedure */
            procedure: string;
        };
        /**
         * LinkEvidence
         * @description Where one record states the link.
         */
        LinkEvidence: {
            /**
             * Link
             * @description The publisher's own address of the record.
             */
            link: string;
            /**
             * Read On
             * @description The day Regelex read the record from its publisher, in Brussels; not the day the record was published or last changed. Null when the day is not established.
             */
            read_on: string | null;
            /**
             * Record
             * @description The record, in words.
             */
            record: string;
            /**
             * Stated Value
             * @description The value as stated, or null when absent or when the record gives no public address for the value.
             */
            stated_value: string | null;
        };
        /** LinkKindCount */
        LinkKindCount: {
            /**
             * Category
             * @description High-level legal ontology category for this link kind.
             * @enum {string}
             */
            category: "amendments" | "trace" | "case_law" | "citations" | "votes_people" | "consultations" | "other";
            /**
             * In
             * @description Links of this kind to the thing asked.
             */
            in: number;
            /**
             * Kind
             * @description The kind's name; pass it as `kind` to keep only its links.
             */
            kind: string;
            /**
             * Means
             * @description What a link of this kind runs from and to.
             */
            means: string;
            /**
             * Out
             * @description Links of this kind from the thing asked.
             */
            out: number;
        };
        /**
         * LinkOfKind
         * @description One link between the thing asked and one other thing, with every record that states it.
         *     Two records that disagree are two links.
         */
        LinkOfKind: {
            /**
             * @description Only where the link's end on the side asked is a place inside the thing asked: that place (a change to a place in the act asked).
             * @default null
             */
            at?: components["schemas"]["PlaceInActLinkEnd"] | null;
            /**
             * Category
             * @description High-level legal ontology category for this link kind.
             * @enum {string}
             */
            category: "amendments" | "trace" | "case_law" | "citations" | "votes_people" | "consultations" | "other";
            /**
             * Direction
             * @description `out`: from the thing asked to the other. `in`: from the other to it.
             * @enum {string}
             */
            direction: "out" | "in";
            /** Kind */
            kind: string;
            /**
             * Other
             * @description The other end; null when the link is unavailable.
             */
            other: components["schemas"]["PlaceInActLinkEnd"] | components["schemas"]["DocumentByCelexLinkEnd"] | components["schemas"]["ProcedureLinkEnd"] | components["schemas"]["ParliamentPersonLinkEnd"] | components["schemas"]["InitiativeLinkEnd"] | components["schemas"]["PublicationLinkEnd"] | components["schemas"]["CommissionDocumentLinkEnd"] | components["schemas"]["AdvisoryCommitteeDocumentLinkEnd"] | components["schemas"]["ParliamentPeNumberLinkEnd"] | components["schemas"]["InitiativeRecordLinkEnd"] | components["schemas"]["CouncilDocumentLinkEnd"] | components["schemas"]["UnitedNationsDocumentLinkEnd"] | components["schemas"]["CommissionExpertGroupLinkEnd"] | components["schemas"]["CommissionMeetingLinkEnd"] | components["schemas"]["CommissionOfficialAppearanceLinkEnd"] | components["schemas"]["CommissionMeetingListLinkEnd"] | components["schemas"]["FeedbackResponseLinkEnd"] | components["schemas"]["RegisterOrganisationLinkEnd"] | components["schemas"]["ProcedureRecordLinkEnd"] | components["schemas"]["ProcedureStepLinkEnd"] | components["schemas"]["WorkAddressLinkEnd"] | components["schemas"]["ProcedureReferenceLinkEnd"] | components["schemas"]["EventActivityTypeLinkEnd"] | components["schemas"]["ParliamentDocumentLinkEnd"] | components["schemas"]["VoteItemLinkEnd"] | components["schemas"]["VoteLinkEnd"] | components["schemas"]["SittingEventLinkEnd"] | components["schemas"]["VotingListNumberLinkEnd"] | components["schemas"]["AmendmentRangeLinkEnd"] | components["schemas"]["AmendmentInListLinkEnd"] | components["schemas"]["PrintedAnnexNumberLinkEnd"] | components["schemas"]["ResultsOfVotesPlaceLinkEnd"] | components["schemas"]["CourtCaseLinkEnd"] | components["schemas"]["PlenarySessionLinkEnd"] | components["schemas"]["EescFileLinkEnd"] | components["schemas"]["CommissionInternalProcedureLinkEnd"] | null;
            /**
             * @description Only on a link to a place in an act.
             * @default null
             */
            provision_at_place?: components["schemas"]["ProvisionAtPlace"] | null;
            /**
             * Statements
             * @description One for each record that states the link, or that Regelex reads it from. A reading of Regelex's own says `our reading` and gives its method and error rate; a statement of what a source states never does.
             */
            statements: (components["schemas"]["LinkStatement"] | components["schemas"]["ReadingOfRegelex"])[];
        };
        /**
         * LinkStatement
         * @description One record's statement of a link.
         */
        LinkStatement: {
            /**
             * @description Only on a statement of a link of the kind `changes`.
             * @default null
             */
            change?: components["schemas"]["ChangeStated"] | null;
            /**
             * @description Left out of a compact answer unless asked for.
             * @default null
             */
            evidence?: components["schemas"]["LinkEvidence"] | null;
            /**
             * How
             * @description `stated`: copied from a field of the record. `unavailable`: the record expected to state the link does not; or, for a link Regelex reads from what a text adopted prints, the printed heading or number does not name one amendment.
             * @enum {string}
             */
            how: "stated" | "unavailable";
            /**
             * Qualifiers
             * @description The dates, role, place or legal basis that the notice states for this exact relationship. Each item belongs to one source annotation.
             * @default null
             */
            qualifiers?: components["schemas"]["DocumentLinkQualifiers"][] | null;
            /**
             * Reason
             * @description Why the link is unavailable, in words true of what it was read from; null when stated.
             */
            reason: string | null;
            /**
             * Respondent
             * @description On a named organisation’s response, its name as submitted.
             * @default null
             */
            respondent?: string | null;
            /**
             * Stated By
             * @description Who publishes the record.
             */
            stated_by: string;
        };
        /** ListedCourtCase */
        ListedCourtCase: {
            /** Api */
            api: string;
            /** Closed */
            closed: string | null;
            /** Court */
            court: string;
            /** Lodged */
            lodged: string | null;
            /** Name */
            name: string | null;
            /** Number */
            number: string;
            /** Page */
            page: string | null;
            /** Relation To Act */
            relation_to_act: string | null;
            /** Source */
            source: string;
            /** State */
            state: ("pending" | "closed") | null;
            /** State Label */
            state_label: string;
        };
        /** ListedFile */
        ListedFile: {
            /** @description The file format as the source states it. */
            format: components["schemas"]["ReadingLabel"];
            /**
             * Held
             * @description Whether Regelex holds a copy of this file.
             */
            held: boolean;
            /**
             * Languages
             * @description The languages the source states for this file's edition; empty when none is stated.
             */
            languages: components["schemas"]["ReadingLabel"][];
            /**
             * Link
             * @description The official address of the file; null when the source lists this edition with no file to download, such as a print edition.
             */
            link: string | null;
            /** Reads */
            reads: string;
            /**
             * Served
             * @description Whether Regelex serves wording read from this file.
             */
            served: boolean;
        };
        /**
         * ListOfAmendmentsSummarised
         * @description One list of amendments tabled to a document, in a few values.
         */
        ListOfAmendmentsSummarised: {
            /**
             * Amendments
             * @description How many amendments Regelex has read from the list's English Word file; null when none is read, and `reads` says why.
             */
            amendments: number | null;
            list: components["schemas"]["ParliamentDocumentLinkEnd"];
            /**
             * Numbers
             * @description The number the first and the last of those amendments print; null when none is read. The numbers between them are not counted out.
             */
            numbers: (number | null)[] | null;
            /**
             * Reads
             * @description Why no amendment of the list is read: no record of the list is held, its record names no English Word file, the file is not held, or the file prints its amendments in a layout Regelex does not read. Null when they are read.
             */
            reads: string | null;
        };
        /** ListPage */
        ListPage: {
            /** Limit */
            limit: number | null;
            /** Next Offset */
            next_offset: number | null;
            /** Offset */
            offset: number;
            /** Total */
            total: number;
        };
        /**
         * ListsOfAmendmentsStep
         * @description The lists of amendments held records state would change one document, summarised. A
         *     list states what was tabled, never that it was adopted.
         */
        ListsOfAmendmentsStep: {
            /**
             * How
             * @description `stated`: every record the step rests on states it. `unavailable`: no source read states the step; it is listed in its place, never left out, and `reason` says why.
             * @enum {string}
             */
            how: "stated" | "unavailable";
            /**
             * Lists
             * @description A page of the lists. `statements` holds the statements of the lists on the page. A compact answer over MCP gives only as many lists a step as fit after the page's votes, which can be none; `lists_page` says how many, and a page asked for fewer votes gives more.
             */
            lists: components["schemas"]["ListOfAmendmentsSummarised"][];
            /** @description The lists given, of how many: `total`, `offset`, `limit` and `next_offset`, null when none is left. Asked for with `lists_offset`. */
            lists_page: components["schemas"]["ListPage"];
            /**
             * @description The document the lists propose amendments to: a report or a motion tabled for the plenary vote, or a committee's draft report, whose lists were tabled in committee; null when none is reached. A compact answer gives a value once: where an earlier step of the answer holds the same in this field, the field is left out here and `sections.same_as` names it with that step's field (`steps.7.reached` with `steps.3.reached`, steps counted from 0).
             * @default null
             */
            reached?: components["schemas"]["ParliamentDocumentLinkEnd"] | null;
            /**
             * Reason
             * @description Why the step is unavailable; null when stated. A compact answer gives a value once: where an earlier step of the answer holds the same in this field, the field is left out here and `sections.same_as` names it with that step's field (`steps.7.reached` with `steps.3.reached`, steps counted from 0).
             * @default null
             */
            reason?: string | null;
            /**
             * Statement
             * @description What the step says, in plain words.
             */
            statement: string;
            /**
             * Statements
             * @description Each record's statement the step rests on; empty when it rests on none. A compact answer gives a value once: where an earlier step of the answer holds the same in this field, the field is left out here and `sections.same_as` names it with that step's field (`steps.7.reached` with `steps.3.reached`, steps counted from 0).
             */
            statements?: components["schemas"]["TraceStatement"][];
            /**
             * Step
             * @constant
             */
            step: "lists of amendments";
        };
        /** MatchedTitle */
        MatchedTitle: {
            /** Title */
            title: string;
            /** Title In */
            title_in: string;
        };
        /** MeetingMinutes */
        MeetingMinutes: {
            /** Available */
            available: boolean;
            /** Language */
            language: string | null;
            /** Url */
            url: string | null;
            wording: components["schemas"]["DocumentWording"] | null;
        };
        /** MeetingOfficial */
        MeetingOfficial: {
            /** Name */
            name: string;
            /** Official Appearance */
            official_appearance: string;
            /** Page */
            page: string;
            /** Role */
            role: string | null;
        };
        /** MeetingOrganisation */
        MeetingOrganisation: {
            /** Name */
            name: string | null;
            /** Page */
            page: string | null;
            /** Register Number */
            register_number: string | null;
        };
        /** MeetingsPage */
        MeetingsPage: {
            /** Limit */
            limit: number;
            /** Next Offset */
            next_offset: number | null;
            /** Offset */
            offset: number;
            /** Total */
            total: number;
        };
        /** MemberAffiliations */
        MemberAffiliations: {
            /** Political Groups */
            political_groups: string[];
            /**
             * Reads
             * @default null
             */
            reads?: string | null;
        };
        /** MemberCountry */
        MemberCountry: {
            /** Code */
            code: string;
            /** Label */
            label: string;
        };
        /** MemberCurrentAffiliations */
        MemberCurrentAffiliations: {
            /** Countries */
            countries: components["schemas"]["MemberCountry"][];
            /** National Parties */
            national_parties: components["schemas"]["MemberOrganisationSummary"][];
            /** Political Groups */
            political_groups: components["schemas"]["MemberOrganisationSummary"][];
            /** Terms */
            terms: number[];
        };
        /** MemberDatedAffiliation */
        MemberDatedAffiliation: {
            /** Code */
            code: string | null;
            /** End */
            end: string | null;
            /** Id */
            id: string | null;
            /** Name */
            name: string | null;
            /** Start */
            start: string;
        };
        /** MemberGroupAlignment */
        MemberGroupAlignment: {
            /** Aligned Percent */
            aligned_percent: number | null;
            /** Aligned Votes */
            aligned_votes: number;
            /** Compared Votes */
            compared_votes: number;
            /** Different Percent */
            different_percent: number | null;
            /** Different Votes */
            different_votes: number;
            /** Group Tie Votes */
            group_tie_votes: number;
            /** Groups Observed */
            groups_observed: string[];
            how: components["schemas"]["HowKnown"];
            /** Largest Breaks */
            largest_breaks: components["schemas"]["MemberGroupBreak"][];
            /** Non Attached Votes */
            non_attached_votes: number;
            /** Without Annex Votes */
            without_annex_votes: number;
        };
        /** MemberGroupBreak */
        MemberGroupBreak: {
            /** Date */
            date: string | null;
            /** Group Majority Count */
            group_majority_count: number;
            /** Group Majority Percent */
            group_majority_percent: number;
            /** Group Majority Position */
            group_majority_position: string;
            /** Group Majority Position Label */
            group_majority_position_label: string;
            /** Group Voting Total */
            group_voting_total: number;
            /** Member Group */
            member_group: string;
            /** Member Position */
            member_position: string;
            /** Member Position Label */
            member_position_label: string;
            /** Outcome */
            outcome: string | null;
            /** Outcome Label */
            outcome_label: string | null;
            /** Procedures */
            procedures: string[];
            /** Title */
            title: string | null;
            /** Vote */
            vote: string;
        };
        /** MemberIntendedPosition */
        MemberIntendedPosition: {
            /** Position */
            position: string;
            /** Position Label */
            position_label: string;
        };
        /** MemberMandate */
        MemberMandate: {
            /** Countries */
            countries: components["schemas"]["MemberCountry"][];
            /** End */
            end: string | null;
            /** Organisation */
            organisation: string | null;
            /** Start */
            start: string;
            /** Term */
            term: number | null;
        };
        /** MemberMemberships */
        MemberMemberships: {
            current: components["schemas"]["MemberCurrentAffiliations"];
            /** Held */
            held: boolean;
            /** Is Active Member */
            is_active_member: boolean;
            /** Mandates */
            mandates: components["schemas"]["MemberMandate"][];
            /** National Parties */
            national_parties: components["schemas"]["MemberDatedAffiliation"][];
            /** Political Groups */
            political_groups: components["schemas"]["MemberDatedAffiliation"][];
            /** Read On */
            read_on: string | null;
            /** Reads */
            reads: string;
            /** Stated By */
            stated_by: string;
        };
        /** MemberObservatoryOccurrence */
        MemberObservatoryOccurrence: {
            /**
             * Api
             * @default null
             */
            api?: string | null;
            /**
             * Committee
             * @default null
             */
            committee?: string | null;
            /**
             * Committee Name
             * @default null
             */
            committee_name?: string | null;
            /**
             * Committee Notes
             * @default null
             */
            committee_notes?: string[] | null;
            /**
             * Configuration
             * @default null
             */
            configuration?: string | null;
            /**
             * Date
             * @default null
             */
            date?: string | null;
            /**
             * Dg
             * @default null
             */
            dg?: string | null;
            /**
             * Group
             * @default null
             */
            group?: string | null;
            /** Heading */
            heading: string | null;
            /** Institution */
            institution: string;
            /** Link */
            link: string | null;
            /**
             * Meeting
             * @default null
             */
            meeting?: string | null;
            /**
             * Name
             * @default null
             */
            name?: string | null;
            /**
             * Person
             * @default null
             */
            person?: string | null;
            /**
             * Role
             * @default null
             */
            role?: string | null;
            source_statement: components["schemas"]["LinkStatement"];
            /**
             * Stated
             * @default null
             */
            stated?: string | null;
            /**
             * Statement
             * @default null
             */
            statement?: string | null;
        };
        /** MemberObservatoryRole */
        MemberObservatoryRole: {
            /**
             * Api
             * @default null
             */
            api?: string | null;
            /**
             * Committee
             * @default null
             */
            committee?: string | null;
            /**
             * Committee Name
             * @default null
             */
            committee_name?: string | null;
            /**
             * Committee Notes
             * @default null
             */
            committee_notes?: string[] | null;
            /**
             * Configuration
             * @default null
             */
            configuration?: string | null;
            /**
             * Date
             * @default null
             */
            date?: string | null;
            /**
             * Dg
             * @default null
             */
            dg?: string | null;
            /**
             * Group
             * @default null
             */
            group?: string | null;
            /** Heading */
            heading: string | null;
            /** Institution */
            institution: string;
            /** Link */
            link: string | null;
            /**
             * Meeting
             * @default null
             */
            meeting?: string | null;
            /**
             * Name
             * @default null
             */
            name?: string | null;
            /**
             * Person
             * @default null
             */
            person?: string | null;
            /** Procedure */
            procedure: string;
            /**
             * Role
             * @default null
             */
            role?: string | null;
            /**
             * Stated
             * @default null
             */
            stated?: string | null;
            /**
             * Statement
             * @default null
             */
            statement?: string | null;
            /** Title */
            title: string | null;
            /**
             * Titles In Other Languages
             * @default null
             */
            titles_in_other_languages?: components["schemas"]["TranslatedTitle"][] | null;
        };
        /** MemberOrganisationSummary */
        MemberOrganisationSummary: {
            /** Code */
            code: string | null;
            /** Id */
            id: string | null;
            /** Name */
            name: string | null;
        };
        /** MemberParliamentOccurrence */
        MemberParliamentOccurrence: {
            /** Committee */
            committee: string | null;
            /** Date */
            date: string | null;
            /** Group */
            group: string | null;
            /** Role */
            role: string | null;
            /** Role Label */
            role_label: string | null;
            source_statement: components["schemas"]["LinkStatement"];
            /** Stage */
            stage: string | null;
            /** Stage Label */
            stage_label: string | null;
            /** Term */
            term: number | null;
        };
        /** MemberProcedureRole */
        MemberProcedureRole: {
            /** Committee */
            committee: string | null;
            /** Date */
            date: string | null;
            /** Group */
            group: string | null;
            /** Procedure */
            procedure: string;
            /** Role */
            role: string | null;
            /** Role Label */
            role_label: string | null;
            /** Stage */
            stage: string | null;
            /** Stage Label */
            stage_label: string | null;
            /** Term */
            term: number | null;
            /** Title */
            title: string | null;
            /**
             * Titles In Other Languages
             * @default null
             */
            titles_in_other_languages?: components["schemas"]["TranslatedTitle"][] | null;
        };
        /** MemberProceduresPage */
        MemberProceduresPage: {
            /** Items */
            items: components["schemas"]["ProcedureNamingMember"][];
            /**
             * Next
             * @description The next page with the same options, or null at the end.
             */
            next: string | null;
            /** Person */
            person: string;
        };
        /** MembershipCount */
        MembershipCount: {
            /** Code */
            code: string | null;
            /** Counts */
            counts: {
                [key: string]: number;
            };
            /** Label */
            label: string | null;
        };
        /** MembershipCounts */
        MembershipCounts: {
            /** Political Groups */
            political_groups: components["schemas"]["MembershipCount"][];
        };
        /** MembershipOrganisation */
        MembershipOrganisation: {
            /** Id */
            id: string;
            /** Label */
            label: string;
            /** Name */
            name: string | null;
            /** @default null */
            source?: components["schemas"]["MembershipSource"] | null;
        };
        /** MembershipSource */
        MembershipSource: {
            /** Read On */
            read_on: string | null;
            /** Url */
            url: string;
            /** Verified On */
            verified_on: string | null;
        };
        /** MembershipSources */
        MembershipSources: {
            /** Members */
            members: {
                [key: string]: components["schemas"]["MembershipSource"];
            };
        };
        /**
         * MemberStateTransposition
         * @description National implementing measures grouped for one EU Member State.
         */
        MemberStateTransposition: {
            /**
             * Country Code
             * @description ISO 3166-1 alpha-2 country code of the EU Member State (for example DE, FR).
             */
            country_code: string;
            /**
             * Country Code Iso3
             * @description Publications Office three-letter authority country code (for example DEU, FRA).
             */
            country_code_iso3: string;
            /**
             * Country Name
             * @description English name of the EU Member State.
             */
            country_name: string;
            /**
             * How
             * @description `stated` when at least one national implementing measure is held for this Member State; `unavailable` when none is held (which does not establish nonexistence).
             * @enum {string}
             */
            how: "stated" | "unavailable";
            /**
             * Measure Count
             * @description Number of stated national implementing measures held for this Member State.
             */
            measure_count: number;
            /**
             * Measures
             * @description Stated national implementing measures held for this Member State.
             */
            measures: components["schemas"]["TranspositionMeasure"][];
            /**
             * Unavailable Reason
             * @description Explanation when `how` is `unavailable`; null when measures are stated.
             * @default null
             */
            unavailable_reason?: string | null;
        };
        /** MemberVotingSummary */
        MemberVotingSummary: {
            /** Abstention */
            abstention: number;
            /** Against */
            against: number;
            /** Caveat */
            caveat: string;
            /** Corrections Noted */
            corrections_noted: number;
            /** Favor */
            favor: number;
            group_alignment: components["schemas"]["MemberGroupAlignment"];
            /** Latest Sitting Held */
            latest_sitting_held: string | null;
            /** Person */
            person: string;
            /** Sittings Voted */
            sittings_voted: number;
            /** Stated By */
            stated_by: string;
            /** Votes Cast */
            votes_cast: number;
            /** Window Days */
            window_days: number;
            /** Window End */
            window_end: string | null;
            /** Window Start */
            window_start: string | null;
        };
        /** NamedCommissioner */
        NamedCommissioner: {
            /** Name */
            name: string | null;
            /** Named By */
            named_by: string;
            /** Procedures */
            procedures: components["schemas"]["CommissionerProcedureRole"][];
        };
        /** NamedMember */
        NamedMember: {
            /** Api */
            api: string;
            /** Name */
            name: string | null;
            /** Named By */
            named_by: string;
            /** Observatory */
            observatory: components["schemas"]["MemberObservatoryRole"][];
            /** Parliament */
            parliament: components["schemas"]["MemberProcedureRole"][];
            /** Person */
            person: string;
        };
        /** NamedOrganisationResponse */
        NamedOrganisationResponse: {
            /** Consultation */
            consultation: string | null;
            /**
             * Consultation Reads
             * @default null
             */
            consultation_reads?: string | null;
            /** Date */
            date: string | null;
            /** Publication */
            publication: string;
            /** Stated */
            stated: string;
            /** Url */
            url: string | null;
        };
        /** NamedRespondentOrganisation */
        NamedRespondentOrganisation: {
            /** Consultations Held */
            consultations_held: number;
            /** Kind */
            kind: string | null;
            /** Kind Label */
            kind_label: string | null;
            /** Named By */
            named_by: string;
            /** Organisation */
            organisation: string;
            /** Register Numbers */
            register_numbers: string[];
            /** Responses */
            responses: components["schemas"]["NamedOrganisationResponse"][];
            /** Responses Held */
            responses_held: number;
            /** Spellings */
            spellings: components["schemas"]["OrganisationNameSpelling"][];
        };
        /**
         * NationalActTextResponse
         * @description Metadata, table of contents, and official text units for one national act.
         */
        NationalActTextResponse: {
            /**
             * Abbreviation
             * @description Official abbreviation of the national act, or null.
             * @default null
             */
            abbreviation?: string | null;
            /**
             * Act Key
             * @description Canonical native identifier of the national act.
             */
            act_key: string;
            /**
             * Act Type
             * @description Stated act type, or null.
             * @default null
             */
            act_type?: string | null;
            /**
             * Consolidation Date
             * @description Official consolidation date (YYYY-MM-DD), or null.
             * @default null
             */
            consolidation_date?: string | null;
            /**
             * Contents
             * @description Ordered table of contents of all units held for this act.
             */
            contents: components["schemas"]["NationalActTocEntry"][];
            /**
             * Country Name
             * @description English name of the jurisdiction.
             */
            country_name: string;
            /**
             * Date Document
             * @description Official document date (YYYY-MM-DD), or null.
             * @default null
             */
            date_document?: string | null;
            /**
             * Date Entry Into Force
             * @description Official entry-into-force date (YYYY-MM-DD), or null.
             * @default null
             */
            date_entry_into_force?: string | null;
            /**
             * Eli
             * @description European Legislation Identifier stated for the national act, or null.
             * @default null
             */
            eli?: string | null;
            /**
             * How
             * @description `stated` when the requested national act (and unit, if filtered) is held; `unavailable` otherwise.
             * @enum {string}
             */
            how: "stated" | "unavailable";
            /**
             * In Force Stated
             * @description Whether the official source explicitly states the act is in force, or null.
             * @default null
             */
            in_force_stated?: boolean | null;
            /**
             * Jurisdiction
             * @description ISO 3166-1 alpha-2 jurisdiction code.
             */
            jurisdiction: string;
            /**
             * Language Code
             * @description Three-letter language code of the held text, or null when unavailable.
             * @default null
             */
            language_code?: string | null;
            /**
             * Licence
             * @description Licence or public-domain basis for serving this text, or null when unavailable.
             * @default null
             */
            licence?: string | null;
            /**
             * Official Url
             * @description Official government publisher URL for this national act, or null when unavailable.
             * @default null
             */
            official_url?: string | null;
            /**
             * Publisher
             * @description Official publisher of this national act, or null when unavailable.
             * @default null
             */
            publisher?: string | null;
            /**
             * Related Eu Acts
             * @description EU legal acts linked to this national act through official transposition records, stated national metadata, or explicit CELEX citations in the act text.
             */
            related_eu_acts?: components["schemas"]["RelatedEuropeanUnionAct"][];
            /**
             * Short Title
             * @description Official short title of the national act, or null.
             * @default null
             */
            short_title?: string | null;
            /**
             * Title
             * @description Official full title of the national act, or null when unavailable.
             * @default null
             */
            title?: string | null;
            /**
             * Truncated
             * @description True when the act holds more units than returned in one whole-act response; request a specific `unit` address to read any unit.
             */
            truncated: boolean;
            /**
             * Unavailable Reason
             * @description Explanation when `how` is `unavailable`; null when text is served.
             * @default null
             */
            unavailable_reason?: string | null;
            /**
             * Unit Count
             * @description Total number of units held for this national act.
             */
            unit_count: number;
            /**
             * Unit Filter
             * @description Requested unit address filter, or null when reading the whole act.
             * @default null
             */
            unit_filter?: string | null;
            /**
             * Units
             * @description Returned official unit texts (filtered to `unit` when requested).
             */
            units: components["schemas"]["NationalActUnit"][];
        };
        /**
         * NationalActTocEntry
         * @description One table-of-contents entry for a held national act.
         */
        NationalActTocEntry: {
            /**
             * Heading
             * @description Official heading of the unit, or null.
             * @default null
             */
            heading?: string | null;
            /**
             * Number Stated
             * @description Official unit number or label as printed in the source.
             * @default null
             */
            number_stated?: string | null;
            /**
             * Unit Address
             * @description Deterministic unit address (for example sec_1).
             */
            unit_address: string;
            /**
             * Unit Order
             * @description 1-based order of the unit within the act.
             */
            unit_order: number;
            /**
             * Unit Type
             * @description Structural type of the unit.
             */
            unit_type: string;
        };
        /**
         * NationalActUnit
         * @description One full structural unit of a held official national act.
         */
        NationalActUnit: {
            /**
             * Body Text
             * @description Plain official text of the unit.
             */
            body_text: string;
            /**
             * Heading
             * @description Official heading of the unit, or null.
             * @default null
             */
            heading?: string | null;
            /**
             * Number Stated
             * @description Official unit number or label as printed in the source.
             * @default null
             */
            number_stated?: string | null;
            /**
             * Parent Address
             * @description Parent unit address when hierarchical nesting is stated, or null.
             * @default null
             */
            parent_address?: string | null;
            /**
             * Unit Address
             * @description Deterministic unit address (for example sec_1).
             */
            unit_address: string;
            /**
             * Unit Order
             * @description 1-based order of the unit within the act.
             */
            unit_order: number;
            /**
             * Unit Type
             * @description Structural type of the unit.
             */
            unit_type: string;
        };
        /**
         * NationalCoverageResponse
         * @description EU-27 national legislation coverage across held official national corpora.
         */
        NationalCoverageResponse: {
            /**
             * Jurisdictions
             * @description Per-Member-State national legislation coverage entries.
             */
            jurisdictions: components["schemas"]["NationalJurisdictionCoverage"][];
            /**
             * Jurisdictions Total
             * @description Total EU Member States reported in the coverage table (27).
             */
            jurisdictions_total: number;
            /**
             * Jurisdictions With Acts
             * @description Count of EU Member States with at least one held official national act.
             */
            jurisdictions_with_acts: number;
            /**
             * Qualification
             * @description Explicit qualification explaining that absence of held national acts does not establish nonexistence.
             */
            qualification: string;
            /**
             * Total Acts
             * @description Total official national acts held across all jurisdictions.
             */
            total_acts: number;
            /**
             * Total Nims
             * @description Total EU-notified national implementing measures indexed across EU-27.
             */
            total_nims: number;
            /**
             * Total Units
             * @description Total structural legal units held across all jurisdictions.
             */
            total_units: number;
        };
        /**
         * NationalExportItem
         * @description One NDJSON line emitted by `/api/v1/export/national.ndjson`.
         */
        NationalExportItem: {
            /**
             * Abbreviation
             * @default null
             */
            abbreviation?: string | null;
            /** Act Key */
            act_key: string;
            /**
             * Act Type
             * @default null
             */
            act_type?: string | null;
            /**
             * Consolidation Date
             * @default null
             */
            consolidation_date?: string | null;
            /**
             * Date Document
             * @default null
             */
            date_document?: string | null;
            /**
             * Date Entry Into Force
             * @default null
             */
            date_entry_into_force?: string | null;
            /**
             * Eli
             * @default null
             */
            eli?: string | null;
            /**
             * In Force Stated
             * @default null
             */
            in_force_stated?: boolean | null;
            /** Jurisdiction */
            jurisdiction: string;
            /**
             * Language Code
             * @default null
             */
            language_code?: string | null;
            /**
             * Licence
             * @default null
             */
            licence?: string | null;
            /**
             * Official Url
             * @default null
             */
            official_url?: string | null;
            /**
             * Publisher
             * @default null
             */
            publisher?: string | null;
            /** Regelex Url */
            regelex_url: string;
            /**
             * Short Title
             * @default null
             */
            short_title?: string | null;
            /**
             * Title
             * @default null
             */
            title?: string | null;
        } & {
            [key: string]: unknown;
        };
        /**
         * NationalJurisdictionCoverage
         * @description Held national legislation coverage and notified NIM count for one EU Member State.
         */
        NationalJurisdictionCoverage: {
            /**
             * Act Count
             * @description Number of official national acts currently held for this Member State.
             */
            act_count: number;
            /**
             * Country Code
             * @description ISO 3166-1 alpha-2 country code of the EU Member State (for example DE, FR).
             */
            country_code: string;
            /**
             * Country Code Iso3
             * @description Three-letter country authority code (for example DEU, FRA).
             */
            country_code_iso3: string;
            /**
             * Country Name
             * @description English name of the EU Member State.
             */
            country_name: string;
            /**
             * How
             * @description `stated` when at least one official national act is held for this Member State; `unavailable` when none is held.
             * @enum {string}
             */
            how: "stated" | "unavailable";
            /**
             * Language Code
             * @description Primary three-letter official language code for this jurisdiction.
             */
            language_code: string;
            /**
             * Latest Consolidation Date
             * @description Most recent consolidation date stated across held acts, or null.
             * @default null
             */
            latest_consolidation_date?: string | null;
            /**
             * Licences
             * @description Licences or statutory public-domain terms for the held national legislation.
             */
            licences: string[];
            /**
             * Nim Count
             * @description Number of EU-notified national implementing measures indexed for this Member State.
             */
            nim_count: number;
            /**
             * Publishers
             * @description Official publishers of the national legislation held for this Member State.
             */
            publishers: string[];
            /**
             * Unavailable Reason
             * @description Explanation when `how` is `unavailable`; null when acts are held.
             * @default null
             */
            unavailable_reason?: string | null;
            /**
             * Unit Count
             * @description Number of structural legal units currently held for this Member State.
             */
            unit_count: number;
        };
        /**
         * NationalMatchingUnitSnippet
         * @description One matching provision snippet returned under a national legislation search result.
         */
        NationalMatchingUnitSnippet: {
            /**
             * Heading
             * @description Official unit heading as printed in the source, or null.
             * @default null
             */
            heading?: string | null;
            /**
             * Number Stated
             * @description Official provision number or label as printed in the source (for example § 1).
             * @default null
             */
            number_stated?: string | null;
            /**
             * Snippet
             * @description Excerpt of the matching unit's official text.
             */
            snippet: string;
            /**
             * Unit Address
             * @description Deterministic normalized address of the matching unit (for example sec_1).
             */
            unit_address: string;
            /**
             * Unit Type
             * @description Structural unit type (article, section, paragraph, chapter, annex, preamble, or provision).
             */
            unit_type: string;
        };
        /**
         * NationalSearchResponse
         * @description Ranked full-text search results across held official national legislation.
         */
        NationalSearchResponse: {
            /**
             * Country Filter
             * @description Normalized ISO alpha-2 country filter applied, or null across all jurisdictions.
             * @default null
             */
            country_filter?: string | null;
            /**
             * How
             * @description `stated` when at least one held act matched; `unavailable` when none matched.
             * @enum {string}
             */
            how: "stated" | "unavailable";
            /**
             * Limit
             * @description Maximum number of act results requested.
             */
            limit: number;
            /**
             * Qualification
             * @description Explicit qualification explaining the scope of held national corpora.
             */
            qualification: string;
            /**
             * Query
             * @description Search query evaluated against held national legislation.
             */
            query: string;
            /**
             * Results
             * @description Ranked list of matching official national acts.
             */
            results: components["schemas"]["NationalSearchResult"][];
            /**
             * Total Matches
             * @description Total number of held national acts matching the search query.
             */
            total_matches: number;
            /**
             * Unavailable Reason
             * @description Explanation when `how` is `unavailable`; null when results are returned.
             * @default null
             */
            unavailable_reason?: string | null;
        };
        /**
         * NationalSearchResult
         * @description One official national act matching a full-text search query.
         */
        NationalSearchResult: {
            /**
             * Abbreviation
             * @description Official abbreviation of the national act (for example BDSG), or null.
             * @default null
             */
            abbreviation?: string | null;
            /**
             * Act Key
             * @description Canonical native identifier of the national act.
             */
            act_key: string;
            /**
             * Act Type
             * @description Stated act type, or null when unstated.
             * @default null
             */
            act_type?: string | null;
            /**
             * Consolidation Date
             * @description Official consolidation date (YYYY-MM-DD), or null when unstated.
             * @default null
             */
            consolidation_date?: string | null;
            /**
             * Country Name
             * @description English name of the jurisdiction.
             */
            country_name: string;
            /**
             * Date Document
             * @description Official document date (YYYY-MM-DD), or null when unstated.
             * @default null
             */
            date_document?: string | null;
            /**
             * Eli
             * @description European Legislation Identifier stated for the national act, or null.
             * @default null
             */
            eli?: string | null;
            /**
             * How
             * @description Always `stated`: read directly from the official national publisher.
             * @constant
             */
            how: "stated";
            /**
             * Jurisdiction
             * @description ISO 3166-1 alpha-2 jurisdiction code (for example DE).
             */
            jurisdiction: string;
            /**
             * Language Code
             * @description Three-letter language code of the held text.
             */
            language_code: string;
            /**
             * Licence
             * @description Licence or public-domain basis for serving this text.
             */
            licence: string;
            /**
             * Matching Units
             * @description Top matching provision snippets within this act.
             */
            matching_units: components["schemas"]["NationalMatchingUnitSnippet"][];
            /**
             * Official Url
             * @description Official government publisher URL for this national act.
             */
            official_url: string;
            /**
             * Publisher
             * @description Official publisher of this national act.
             */
            publisher: string;
            /**
             * Short Title
             * @description Official short title of the national act, or null.
             * @default null
             */
            short_title?: string | null;
            /**
             * Title
             * @description Official full title of the national act.
             */
            title: string;
        };
        /**
         * NegotiationStep
         * @description A source-stated mandate, negotiation meeting or agreement step; two sources may describe
         *     the same event separately.
         */
        NegotiationStep: {
            /**
             * Code
             * @default null
             */
            code?: string | null;
            /**
             * Code Label
             * @default null
             */
            code_label?: string | null;
            /**
             * Contains
             * @default null
             */
            contains?: components["schemas"]["ContainedDocument"][] | null;
            /** Date */
            date: string | null;
            /**
             * Document Links
             * @default null
             */
            document_links?: components["schemas"]["ExplainedDocumentLink"][] | null;
            /**
             * Documents
             * @default null
             */
            documents?: string[] | null;
            /**
             * Id
             * @default null
             */
            id?: string | null;
            /**
             * Mandate Of
             * @default null
             */
            mandate_of?: string | null;
            /**
             * Projected
             * @default null
             */
            projected?: string | null;
            /**
             * Record
             * @default null
             */
            record?: string | null;
            /**
             * Reference
             * @default null
             */
            reference?: string | null;
            /**
             * References
             * @default null
             */
            references?: components["schemas"]["ProcedureDocumentReference"][] | null;
            /**
             * Stated
             * @default null
             */
            stated?: string | null;
            /** Stated By */
            stated_by: string;
            /**
             * Status
             * @default null
             */
            status?: string | null;
            /**
             * Status Label
             * @default null
             */
            status_label?: string | null;
        };
        /** ObservatoryDocumentCell */
        ObservatoryDocumentCell: {
            /** Label */
            label: string;
            /** Links */
            links: components["schemas"]["ObservatorySourceLink"][];
            /** Text */
            text: string;
        };
        /** ObservatoryEvent */
        ObservatoryEvent: {
            /** Date */
            date: string | null;
            /** Label */
            label: string | null;
            /** Ordinal */
            ordinal: number;
            /**
             * Reads
             * @default null
             */
            reads?: string | null;
            /** Reference */
            reference: string | null;
        };
        /** ObservatoryInformationField */
        ObservatoryInformationField: {
            /** Label */
            label: string;
            /** Values */
            values: components["schemas"]["ObservatoryInformationValue"][];
        };
        /** ObservatoryInformationValue */
        ObservatoryInformationValue: {
            /** Links */
            links: components["schemas"]["ObservatorySourceLink"][];
            /** Text */
            text: string;
        };
        /**
         * ObservatoryListedDocument
         * @description A source-listed document; its links do not establish that Regelex holds its wording.
         */
        ObservatoryListedDocument: {
            /** Cells */
            cells: components["schemas"]["ObservatoryDocumentCell"][];
            /** Date */
            date: string | null;
            /** Institution */
            institution: string | null;
            /** Label */
            label: string | null;
            /** Reference */
            reference: string | null;
        };
        /**
         * ObservatoryParticipant
         * @description An institutional participant. Council meetings carry configuration and meeting
         *     numbers; person name and role are present only when the source states them.
         */
        ObservatoryParticipant: {
            /**
             * Api
             * @default null
             */
            api?: string | null;
            /**
             * Committee
             * @default null
             */
            committee?: string | null;
            /**
             * Committee Name
             * @default null
             */
            committee_name?: string | null;
            /**
             * Committee Notes
             * @default null
             */
            committee_notes?: string[] | null;
            /**
             * Configuration
             * @default null
             */
            configuration?: string | null;
            /**
             * Date
             * @default null
             */
            date?: string | null;
            /**
             * Dg
             * @default null
             */
            dg?: string | null;
            /**
             * Group
             * @default null
             */
            group?: string | null;
            /** Heading */
            heading: string | null;
            /** Institution */
            institution: string;
            /** Link */
            link: string | null;
            /**
             * Meeting
             * @default null
             */
            meeting?: string | null;
            /**
             * Name
             * @default null
             */
            name?: string | null;
            /**
             * Person
             * @default null
             */
            person?: string | null;
            /**
             * Role
             * @default null
             */
            role?: string | null;
            /**
             * Stated
             * @default null
             */
            stated?: string | null;
            /**
             * Statement
             * @default null
             */
            statement?: string | null;
        };
        /** ObservatoryProcedureSource */
        ObservatoryProcedureSource: {
            /**
             * Acts
             * @default null
             */
            acts?: components["schemas"]["ResultingAct"][] | null;
            /**
             * Additional Information
             * @default null
             */
            additional_information?: components["schemas"]["ObservatoryListedDocument"][] | null;
            /**
             * Additional Information Reads
             * @default null
             */
            additional_information_reads?: string | null;
            /**
             * Basic Information
             * @default null
             */
            basic_information?: components["schemas"]["ObservatoryInformationField"][] | null;
            /**
             * Basic Information Reads
             * @default null
             */
            basic_information_reads?: string | null;
            /**
             * Documentation Gateway
             * @default null
             */
            documentation_gateway?: components["schemas"]["ObservatoryListedDocument"][] | null;
            /**
             * Documentation Gateway Reads
             * @default null
             */
            documentation_gateway_reads?: string | null;
            /**
             * Final Act
             * @default null
             */
            final_act?: string | null;
            /**
             * Forecasts
             * @default null
             */
            forecasts?: components["schemas"]["ProcedureForecast"][] | null;
            /**
             * Forecasts Stated
             * @default null
             */
            forecasts_stated?: string | null;
            /**
             * Key Events
             * @default null
             */
            key_events?: components["schemas"]["ObservatoryEvent"][] | string | null;
            /**
             * Key Players
             * @default null
             */
            key_players?: components["schemas"]["ObservatoryParticipant"][] | null;
            /**
             * Key Players Reads
             * @default null
             */
            key_players_reads?: string | null;
            /**
             * Page
             * @default null
             */
            page?: string | null;
            /**
             * Rapporteurs
             * @default null
             */
            rapporteurs?: components["schemas"]["ObservatoryParticipant"][] | null;
            /**
             * Read
             * @default null
             */
            read?: boolean | null;
            /**
             * Read On
             * @default null
             */
            read_on?: string | null;
            /**
             * Reads
             * @default null
             */
            reads?: string | null;
            /**
             * Record
             * @default null
             */
            record?: string | null;
            /**
             * Reference
             * @default null
             */
            reference?: string | null;
            /** @default null */
            stage?: components["schemas"]["ProcedureStage"] | null;
            /**
             * Stated By
             * @default null
             */
            stated_by?: string | null;
            /**
             * Summaries
             * @default null
             */
            summaries?: components["schemas"]["OfficialSummary"][] | null;
            /**
             * Technical Information
             * @default null
             */
            technical_information?: components["schemas"]["ObservatoryInformationField"][] | null;
            /**
             * Technical Information Reads
             * @default null
             */
            technical_information_reads?: string | null;
            /**
             * Title
             * @default null
             */
            title?: string | null;
            /**
             * Title Reads
             * @default null
             */
            title_reads?: string | null;
            /**
             * Type
             * @default null
             */
            type?: string | null;
        };
        /** ObservatorySourceLink */
        ObservatorySourceLink: {
            /** Link */
            link: string;
            /** Text */
            text: string;
        };
        /** OfficialSummary */
        OfficialSummary: {
            /**
             * Date
             * @default null
             */
            date?: string | null;
            /**
             * Documents
             * @default null
             */
            documents?: string[] | null;
            /**
             * Html
             * @default null
             */
            html?: string | null;
            /**
             * Kind
             * @default null
             */
            kind?: string | null;
            /**
             * Links
             * @default null
             */
            links?: components["schemas"]["SummaryLink"][] | null;
            /**
             * Read On
             * @default null
             */
            read_on?: string | null;
            /**
             * Reads
             * @default null
             */
            reads?: string | null;
            /**
             * Reference
             * @default null
             */
            reference?: string | null;
            /**
             * References
             * @default null
             */
            references?: string[] | null;
            /**
             * Stated By
             * @default null
             */
            stated_by?: string | null;
            /**
             * Text
             * @default null
             */
            text?: string | null;
            /**
             * Title
             * @default null
             */
            title?: string | null;
            /**
             * Url
             * @default null
             */
            url?: string | null;
        };
        /**
         * OfficialVoteContext
         * @description An official explanatory summary or press release linked to the vote.
         */
        OfficialVoteContext: {
            /** Date */
            date: string | null;
            /**
             * Documents
             * @default null
             */
            documents?: string[] | null;
            /** Html */
            html: string;
            /** Kind */
            kind: string;
            /**
             * @description Set when the summary is linked to the vote only through the procedure of a vote item Regelex reads (`vote_item_how`): how that link is known.
             * @default null
             */
            link_how?: components["schemas"]["HowKnown"] | null;
            /**
             * Links
             * @default null
             */
            links?: components["schemas"]["ContextLink"][] | null;
            /** Read On */
            read_on: string | null;
            /**
             * Reference
             * @default null
             */
            reference?: string | null;
            /**
             * References
             * @default null
             */
            references?: string[] | null;
            /** Stated By */
            stated_by: string;
            /** Text */
            text: string;
            /** Title */
            title: string;
            /** Url */
            url: string;
        };
        /** OrganisationConsultationResponse */
        OrganisationConsultationResponse: {
            /** Consultation */
            consultation: string | null;
            /**
             * Consultation Reads
             * @default null
             */
            consultation_reads?: string | null;
            /** Date */
            date: string | null;
            /** Kind */
            kind: string | null;
            /** Kind Label */
            kind_label: string | null;
            /** Organisation */
            organisation: string | null;
            /** Publication */
            publication: string;
            /** Url */
            url: string | null;
        };
        /** OrganisationMeeting */
        OrganisationMeeting: {
            /** Cabinet */
            cabinet: string | null;
            /** Date */
            date: string | null;
            /** Directorate General */
            directorate_general: string | null;
            /** Directorate General Code */
            directorate_general_code: string | null;
            /** Listed In */
            listed_in: string;
            /** Location */
            location: string | null;
            /** Met */
            met: components["schemas"]["ContextMeetingOfficial"][];
            /** Organisations */
            organisations: components["schemas"]["ContextMeetingOrganisation"][];
            /** Subject */
            subject: string | null;
        };
        /** OrganisationNameSpelling */
        OrganisationNameSpelling: {
            /** Responses */
            responses: number;
            /** Stated */
            stated: string;
        };
        /**
         * OrganisationRegister
         * @description The public register entry as stated, including free-text interests and source-provided
         *     staffing values.
         */
        OrganisationRegister: {
            /** Acronym */
            acronym: string | null;
            /** Category */
            category: string | null;
            /**
             * Communication Activities
             * @default null
             */
            communication_activities?: string | null;
            /** Entity Form */
            entity_form: string | null;
            /** Eu Office Country */
            eu_office_country: string | null;
            /** Fields Of Interest */
            fields_of_interest: (string | null)[];
            /**
             * Forums And Platforms
             * @default null
             */
            forums_and_platforms?: string | null;
            /** Full Time Equivalent */
            full_time_equivalent: string | null;
            /** Goals */
            goals: string | null;
            /** Head Office Country */
            head_office_country: string | null;
            /** Held */
            held: boolean;
            /** Last Updated On */
            last_updated_on: string | null;
            /** Levels Of Interest */
            levels_of_interest: (string | null)[];
            /** List Exported On */
            list_exported_on: string | null;
            /**
             * Members And Partners
             * @default null
             */
            members_and_partners?: string | null;
            /**
             * Memberships
             * @default null
             */
            memberships?: string | null;
            /** Name */
            name: string | null;
            /** Name In Latin Alphabet */
            name_in_latin_alphabet: string | null;
            /**
             * Parliament Groupings
             * @default null
             */
            parliament_groupings?: string | null;
            /** People Reads */
            people_reads: string;
            /** Persons Accredited To Parliament */
            persons_accredited_to_parliament: string | null;
            /** Persons Involved */
            persons_involved: string | null;
            /** Proposals And Policies Targeted */
            proposals_and_policies_targeted: string | null;
            /** Read On */
            read_on: string | null;
            /** Registered On */
            registered_on: string | null;
            /** Represents */
            represents: string | null;
            /** Stated By */
            stated_by: string;
            /** Url */
            url: string;
            /** Website */
            website: string | null;
        };
        /** OrganisationRegisterPage */
        OrganisationRegisterPage: {
            /**
             * Expert Groups
             * @default null
             */
            expert_groups?: components["schemas"]["RegisterExpertGroup"][] | null;
            /** Lists Read */
            lists_read: string;
            /**
             * Public Consultations
             * @default null
             */
            public_consultations?: components["schemas"]["RegisterConsultation"][] | null;
            /** Read */
            read: boolean;
            /** Read On */
            read_on: string | null;
            /**
             * Roadmaps
             * @default null
             */
            roadmaps?: components["schemas"]["RegisterConsultation"][] | null;
            /** Stated By */
            stated_by: string;
            /** Status */
            status: string | null;
            /** Url */
            url: string;
        };
        /**
         * OrganisationResponse
         * @description One organisation's register entry, publicly listed meetings and consultation responses.
         *     Each source remains distinct.
         */
        OrganisationResponse: {
            /**
             * Consultation Responses
             * @default null
             */
            consultation_responses?: components["schemas"]["OrganisationConsultationResponse"][] | null;
            /** Consultation Responses Held */
            consultation_responses_held: number;
            /** @default null */
            consultation_responses_page?: components["schemas"]["ListPage"] | null;
            /** Consultation Responses Reads */
            consultation_responses_reads: string;
            /**
             * Meetings
             * @default null
             */
            meetings?: components["schemas"]["OrganisationMeeting"][] | null;
            /**
             * Meetings Held
             * @description Commission meeting list entries held for this organisation; the directors-general list can list one meeting once per attending official.
             */
            meetings_held: number;
            /** Meetings Lists Read On */
            meetings_lists_read_on: {
                [key: string]: string | null;
            };
            /** @default null */
            meetings_page?: components["schemas"]["ListPage"] | null;
            /** Meetings Reads */
            meetings_reads: string;
            /** Register */
            register: components["schemas"]["OrganisationRegister"] | components["schemas"]["UnavailableRegister"];
            /**
             * Register Number
             * @description The EU Transparency Register number as stated.
             */
            register_number: string;
            /**
             * Register Page
             * @default null
             */
            register_page?: components["schemas"]["OrganisationRegisterPage"] | components["schemas"]["SourceUnavailable"] | null;
            /** @default null */
            sections?: components["schemas"]["ContextSections"] | null;
        };
        /**
         * OrganisationSubmission
         * @description A publicly submitted consultation response Have Your Say states as a named organisation's.
         *     No other response's text, attachments or name is included: a private person's, or one Have
         *     Your Say does not state as a named organisation's, is counted in `persons` only.
         */
        OrganisationSubmission: {
            /** Attachments */
            attachments: components["schemas"]["ResponseAttachment"][];
            /** Country */
            country: string | null;
            /** Date */
            date: string | null;
            /** Feedback Response */
            feedback_response: string;
            /** Kind */
            kind: string | null;
            /** Kind Label */
            kind_label: string | null;
            /** Language */
            language: string | null;
            /** Organisation */
            organisation: string | null;
            /** Page */
            page: string;
            /** Register Number */
            register_number: string | null;
            /**
             * Register Page
             * @description The organisation page for the register number stated by this response.
             * @default null
             */
            register_page?: string | null;
            /** Said */
            said: string | null;
            /** Said In English */
            said_in_english: string | null;
            /** Url */
            url: string | null;
        };
        /** ParliamentDebateResponse */
        ParliamentDebateResponse: {
            /** Date */
            date: string;
            /** Identifier */
            identifier: string;
            /** Page */
            page: string;
            /** Procedures */
            procedures: string[];
            recording: components["schemas"]["DebateRecording"] | null;
            /** Source Url */
            source_url: string;
            /** Speeches */
            speeches: components["schemas"]["DebateSpeech"][];
            /** Title */
            title: string;
            transcript_language: components["schemas"]["DebateTranscriptLanguage"];
        };
        /** ParliamentDocument */
        ParliamentDocument: {
            /**
             * Amends
             * @default null
             */
            amends?: string | null;
            /**
             * Authors
             * @default null
             */
            authors?: components["schemas"]["DocumentAuthor"][] | null;
            /**
             * Committees
             * @default null
             */
            committees?: string[] | null;
            /**
             * Date
             * @default null
             */
            date?: string | null;
            /** Document */
            document: string;
            /**
             * Files
             * @default null
             */
            files?: components["schemas"]["PublishedDocumentFile"][] | null;
            /**
             * Label
             * @default null
             */
            label?: string | null;
            /** Link */
            link: string;
            /**
             * Procedures Stated
             * @default null
             */
            procedures_stated?: string[] | null;
            /** Read */
            read: boolean;
            /**
             * Read On
             * @default null
             */
            read_on?: string | null;
            /**
             * Reads
             * @default null
             */
            reads?: string | null;
            /** Stated By */
            stated_by: string;
            /**
             * Title
             * @default null
             */
            title?: string | null;
            /**
             * Type
             * @default null
             */
            type?: string | null;
            /**
             * Type Label
             * @default null
             */
            type_label?: string | null;
            /** @default null */
            wording?: components["schemas"]["DocumentWordingAvailability"] | null;
        };
        /**
         * ParliamentDocumentLinkEnd
         * @description A European Parliament document by the identifier Parliament gives it. Ask this answer
         *     for its links with `document`.
         */
        ParliamentDocumentLinkEnd: {
            /**
             * Api
             * @description The same as JSON, or null.
             */
            api: string | null;
            /** Document */
            document: string;
            /**
             * Is
             * @description What this end of the link is, in words.
             */
            is: string;
            /**
             * Link
             * @description Parliament's own address for the document. It does not establish that Parliament serves a record there.
             */
            link: string | null;
            /**
             * Page
             * @description Its reading page, for a held report, text adopted, opinion, provisional agreement or list of plenary amendments; null when no record is held or for any other document. It does not establish that the wording is held.
             */
            page: string | null;
            /**
             * Title
             * @description The English title or published name of this end where Regelex holds a record stating one; omitted when none is held.
             * @default null
             */
            title?: string | null;
        };
        /**
         * ParliamentDocumentResponse
         * @description A Parliament report, opinion, agreement or proposed-edit document and its available
         *     English wording.
         */
        ParliamentDocumentResponse: {
            /**
             * Committee Votes
             * @default null
             */
            committee_votes?: components["schemas"]["CommitteeFinalVote"][] | null;
            document: components["schemas"]["ParliamentDocument"];
            /**
             * Flags
             * @default null
             */
            flags?: components["schemas"]["ContextFlag"][] | null;
            /** @default null */
            wording?: components["schemas"]["DocumentWording"] | null;
        };
        /** ParliamentEvent */
        ParliamentEvent: {
            /** Carried Out */
            carried_out: string[];
            /** Date */
            date: string | null;
            /** Document Links */
            document_links: components["schemas"]["ExplainedDocumentLink"][];
            /** Documents */
            documents: string[];
            /** Id */
            id: string | null;
            /** Kind */
            kind: string | null;
            /** Readings */
            readings: (string | null)[];
            /** Stated Types */
            stated_types: string | string[] | {
                [key: string]: string;
            } | null;
            /** Type Labels */
            type_labels: (string | null)[];
            /** Types */
            types: (string | null)[];
        };
        /** ParliamentPeNumberLinkEnd */
        ParliamentPeNumberLinkEnd: {
            /**
             * Is
             * @description What this end of the link is, in words.
             */
            is: string;
            /**
             * Pe Number
             * @description The document's PE number, written as Parliament's records write it: PE137.406.
             */
            pe_number: string;
            /**
             * Title
             * @description The English title or published name of this end where Regelex holds a record stating one; omitted when none is held.
             * @default null
             */
            title?: string | null;
        };
        /** ParliamentPersonLinkEnd */
        ParliamentPersonLinkEnd: {
            /** Api */
            api: string;
            /**
             * Is
             * @description What this end of the link is, in words.
             */
            is: string;
            /** Link */
            link: string;
            /** Page */
            page: string;
            /** Person */
            person: string;
            /**
             * Title
             * @description The English title or published name of this end where Regelex holds a record stating one; omitted when none is held.
             * @default null
             */
            title?: string | null;
        };
        /** ParliamentProcedureSource */
        ParliamentProcedureSource: {
            /** Amendment Documents */
            amendment_documents: components["schemas"]["AmendmentDocument"][];
            /**
             * Amendments
             * @default null
             */
            amendments?: {
                [key: string]: components["schemas"]["TabledAmendment"][];
            } | null;
            /** @default null */
            amendments_page?: components["schemas"]["AmendmentsPage"] | null;
            /**
             * Committee Votes
             * @default null
             */
            committee_votes?: components["schemas"]["CommitteeFinalVote"][] | null;
            /** Committees */
            committees: components["schemas"]["ProcedureCommittee"][];
            /**
             * Documents
             * @default null
             */
            documents?: components["schemas"]["ParliamentDocument"][] | null;
            /** Documents Of Other Procedures */
            documents_of_other_procedures: string[];
            /**
             * Documents Reads
             * @default null
             */
            documents_reads?: string | null;
            /**
             * Events
             * @default null
             */
            events?: components["schemas"]["ParliamentEvent"][] | null;
            /**
             * Forecasts
             * @default null
             */
            forecasts?: components["schemas"]["ProcedureForecast"][] | null;
            /** Names Read On */
            names_read_on: string | null;
            /**
             * People
             * @default null
             */
            people?: components["schemas"]["ProcedureMember"][] | null;
            /**
             * People Reads
             * @default null
             */
            people_reads?: string | null;
            /** Rapporteurs */
            rapporteurs: components["schemas"]["ProcedureMember"][];
            /** Read On */
            read_on: string | null;
            /** Record */
            record: string;
            /** Reference */
            reference: string | null;
            stage: components["schemas"]["ProcedureStage"] | null;
            /** Stated By */
            stated_by: string;
            /** Texts Adopted */
            texts_adopted: string[];
            /** Title */
            title: string | null;
            /**
             * Titles In Other Languages
             * @default null
             */
            titles_in_other_languages?: components["schemas"]["TranslatedTitle"][] | null;
            /** Type */
            type: string | null;
            /** Vote Items */
            vote_items: components["schemas"]["ProcedureVoteItem"][];
            /**
             * Votes
             * @default null
             */
            votes?: components["schemas"]["VoteSummary"][] | null;
            /**
             * Votes By Member
             * @default null
             */
            votes_by_member?: {
                [key: string]: components["schemas"]["RollCall"];
            } | null;
            /** @default null */
            votes_page?: components["schemas"]["VotesPage"] | null;
            /** Votes Reads */
            votes_reads: string;
        };
        /** PassageDocument */
        PassageDocument: {
            /** Jurisdiction */
            jurisdiction: string | null;
            /**
             * Kind
             * @description The source document's kind, in plain words.
             */
            kind: string;
            /**
             * Source
             * @enum {string}
             */
            source: "eu-publications" | "council" | "parliament" | "commission" | "national";
            /**
             * Source Url
             * @description The official source of the matched edition.
             */
            source_url: string;
            /** Title */
            title: string | null;
            /**
             * Url
             * @description The document's reading page or official source page.
             */
            url: string;
        };
        /** PassageLocation */
        PassageLocation: {
            /**
             * Address
             * @description The source unit's address, when established.
             */
            address: string | null;
            /**
             * Name
             * @description The source unit's name; Passage when it has no stated name.
             */
            name: string;
        };
        /**
         * PendingProcedureVoteContext
         * @description The procedure's reference is not yet read; no summary address is asserted.
         */
        PendingProcedureVoteContext: {
            /** @default null */
            link_how?: components["schemas"]["HowKnown"] | null;
            /** Procedure */
            procedure: string;
            /** Reads */
            reads: string;
        };
        /**
         * PeopleResponse
         * @description Name search across Members of Parliament, Commissioners, consultation respondents and
         *     registered organisations.
         */
        PeopleResponse: {
            /** Commissioners */
            commissioners: components["schemas"]["NamedCommissioner"][];
            /** Members */
            members: components["schemas"]["NamedMember"][];
            /** Organisations */
            organisations: components["schemas"]["NamedRespondentOrganisation"][];
            /** Organisations Grouped */
            organisations_grouped: string;
            /** Q */
            q: string;
            /** Registered Organisations */
            registered_organisations: components["schemas"]["RegisteredOrganisation"][];
        };
        /**
         * PlaceInActLinkEnd
         * @description A place in an act, as the Publications Office's record of a change states it: the act,
         *     read as `celex` is, and the place in words. Which provision it is, is `provision_at_place`
         *     on the link.
         */
        PlaceInActLinkEnd: {
            /**
             * Api
             * @description Its record as JSON, null where none is held.
             */
            api: string | null;
            /** Celex */
            celex: string;
            /**
             * Is
             * @description What this end of the link is, in words.
             */
            is: string;
            /**
             * Page
             * @description Its record page, null where none is held.
             */
            page: string | null;
            /**
             * Place
             * @description The place as the record states it, in words.
             */
            place: string;
            /**
             * Title
             * @description The English title or published name of this end where Regelex holds a record stating one; omitted when none is held.
             * @default null
             */
            title?: string | null;
            /** @description The MCP tool and arguments that read its record, null where none is held. */
            tool: components["schemas"]["SuggestedTool"] | null;
            /**
             * Work Address
             * @description The Publications Office's address of the work where Regelex holds no record of it; ask this answer for its links with `work_address`. Null elsewhere, among them wherever the number opens a record.
             */
            work_address: string | null;
        };
        /**
         * PlenarySessionLinkEnd
         * @description A plenary session or part-session of an EU institution or advisory body. Ask this answer
         *     for its links with `plenary_session`.
         */
        PlenarySessionLinkEnd: {
            /**
             * Is
             * @description What this end of the link is, in words.
             */
            is: string;
            /**
             * Plenary Session
             * @description The canonical session identifier (body and start date), for example EP 2024-03-11.
             */
            plenary_session: string;
            /**
             * Title
             * @description The English title or published name of this end where Regelex holds a record stating one; omitted when none is held.
             * @default null
             */
            title?: string | null;
        };
        /** PolicyFileCommittee */
        PolicyFileCommittee: {
            /** Name */
            name: string;
            /**
             * Reads
             * @description What the Legislative Observatory states of it, as stated (The committee decided not to give an opinion.); null when it states nothing.
             */
            reads: string | null;
            /** Role */
            role: string | null;
        };
        /** PolicyFileEvent */
        PolicyFileEvent: {
            /**
             * Day
             * @description The day its source states, YYYY-MM-DD.
             */
            day: string;
            /**
             * In Kinds
             * @description The kinds it is listed under (`kinds`): law, linking, parliament, council, commission, other.
             */
            in_kinds: string[];
            /**
             * Kind
             * @description What happened, in words: an act's link (Cites Regulation (EU) 2023/2405), Act as adopted, a procedure's step as its source names it, a Council document's type.
             */
            kind: string;
            /**
             * Note
             * @description A short fact beside it, as stated: a response count, the procedure's reference, a Council document's number, a Parliament document's number, authors and how many amendments were read from it.
             */
            note: string | null;
            /** Official Site */
            official_site: string | null;
            /**
             * Official Url
             * @description Its official record, when one is linked.
             */
            official_url: string | null;
            /**
             * Page
             * @description The record's page on Regelex, when it has one.
             */
            page: string | null;
            /** Stated By */
            stated_by: string;
            /**
             * Title
             * @description What it happened to: the document's or the procedure's title as its source states it, in one line; null when none is held.
             */
            title: string | null;
            /** @description A plenary vote's result as Parliament states it; null for any other event. */
            vote: components["schemas"]["PolicyFileVote"] | null;
        };
        /** PolicyFileInSameArea */
        PolicyFileInSameArea: {
            /** File */
            file: string;
            /** Name */
            name: string;
            /** Page */
            page: string;
        };
        /** PolicyFileKeyProvision */
        PolicyFileKeyProvision: {
            /** Address */
            address: string;
            /** Celex */
            celex: string;
            /** Name */
            name: string;
            /** Page */
            page: string;
        };
        /** PolicyFileKind */
        PolicyFileKind: {
            /**
             * Count
             * @description How many events it holds; an event of two kinds is in both.
             */
            count: number;
            /**
             * Kind
             * @description The `kind` to ask for; null for all events.
             */
            kind: string | null;
            /** Name */
            name: string;
            /**
             * Page
             * @description The file's page showing them.
             */
            page: string;
        };
        /** PolicyFileLinkCount */
        PolicyFileLinkCount: {
            /** Count */
            count: number;
            /**
             * Kind
             * @description The words of the link and the act it links to.
             */
            kind: string;
            /**
             * Page
             * @description The act's record page, which lists them.
             */
            page: string;
        };
        /**
         * PolicyFileListed
         * @description A policy file as the list of every file names it: the fields of its answer
         *     (`PolicyFileResponse`) that /files and the home page show, without its timeline.
         */
        PolicyFileListed: {
            /** Area */
            area: string;
            /**
             * Description
             * @description One line from the data, as its page's description.
             */
            description: string;
            /**
             * File
             * @description The file's name in its address.
             */
            file: string;
            /** @description The newest event dated on or before today. */
            latest: components["schemas"]["PolicyFileEvent"] | null;
            /** Name */
            name: string;
            /** Page */
            page: string;
            /** Records */
            records: components["schemas"]["PolicyFileRecord"][];
        };
        /** PolicyFileMember */
        PolicyFileMember: {
            /**
             * Date
             * @description The day its source states for it, YYYY-MM-DD.
             */
            date: string | null;
            /**
             * Date Reads
             * @description What that day is: appointed, or date stated where its source does not say; null with no date.
             */
            date_reads: string | null;
            /**
             * Group
             * @description Its political group's short name, as stated.
             */
            group: string | null;
            /** Group Name */
            group_name: string | null;
            /**
             * Link
             * @description Its page at the European Parliament.
             */
            link: string | null;
            /**
             * Name
             * @description As its source writes it; null when not held.
             */
            name: string | null;
            /**
             * Role
             * @description Its role, and the committee it is for, in words.
             */
            role: string | null;
        };
        /** PolicyFileNotListed */
        PolicyFileNotListed: {
            /**
             * Count
             * @description Documents a record names that `events` does not list.
             */
            count: number;
            /**
             * In Kinds
             * @description The kinds of event they would be listed under (`kinds`).
             */
            in_kinds: string[];
            /** Kind */
            kind: string;
            /**
             * List
             * @description Where they are listed: a JSON list or a record's page.
             */
            list: string;
            /**
             * Reads
             * @description Why they are not listed.
             */
            reads: string;
        };
        /** PolicyFilePlannedStep */
        PolicyFilePlannedStep: {
            /** Kind */
            kind: string;
            /** Page */
            page: string | null;
            /**
             * Planned From
             * @description As the source plans it, YYYY-MM-DD.
             */
            planned_from: string | null;
            /**
             * Planned Until
             * @description As the source plans it, YYYY-MM-DD.
             */
            planned_until: string | null;
            /**
             * Stated By
             * @description Whose plan it is: a plan is never an event.
             */
            stated_by: string;
            /** Title */
            title: string | null;
        };
        /** PolicyFileReading */
        PolicyFileReading: {
            /**
             * Error Rate
             * @description Its measured error rate, with when and on what.
             */
            error_rate: string;
            /**
             * Gives
             * @description What the reading gives, and what it leaves out.
             */
            gives: string | null;
            /** Method */
            method: string;
            /** Stated By */
            stated_by: string;
            /**
             * What
             * @description What Regelex reads, not stated by its source.
             */
            what: string;
        };
        /** PolicyFileRecord */
        PolicyFileRecord: {
            /** Held */
            held: boolean;
            /**
             * Is
             * @description act, procedure or consultation.
             */
            is: string;
            /** Name */
            name: string;
            /** Page */
            page: string;
            /**
             * Record
             * @description Its CELEX number, procedure key or initiative number.
             */
            record: string;
            /** Sources */
            sources: components["schemas"]["PolicyFileRecordSource"][];
            /** Title */
            title: string | null;
        };
        /** PolicyFileRecordSource */
        PolicyFileRecordSource: {
            /**
             * Read On
             * @description The day Regelex read this source.
             * @default null
             */
            read_on?: string | null;
            /**
             * Read Up To
             * @description The day up to which Regelex read the Publications Office's feed.
             * @default null
             */
            read_up_to?: string | null;
            /** Stated By */
            stated_by: string;
        };
        /**
         * PolicyFileResponse
         * @description A policy file: the records it groups and what their answers state, as its page shows
         *     it.
         */
        PolicyFileResponse: {
            /** Area */
            area: string;
            /**
             * Description
             * @description One line from the data, as its page's description.
             */
            description: string;
            /**
             * Events
             * @description Every dated event its records state (of `kind`, when asked), newest first; a document two of its acts link to is one event. A day's plenary votes come first, each procedure's in the reverse of the order its procedure's page lists them, which within an agenda item is the order they were taken in, as far as Parliament's record states it.
             */
            events: components["schemas"]["PolicyFileEvent"][];
            /**
             * Events Heading
             * @description What `events` are, in words, naming `kind`.
             */
            events_heading: string;
            /**
             * Events Reads
             * @description That no event is held (of `kind`, when asked); null when `events` lists one.
             */
            events_reads: string | null;
            /**
             * File
             * @description The file's name in its address.
             */
            file: string;
            /** Files In Same Area */
            files_in_same_area: components["schemas"]["PolicyFileInSameArea"][];
            /** Key Provisions */
            key_provisions: components["schemas"]["PolicyFileKeyProvision"][];
            /**
             * Kind
             * @description The kind `events` is narrowed to; null for all.
             */
            kind: string | null;
            /**
             * Kinds
             * @description All events, then each kind that holds one (and `kind`, though it holds none), with its count.
             */
            kinds: components["schemas"]["PolicyFileKind"][];
            /** @description The newest event dated on or before `on`. */
            latest: components["schemas"]["PolicyFileEvent"] | null;
            /** Links To Acts */
            links_to_acts: components["schemas"]["PolicyFileLinkCount"][];
            /** Name */
            name: string;
            /**
             * Not Listed
             * @description Documents its records name that are not dated events, with why (of `kind`, when asked).
             */
            not_listed: components["schemas"]["PolicyFileNotListed"][];
            /**
             * On
             * @description The day the answer is for: what is past and what is ahead.
             */
            on: string;
            /** Page */
            page: string;
            /**
             * Planned
             * @description Each step a source plans and whose days are not all past, soonest first.
             */
            planned: components["schemas"]["PolicyFilePlannedStep"][];
            /**
             * Readings
             * @description Each reading of Regelex's an event is listed by, once.
             */
            readings: components["schemas"]["PolicyFileReading"][];
            /** Records */
            records: components["schemas"]["PolicyFileRecord"][];
            /**
             * Title
             * @description Its page's title.
             */
            title: string;
            /**
             * Who
             * @description Parliament's committees and Members on each of its procedures.
             */
            who: components["schemas"]["PolicyFileWho"][];
            /** @description Vehicle regulation proposals, only for file=wp29. */
            wp29: components["schemas"]["WP29Register"] | null;
        };
        /**
         * PolicyFilesResponse
         * @description Every policy file whose records could be read, in the order /files lists them by area.
         */
        PolicyFilesResponse: {
            /** Files */
            files: components["schemas"]["PolicyFileListed"][];
        };
        /** PolicyFileVote */
        PolicyFileVote: {
            /**
             * Counts
             * @description Each count Parliament states; a count not stated is left out, never zero.
             */
            counts: components["schemas"]["PolicyFileVoteCount"][];
            /**
             * Listed By
             * @description Null when Parliament states the vote is under this procedure; else that it is Regelex's reading (votes before 15 January 2024), whose method and measured error rate `readings` gives.
             */
            listed_by: string | null;
            /**
             * Method
             * @description How it was taken, as Parliament names it.
             */
            method: string | null;
            /**
             * Outcome
             * @description The outcome Parliament states (Adopted, Rejected, Lapsed); null when it states none: none is inferred from the counts.
             */
            outcome: string | null;
        };
        /** PolicyFileVoteCount */
        PolicyFileVoteCount: {
            /** Count */
            count: number;
            /**
             * Position
             * @description In favour, Against or Abstention, as Parliament names it.
             */
            position: string;
        };
        /** PolicyFileWho */
        PolicyFileWho: {
            /** Committees */
            committees: components["schemas"]["PolicyFileCommittee"][];
            /** Members */
            members: components["schemas"]["PolicyFileMember"][];
            /** Page */
            page: string;
            /** Procedure */
            procedure: string;
            /**
             * Reads
             * @description Each statement the Legislative Observatory makes across its list, under its heading, as stated.
             */
            reads: string[];
            /** Reference */
            reference: string;
            /**
             * Stated By
             * @description The European Parliament's record, or where it states no one, its Legislative Observatory's key players: never merged.
             */
            stated_by: string;
            /** Title */
            title: string | null;
        };
        /** PolicyRecordLink */
        PolicyRecordLink: {
            link: components["schemas"]["LinkOfKind"];
            /**
             * @description For a response, the publication in its identified initiative.
             * @default null
             */
            publication?: components["schemas"]["PublicationLinkEnd"] | null;
            /** Record */
            record: components["schemas"]["PlaceInActLinkEnd"] | components["schemas"]["DocumentByCelexLinkEnd"] | components["schemas"]["ProcedureLinkEnd"] | components["schemas"]["ParliamentPersonLinkEnd"] | components["schemas"]["InitiativeLinkEnd"] | components["schemas"]["PublicationLinkEnd"] | components["schemas"]["CommissionDocumentLinkEnd"] | components["schemas"]["AdvisoryCommitteeDocumentLinkEnd"] | components["schemas"]["ParliamentPeNumberLinkEnd"] | components["schemas"]["InitiativeRecordLinkEnd"] | components["schemas"]["CouncilDocumentLinkEnd"] | components["schemas"]["UnitedNationsDocumentLinkEnd"] | components["schemas"]["CommissionExpertGroupLinkEnd"] | components["schemas"]["CommissionMeetingLinkEnd"] | components["schemas"]["CommissionOfficialAppearanceLinkEnd"] | components["schemas"]["CommissionMeetingListLinkEnd"] | components["schemas"]["FeedbackResponseLinkEnd"] | components["schemas"]["RegisterOrganisationLinkEnd"] | components["schemas"]["ProcedureRecordLinkEnd"] | components["schemas"]["ProcedureStepLinkEnd"] | components["schemas"]["WorkAddressLinkEnd"] | components["schemas"]["ProcedureReferenceLinkEnd"] | components["schemas"]["EventActivityTypeLinkEnd"] | components["schemas"]["ParliamentDocumentLinkEnd"] | components["schemas"]["VoteItemLinkEnd"] | components["schemas"]["VoteLinkEnd"] | components["schemas"]["SittingEventLinkEnd"] | components["schemas"]["VotingListNumberLinkEnd"] | components["schemas"]["AmendmentRangeLinkEnd"] | components["schemas"]["AmendmentInListLinkEnd"] | components["schemas"]["PrintedAnnexNumberLinkEnd"] | components["schemas"]["ResultsOfVotesPlaceLinkEnd"] | components["schemas"]["CourtCaseLinkEnd"] | components["schemas"]["PlenarySessionLinkEnd"] | components["schemas"]["EescFileLinkEnd"] | components["schemas"]["CommissionInternalProcedureLinkEnd"];
        };
        /** PrintedAnnexNumberLinkEnd */
        PrintedAnnexNumberLinkEnd: {
            /**
             * Is
             * @description What this end of the link is, in words.
             */
            is: string;
            /** Printed Number */
            printed_number: string;
            /** Results Of Votes File */
            results_of_votes_file: string;
            /**
             * Title
             * @description The English title or published name of this end where Regelex holds a record stating one; omitted when none is held.
             * @default null
             */
            title?: string | null;
        };
        /** PriorWording */
        PriorWording: {
            /**
             * Class
             * @description Whether this information is official, derived by Regelex, or unavailable.
             */
            class: string;
            /**
             * Detail
             * @default null
             */
            detail?: string | components["schemas"]["ReadingFlag"][] | null;
            /** Reads */
            reads: string;
            /**
             * Text
             * @default null
             */
            text?: string | null;
            /**
             * Version
             * @default null
             */
            version?: string | null;
        };
        /** ProcedureCommittee */
        ProcedureCommittee: {
            /** Committee */
            committee: string;
            /** Role */
            role: string;
            /** Role Label */
            role_label: string | null;
        };
        /** ProcedureDocumentReference */
        ProcedureDocumentReference: {
            /**
             * Contained As
             * @default null
             */
            contained_as?: string[] | null;
            /** @default null */
            council_document_sources?: components["schemas"]["CouncilDocumentSources"] | null;
            /** Link */
            link: string | null;
            /** Reads */
            reads: string;
            /** Reference */
            reference: string;
        };
        /**
         * ProcedureEnd
         * @description Each source's statement about how the procedure ended or remains open. Disagreement is
         *     preserved.
         */
        ProcedureEnd: {
            /** Flags */
            flags: components["schemas"]["ContextFlag"][];
            /** Open */
            open: components["schemas"]["ProcedureEndStatement"][];
            /**
             * Reads
             * @default null
             */
            reads?: string | null;
            /** Statements */
            statements: components["schemas"]["ProcedureEndStatement"][];
            /**
             * Unclassified
             * @default null
             */
            unclassified?: components["schemas"]["ProcedureEndStatement"][] | null;
        };
        /** ProcedureEndStatement */
        ProcedureEndStatement: {
            /**
             * Combined
             * @default null
             */
            combined?: boolean | null;
            /**
             * Date
             * @default null
             */
            date?: string | null;
            /**
             * Dates On The Record
             * @default null
             */
            dates_on_the_record?: string[] | null;
            /**
             * Label
             * @default null
             */
            label?: string | null;
            /**
             * Read On
             * @default null
             */
            read_on?: string | null;
            /**
             * Reads
             * @default null
             */
            reads?: string | null;
            /** Stated */
            stated: string | string[] | {
                [key: string]: string;
            };
            /** Stated By */
            stated_by: string;
        };
        /** ProcedureForecast */
        ProcedureForecast: {
            /**
             * Agenda Point
             * @default null
             */
            agenda_point?: string | null;
            /**
             * Classes
             * @default null
             */
            classes?: string[] | null;
            /**
             * Code
             * @default null
             */
            code?: string | null;
            /**
             * Code Label
             * @default null
             */
            code_label?: string | null;
            /**
             * Contains
             * @default null
             */
            contains?: components["schemas"]["ContainedDocument"][] | null;
            /** Date */
            date: string | null;
            /**
             * Id
             * @default null
             */
            id?: string | null;
            /**
             * Institution
             * @default null
             */
            institution?: string[] | null;
            /**
             * Label
             * @default null
             */
            label?: string | null;
            /**
             * Ordinal
             * @default null
             */
            ordinal?: number | null;
            /**
             * Projected
             * @default null
             */
            projected?: string | null;
            /** Reads */
            reads: string;
            /**
             * Record
             * @default null
             */
            record?: string | null;
            /**
             * Reference
             * @default null
             */
            reference?: string | null;
            /**
             * References
             * @default null
             */
            references?: components["schemas"]["ProcedureDocumentReference"][] | null;
            /**
             * Stated By
             * @default null
             */
            stated_by?: string | null;
            /**
             * Status
             * @default null
             */
            status?: string | null;
            /**
             * Status Label
             * @default null
             */
            status_label?: string | null;
            /**
             * Type Labels
             * @default null
             */
            type_labels?: (string | null)[];
            /**
             * Types
             * @default null
             */
            types?: (string | null)[];
        };
        /**
         * ProcedureLinkEnd
         * @description An EU decision-making procedure. Ask this answer for its links with `procedure`.
         */
        ProcedureLinkEnd: {
            /**
             * Api
             * @description Its procedure record as JSON, null where no record is held.
             */
            api: string | null;
            /**
             * Is
             * @description What this end of the link is, in words.
             */
            is: string;
            /**
             * Page
             * @description Its procedure page, null where no record is held.
             */
            page: string | null;
            /**
             * Procedure
             * @description The procedure's year and number, for example 2021-0106.
             */
            procedure: string;
            /**
             * Title
             * @description The English title or published name of this end where Regelex holds a record stating one; omitted when none is held.
             * @default null
             */
            title?: string | null;
            /** @description The MCP tool and arguments that read its procedure record, null where none is held. */
            tool: components["schemas"]["SuggestedTool"] | null;
        };
        /** ProcedureListed */
        ProcedureListed: {
            /**
             * Api
             * @description The address of its whole answer as JSON.
             */
            api: string;
            /**
             * Page
             * @description The address of its page.
             */
            page: string;
            /**
             * Procedure
             * @description The procedure's reference, as 2021-0106.
             */
            procedure: string;
            /**
             * Title
             * @description Its title as the European Parliament states it in English, or in another language, named after the title, when it states none in English; null when Parliament states none.
             */
            title: string | null;
        };
        /** ProcedureMember */
        ProcedureMember: {
            /** Api */
            api: string;
            /** Committee */
            committee: string | null;
            /** Date */
            date: string | null;
            /** Group */
            group: string | null;
            /** Link */
            link: string;
            /** Name */
            name: string | null;
            /** Person */
            person: string;
            /** Role */
            role: string | null;
            /** Role Label */
            role_label: string | null;
            /** Stage */
            stage: string | null;
            /** Stage Label */
            stage_label: string | null;
            /** Term */
            term: number | null;
        };
        /** ProcedureNamingMember */
        ProcedureNamingMember: {
            /** Api */
            api: string;
            /** Observatory */
            observatory: components["schemas"]["MemberObservatoryOccurrence"][];
            /** Parliament */
            parliament: components["schemas"]["MemberParliamentOccurrence"][];
            /** Procedure */
            procedure: string;
        };
        /** ProcedureNegotiations */
        ProcedureNegotiations: {
            /** Agreement */
            agreement: components["schemas"]["NegotiationStep"][];
            /** Mandates */
            mandates: components["schemas"]["NegotiationStep"][];
            /** Not Stated */
            not_stated: string;
            /** Reads */
            reads: string;
            /** Trilogues */
            trilogues: components["schemas"]["NegotiationStep"][];
        };
        /** ProcedureRecord */
        ProcedureRecord: {
            dates: components["schemas"]["ProcedureRecordDates"];
            /**
             * Flags
             * @default null
             */
            flags?: components["schemas"]["ContextFlag"][] | null;
            /**
             * Not Shown
             * @default null
             */
            not_shown?: string | null;
            /** Read On */
            read_on: string | null;
            /** Record */
            record: string;
            /** Reference */
            reference: string | null;
            /** State */
            state: components["schemas"]["ProcedureStage"][];
            /** Stated By */
            stated_by: string;
            /** Title */
            title: string | null;
            /**
             * Titles In Other Languages
             * @default null
             */
            titles_in_other_languages?: components["schemas"]["TranslatedTitle"][] | null;
            /** Type */
            type: string | null;
            /** Type Concept */
            type_concept: string[];
        };
        /** ProcedureRecordDates */
        ProcedureRecordDates: {
            /** Adopted */
            adopted: string[];
            /** Withdrawn */
            withdrawn: string[];
        };
        /** ProcedureRecordLinkEnd */
        ProcedureRecordLinkEnd: {
            /**
             * Is
             * @description What this end of the link is, in words.
             */
            is: string;
            /** Link */
            link: string;
            /** Procedure Record */
            procedure_record: string;
            /**
             * Title
             * @description The English title or published name of this end where Regelex holds a record stating one; omitted when none is held.
             * @default null
             */
            title?: string | null;
        };
        /**
         * ProcedureReferenceLinkEnd
         * @description The full procedure reference stated by its source, including its type.
         */
        ProcedureReferenceLinkEnd: {
            /**
             * Is
             * @description What this end of the link is, in words.
             */
            is: string;
            /**
             * Link
             * @description The Observatory's address for this reference.
             */
            link: string;
            /** Reference */
            reference: string;
            /**
             * Title
             * @description The English title or published name of this end where Regelex holds a record stating one; omitted when none is held.
             * @default null
             */
            title?: string | null;
            tool: components["schemas"]["SuggestedTool"];
        };
        /** ProcedureReferenceStatement */
        ProcedureReferenceStatement: {
            /** In */
            in: string;
            /** Stated */
            stated: string;
        };
        /**
         * ProcedureResponse
         * @description A legislative or other EU procedure. Each institution's statements stay separate;
         *     conflicting statements are flagged.
         */
        ProcedureResponse: {
            /** Acts */
            acts: components["schemas"]["ResultingAct"][];
            /**
             * Acts Reads
             * @default null
             */
            acts_reads?: string | null;
            /** Consultations */
            consultations: components["schemas"]["LinkedConsultation"][];
            /** Documents Naming It */
            documents_naming_it: components["schemas"]["DocumentNamingProcedure"][];
            /**
             * Documents Naming It Reads
             * @default null
             */
            documents_naming_it_reads?: string | null;
            end: components["schemas"]["ProcedureEnd"];
            /** Flags */
            flags: components["schemas"]["ContextFlag"][];
            /**
             * Held
             * @description Whether at least one source record is available here.
             */
            held: boolean;
            negotiations: components["schemas"]["ProcedureNegotiations"];
            /**
             * Procedure
             * @description Canonical procedure reference, such as 2021-0106.
             */
            procedure: string;
            /**
             * Reads
             * @default null
             */
            reads?: string | null;
            /** Reference */
            reference: string;
            /** Related By Number */
            related_by_number: string[];
            /** Scheduled */
            scheduled: components["schemas"]["ProcedureForecast"][];
            /** @default null */
            sections?: components["schemas"]["ContextSections"] | null;
            sources: components["schemas"]["ProcedureSources"];
            /** Texts Adopted */
            texts_adopted: components["schemas"]["AdoptedText"][];
            /** Title */
            title: string | null;
            /**
             * Title Reads
             * @default null
             */
            title_reads?: string | null;
            /**
             * Title Stated By
             * @description Source of the English title; omitted when no English title is given.
             * @default null
             */
            title_stated_by?: string | null;
            /**
             * Titles In Other Languages
             * @default null
             */
            titles_in_other_languages?: components["schemas"]["TranslatedTitle"][] | null;
            /** Types */
            types: components["schemas"]["ProcedureType"][];
        };
        /**
         * ProceduresListResponse
         * @description One page of the EU decision-making procedures held, newest reference first.
         */
        ProceduresListResponse: {
            /**
             * Limit
             * @description The most this answer could hold.
             */
            limit: number;
            /**
             * Next Offset
             * @description The `offset` that continues the list, or null at its end.
             */
            next_offset: number | null;
            /**
             * Offset
             * @description How many were skipped before this answer's first.
             */
            offset: number;
            /** Procedures */
            procedures: components["schemas"]["ProcedureListed"][];
            /**
             * Total
             * @description How many the whole list holds.
             */
            total: number;
        };
        /** ProcedureSources */
        ProcedureSources: {
            /** Cellar */
            cellar: components["schemas"]["PublicationsOfficeProcedureSource"] | components["schemas"]["SourceUnavailable"];
            /** Oeil */
            oeil: components["schemas"]["ObservatoryProcedureSource"] | components["schemas"]["SourceUnavailable"];
            /** Parliament */
            parliament: components["schemas"]["ParliamentProcedureSource"] | components["schemas"]["SourceUnavailable"];
        };
        /** ProcedureStage */
        ProcedureStage: {
            /**
             * Label
             * @default null
             */
            label?: string | null;
            /** Reads */
            reads: string | null;
            /** Stated */
            stated: string | null;
        };
        /** ProcedureStepLinkEnd */
        ProcedureStepLinkEnd: {
            /**
             * Is
             * @description What this end of the link is, in words.
             */
            is: string;
            /** Procedure Step */
            procedure_step: string;
            /**
             * Title
             * @description The English title or published name of this end where Regelex holds a record stating one; omitted when none is held.
             * @default null
             */
            title?: string | null;
        };
        /** ProcedureType */
        ProcedureType: {
            /** Label */
            label: string | null;
            /** Stated By */
            stated_by: string;
            /** Type */
            type: string;
        };
        /** ProcedureVoteItem */
        ProcedureVoteItem: {
            /**
             * Based On
             * @default null
             */
            based_on?: components["schemas"]["ContextDocumentLink"][] | null;
            /** Date */
            date: string | null;
            /**
             * Label
             * @default null
             */
            label?: string | null;
            /**
             * Procedures Stated
             * @default null
             */
            procedures_stated?: string[] | null;
            /** Read */
            read: boolean;
            /**
             * Read On
             * @default null
             */
            read_on?: string | null;
            /**
             * Reads
             * @default null
             */
            reads?: string | null;
            /**
             * Roll Calls
             * @default null
             */
            roll_calls?: number | null;
            /** Sitting */
            sitting: string | null;
            /** Stated By */
            stated_by: string;
            /**
             * Title
             * @default null
             */
            title?: string | null;
            /**
             * Titles In Other Languages
             * @default null
             */
            titles_in_other_languages?: components["schemas"]["TranslatedTitle"][] | null;
            /** Vote Item */
            vote_item: string;
            /**
             * Votes
             * @default null
             */
            votes?: number | null;
            /**
             * Votes Counted
             * @description What `votes` counts, in plain words: before 15 January 2024, roll calls only. Null when none is listed.
             * @default null
             */
            votes_counted?: string | null;
            /**
             * @description How the votes listed under this vote item are known to be under it: stated by their decisions, or Regelex's reading before 15 January 2024. Null when none is listed.
             * @default null
             */
            votes_how?: components["schemas"]["HowKnown"] | null;
        };
        /**
         * ProvisionApplicationClause
         * @description One deterministic clause matched from an application or transitional article.
         */
        ProvisionApplicationClause: {
            /**
             * Applies From
             * @default null
             */
            applies_from?: string | null;
            /** Evidence Name */
            evidence_name: string;
            /** Evidence Unit */
            evidence_unit: string;
            /**
             * Match Scope
             * @enum {string}
             */
            match_scope: "exact" | "parent_unit" | "enclosing_division" | "act_default" | "child_exception";
            /** Matched Target */
            matched_target: string;
            /** Qualification Reasons */
            qualification_reasons: string[];
            /** Qualified */
            qualified: boolean;
            /**
             * Relative To Entry Into Force
             * @default null
             */
            relative_to_entry_into_force?: string | null;
            /** Source Clause */
            source_clause: string;
        };
        /**
         * ProvisionApplicationSchedule
         * @description Strictly abstaining provision-level application reading from the served act's own text.
         *
         *     Always labelled `how = "our reading"` and `class = "derived"`. Never claims an official
         *     Publications Office per-provision application date.
         */
        ProvisionApplicationSchedule: {
            /**
             * Abstention Reason
             * @default null
             */
            abstention_reason?: string | null;
            /** Amended By */
            amended_by: components["schemas"]["ApplicationAmendmentNotice"][];
            /** Application Articles */
            application_articles: components["schemas"]["ApplicationArticleReference"][];
            /**
             * Applies From
             * @description ISO YYYY-MM-DD application date derived from an unambiguous clause, or null when abstained, tied to an external trigger, or superseded by an unmerged amendment.
             * @default null
             */
            applies_from?: string | null;
            /**
             * Class
             * @constant
             */
            class: "derived";
            /**
             * Entry Into Force
             * @default null
             */
            entry_into_force?: string | null;
            /**
             * Evidence Unit
             * @default null
             */
            evidence_unit?: string | null;
            /**
             * How
             * @constant
             */
            how: "our reading";
            /**
             * Matched Clauses
             * @description All deterministic clauses matched from the linked application and transitional articles; omitted in compact answers unless the `application` section is requested.
             * @default null
             */
            matched_clauses?: components["schemas"]["ProvisionApplicationClause"][] | null;
            /**
             * Postponement Warning
             * @default null
             */
            postponement_warning?: string | null;
            /**
             * Qualification Note
             * @default null
             */
            qualification_note?: string | null;
            /** Qualified */
            qualified: boolean;
            /** Reads */
            reads: string;
            /**
             * Source Clause
             * @default null
             */
            source_clause?: string | null;
            /**
             * Status
             * @enum {string}
             */
            status: "dated" | "qualified" | "abstained" | "see_application_article";
            /** Unit Address */
            unit_address: string;
        };
        /**
         * ProvisionAtPlace
         * @description Which provision a place a change states is, in the version `act_text` serves today: a
         *     reading of Regelex's own, which gives how it was made and how often it was found wrong;
         *     or unavailable, with the reason none is read.
         */
        ProvisionAtPlace: {
            /**
             * Address For Act Text
             * @description The provision's address, as `act_text` and `compare_text` take it.
             */
            address_for_act_text: string | null;
            /**
             * Error Rate
             * @description Only on `our reading`: the share of such readings found wrong in a checked sample, with how it was measured and when.
             * @default null
             */
            error_rate?: string | null;
            /**
             * How
             * @description `our reading`: worked out by Regelex from the place as stated and the act's text; no source states it. `unavailable`: none is read, with the `reason`.
             * @enum {string}
             */
            how: "our reading" | "unavailable";
            /**
             * Method
             * @description Only on `our reading`: how Regelex read it, in plain words.
             * @default null
             */
            method?: string | null;
            /**
             * Provision
             * @description The provision, in words; null when none.
             */
            provision: string | null;
            /**
             * Reason
             * @description Why no provision is read; null when one is.
             */
            reason: string | null;
            /**
             * Stated By
             * @description Who makes the reading: Regelex.
             */
            stated_by: string;
            /** @description The MCP tool and arguments that read it. */
            tool: components["schemas"]["SuggestedTool"] | null;
            /**
             * Version Read
             * @description The CELEX number of the version whose provisions were read: the one `act_text` serves today. Null when no version is read.
             */
            version_read: string | null;
        };
        /** ProvisionChange */
        ProvisionChange: {
            /** By Act */
            by_act: string | null;
            /** How */
            how: string;
            /**
             * Reaches
             * @default null
             */
            reaches?: string | null;
            /** Where In That Act */
            where_in_that_act: string | null;
        };
        /** PublicationDocumentUnit */
        PublicationDocumentUnit: {
            /** Address */
            address: string;
            /** Heading */
            heading: string | null;
            /** Kind */
            kind: string;
            /** Name */
            name: string;
            /** Number Stated */
            number_stated: string | null;
        };
        /** PublicationLinkEnd */
        PublicationLinkEnd: {
            /**
             * Is
             * @description What this end of the link is, in words.
             */
            is: string;
            /**
             * Publication
             * @description The initiative number and its publication ID, separated by a slash.
             */
            publication: string;
            /**
             * Title
             * @description The English title or published name of this end where Regelex holds a record stating one; omitted when none is held.
             * @default null
             */
            title?: string | null;
        };
        /** PublicationOccurrence */
        PublicationOccurrence: {
            /** Initiative */
            initiative: string;
            /** Language */
            language: string | null;
            /** Page */
            page: string;
            /** Publication */
            publication: string | null;
            /** Publication Type */
            publication_type: string | null;
            /** Publication Type Label */
            publication_type_label: string | null;
            /** Published */
            published: string | null;
            /** Reference */
            reference: string | null;
            /** Source */
            source: string;
            /** Title */
            title: string | null;
        };
        /**
         * PublicationOfVoteLine
         * @description One file that states the line: the sitting the file is of, as the file states it, the
         *     line's place in the file, counted from 1, and the heading the file prints on the line's
         *     agenda item.
         */
        PublicationOfVoteLine: {
            /** Agenda Item */
            agenda_item: number;
            /**
             * Agenda Item Label
             * @description The line under the title, which names the document voted on, as this file states it. The files of one annex can state it differently for one agenda item.
             */
            agenda_item_label: string | null;
            /**
             * Agenda Item Title
             * @description The agenda item's title, as this file states it.
             */
            agenda_item_title: string | null;
            /** Line */
            line: number;
            /**
             * Results Of Votes File
             * @description The file's address at the European Parliament's open data.
             */
            results_of_votes_file: string;
            /** Sitting Date */
            sitting_date: string | null;
        };
        /** PublicationsOfficeEvent */
        PublicationsOfficeEvent: {
            /** Classes */
            classes: string[];
            /** Code */
            code: string | null;
            /** Code Label */
            code_label: string | null;
            /** Contains */
            contains: components["schemas"]["ContainedDocument"][];
            /** Date */
            date: string | null;
            /** Id */
            id: string;
            /** Institution */
            institution: string[];
            /**
             * Projected
             * @default null
             */
            projected?: string | null;
            /** Reads */
            reads: string;
            /** Record */
            record: string;
            /** References */
            references: components["schemas"]["ProcedureDocumentReference"][];
            /** Status */
            status: string | null;
            /** Status Label */
            status_label: string | null;
        };
        /** PublicationsOfficeProcedureSource */
        PublicationsOfficeProcedureSource: {
            /**
             * Acts
             * @default null
             */
            acts?: components["schemas"]["ContainedDocument"][] | null;
            /**
             * Events
             * @default null
             */
            events?: components["schemas"]["PublicationsOfficeEvent"][] | null;
            /**
             * Flags
             * @default null
             */
            flags?: components["schemas"]["ContextFlag"][] | null;
            /**
             * Forecasts
             * @default null
             */
            forecasts?: components["schemas"]["ProcedureForecast"][] | null;
            /**
             * Read
             * @default null
             */
            read?: boolean | null;
            /**
             * Read On
             * @default null
             */
            read_on?: string | null;
            /**
             * Reads
             * @default null
             */
            reads?: string | null;
            /**
             * Record
             * @default null
             */
            record?: string | null;
            /**
             * Records
             * @default null
             */
            records?: components["schemas"]["ProcedureRecord"][] | null;
            /**
             * Reference
             * @default null
             */
            reference?: string | null;
            /**
             * Stated By
             * @default null
             */
            stated_by?: string | null;
            /**
             * Title
             * @default null
             */
            title?: string | null;
            /**
             * Titles In Other Languages
             * @default null
             */
            titles_in_other_languages?: components["schemas"]["TranslatedTitle"][] | null;
            /**
             * Type
             * @default null
             */
            type?: string | null;
        };
        /** PublicStatusResponse */
        PublicStatusResponse: {
            /** Checked At */
            checked_at: string;
            /** Components */
            components: components["schemas"]["StatusComponent"][];
            corpus: components["schemas"]["StatusCorpus"];
            hosting: components["schemas"]["StatusHosting"];
            /**
             * Status
             * @enum {string}
             */
            status: "operational" | "degraded";
        };
        /** PublishedDocumentFile */
        PublishedDocumentFile: {
            /** File */
            file: string;
            /** Format */
            format: string;
        };
        /**
         * ReadingFlag
         * @description A qualification and its evidence. Additional fields depend on the named flag.
         */
        ReadingFlag: {
            /** Detail */
            detail: string;
            /** Flag */
            flag: string;
        } & {
            [key: string]: components["schemas"]["JsonValue"];
        };
        /** ReadingFreshness */
        ReadingFreshness: {
            /**
             * Class
             * @description Whether this information is official, derived by Regelex, or unavailable.
             */
            class: string;
            /**
             * Content Up To
             * @default null
             */
            content_up_to?: string | null;
            /**
             * Feed
             * @default null
             */
            feed?: string | null;
            /** @default null */
            feed_gaps?: components["schemas"]["FreshnessGap"] | null;
            /**
             * Feed Read Up To
             * @default null
             */
            feed_read_up_to?: string | null;
            /**
             * Last Checked
             * @default null
             */
            last_checked?: string | null;
            /** @default null */
            latest?: components["schemas"]["SourceDeletion"] | null;
            /**
             * Reads
             * @default null
             */
            reads?: string | null;
            /**
             * Since
             * @default null
             */
            since?: string | null;
            /** Stated */
            stated: string;
        };
        /** ReadingLabel */
        ReadingLabel: {
            /** Code */
            code: string;
            /** Label */
            label: string | null;
            /**
             * Tag
             * @description Two-letter ISO 639-1 tag when this label names a language (e.g. en, fr).
             * @default null
             */
            tag?: string | null;
        };
        /**
         * ReadingOfRegelex
         * @description A link no source states, worked out by Regelex: its reading, never a statement of the
         *     record it reads. It always gives how it was made and how often it was found wrong.
         */
        ReadingOfRegelex: {
            /**
             * Error Rate
             * @description The share of such links found wrong in a checked sample, with how it was measured and when.
             */
            error_rate: string;
            /**
             * @description The value the reading rests on, as the record prints it, and the record. Left out of a compact answer unless asked for.
             * @default null
             */
            evidence?: components["schemas"]["LinkEvidence"] | null;
            /**
             * How
             * @description `our reading`: worked out by Regelex from what the record prints. No source states the link.
             * @constant
             */
            how: "our reading";
            /**
             * Method
             * @description How Regelex worked the link out, in plain words.
             */
            method: string;
            /**
             * Reason
             * @description Always null: a reading is not unavailable.
             */
            reason: null;
            /**
             * Stated By
             * @description Who makes the reading: Regelex, with the publisher of the record it reads.
             */
            stated_by: string;
        };
        /**
         * ReadingSections
         * @description Omitted sections and paths whose value equals another named path.
         */
        ReadingSections: {
            /**
             * Included
             * @default null
             */
            included?: string[] | null;
            /** Left Out */
            left_out: string[];
            /**
             * Same As
             * @default null
             */
            same_as?: {
                [key: string]: string;
            } | null;
        };
        /**
         * ReadingStatusSummary
         * @description Authoritative legal-status and date summary shared by pages, JSON API and MCP.
         */
        ReadingStatusSummary: {
            /**
             * Date Summary
             * @description Named-clock date summary for the version shown (for example 'In force from 29 Jun 2023' or 'Enters into force 29 Jun 2023').
             */
            date_summary: string | null;
            /**
             * Is Historical Reading Date
             * @description True when evaluated against a reading date other than today.
             */
            is_historical_reading_date: boolean;
            /**
             * Legal Force
             * @description The status as a member of schema.org's `LegalForceStatus`; null when the status states no legal force (for example a consolidated text or a court document).
             * @default null
             */
            legal_force?: ("InForce" | "NotInForce" | "PartiallyInForce") | null;
            /**
             * Status Label
             * @description Plain-English legal-status badge text (for example 'In force (staged application)', 'No longer in force', 'Not yet in force on 9 Jun 2023'); null when no distinct status applies.
             */
            status_label: string | null;
            /**
             * Status Tone
             * @description Semantic tone accompanying `status_label`; null when `status_label` is null.
             */
            status_tone: ("in-force" | "caution" | "removed" | "neutral") | null;
            /**
             * Unconsolidated Label
             * @description Plain-English count of unmerged amendments relative to the version shown; null when zero.
             */
            unconsolidated_label: string | null;
        };
        /** RegisterConsultation */
        RegisterConsultation: {
            /** Consultation */
            consultation: string | null;
            /** Title */
            title: string | null;
            /** Url */
            url: string | null;
        };
        /** RegisteredOrganisation */
        RegisteredOrganisation: {
            /** Acronym */
            acronym: string | null;
            /** Category */
            category: string | null;
            /** Head Office Country */
            head_office_country: string | null;
            /** Name */
            name: string | null;
            /** Named By */
            named_by: string;
            /** Register Number */
            register_number: string;
        };
        /** RegisterExpertGroup */
        RegisterExpertGroup: {
            /** Code */
            code: string | null;
            /** Interest Represented */
            interest_represented: string | null;
            /** Membership */
            membership: string | null;
            /** Name */
            name: string | null;
            /** Url */
            url: string | null;
        };
        /** RegisterOrganisationLinkEnd */
        RegisterOrganisationLinkEnd: {
            /** Api */
            api: string;
            /**
             * Is
             * @description What this end of the link is, in words.
             */
            is: string;
            /** Page */
            page: string;
            /** Register Number */
            register_number: string;
            /**
             * Title
             * @description The English title or published name of this end where Regelex holds a record stating one; omitted when none is held.
             * @default null
             */
            title?: string | null;
        };
        /** RelatedCourtCase */
        RelatedCourtCase: {
            /** Api */
            api: string;
            /** Number */
            number: string;
            /** Page */
            page: string | null;
            /**
             * Relation
             * @enum {string}
             */
            relation: "joined_with" | "appealed_in" | "appeal_from" | "reviewed_in" | "review_of" | "transferred_to" | "transferred_from";
            /** Relation Label */
            relation_label: string;
        };
        /** RelatedDocument */
        RelatedDocument: {
            /**
             * Celex
             * @default null
             */
            celex?: string | null;
            /**
             * Date
             * @default null
             */
            date?: string | null;
            /**
             * In Force
             * @default null
             */
            in_force?: string | null;
            /**
             * Is
             * @default null
             */
            is?: string | null;
            /**
             * Named
             * @default null
             */
            named?: string | null;
            /**
             * Reads
             * @default null
             */
            reads?: string | null;
            /**
             * Title
             * @default null
             */
            title?: string | null;
            /**
             * Work
             * @default null
             */
            work?: string | null;
        };
        /**
         * RelatedEuropeanUnionAct
         * @description One EU legal act linked to a held national act, with explicit provenance.
         */
        RelatedEuropeanUnionAct: {
            /**
             * Celex
             * @description Canonical CELEX identifier of the related EU legal act (for example 32016L0680).
             */
            celex: string;
            /**
             * How
             * @description `stated` when explicitly asserted by an official national publisher or Publications Office record; `our reading` when extracted by Regelex from national act text.
             * @enum {string}
             */
            how: "stated" | "our reading";
            /**
             * Method
             * @description Plain-English extraction method when `how` is `our reading`; null when `how` is `stated`.
             * @default null
             */
            method?: string | null;
            /**
             * Official Url
             * @description Official EUR-Lex URL for the related EU legal act.
             */
            official_url: string;
            /**
             * Regelex Url
             * @description Regelex reading page path for the EU act when held, or null when not held.
             * @default null
             */
            regelex_url?: string | null;
            /**
             * Relation Kind
             * @description Kind of link between the national act and the EU act: `implements` when stated as a transposition or implementing measure, or `cites` when referenced in act text.
             * @enum {string}
             */
            relation_kind: "implements" | "cites";
            /**
             * Stated By
             * @description Official publisher of the record stating the link when `how` is `stated`; null when `how` is `our reading`.
             * @default null
             */
            stated_by?: string | null;
            /**
             * Title
             * @description English title of the EU legal act when held by Regelex, or null when not held.
             * @default null
             */
            title?: string | null;
        };
        /** RelatedPolicyRecords */
        RelatedPolicyRecords: {
            /**
             * First Offset By Kind
             * @description Use the kind’s first offset as records_offset to start at its links.
             */
            first_offset_by_kind: {
                [key: string]: number;
            };
            /**
             * Items
             * @description The links on this page, with the statements of each that the walk follows (the relations answer for its record can give more); included with the records section.
             */
            items: components["schemas"]["PolicyRecordLink"][];
            page: components["schemas"]["ListPage"];
            /** Reads */
            reads: string;
        };
        /** RelationsAsked */
        RelationsAsked: {
            /** Api */
            api: string;
            /**
             * Celex
             * @description The final act whose changes the relations answer gives.
             */
            celex: string;
            tool: components["schemas"]["SuggestedTool"];
        };
        /**
         * RelationsResponse
         * @description The links held from one thing and to it. Absence of a link does not establish that none
         *     exists.
         */
        RelationsResponse: {
            /** Asked */
            asked: components["schemas"]["AskedDocumentByCelex"] | components["schemas"]["ProcedureLinkEnd"] | components["schemas"]["ParliamentDocumentLinkEnd"] | components["schemas"]["VoteLinkEnd"] | components["schemas"]["ParliamentPersonLinkEnd"] | components["schemas"]["InitiativeLinkEnd"] | components["schemas"]["PublicationLinkEnd"] | components["schemas"]["UnitedNationsDocumentLinkEnd"] | components["schemas"]["AskedCommissionDocument"] | components["schemas"]["InitiativeRecordLinkEnd"] | components["schemas"]["CouncilDocumentLinkEnd"] | components["schemas"]["CommissionMeetingLinkEnd"] | components["schemas"]["CommissionOfficialAppearanceLinkEnd"] | components["schemas"]["CommissionMeetingListLinkEnd"] | components["schemas"]["FeedbackResponseLinkEnd"] | components["schemas"]["RegisterOrganisationLinkEnd"] | components["schemas"]["ProcedureRecordLinkEnd"] | components["schemas"]["ProcedureStepLinkEnd"] | components["schemas"]["WorkAddressLinkEnd"] | components["schemas"]["CourtCaseLinkEnd"] | components["schemas"]["PlenarySessionLinkEnd"] | components["schemas"]["CommissionInternalProcedureLinkEnd"];
            /**
             * Direction
             * @description The direction asked for, or null for both.
             */
            direction: ("out" | "in") | null;
            /**
             * Kind
             * @description The kind asked for, or null for every kind.
             */
            kind: string | null;
            /**
             * Kinds
             * @description Every kind held for the thing asked, counted whole whatever was asked.
             */
            kinds: components["schemas"]["LinkKindCount"][];
            /** Links */
            links: components["schemas"]["LinkOfKind"][];
            links_page: components["schemas"]["ListPage"];
            /**
             * Our Readings Left Out
             * @description Links worked out by Regelex that are not released: counted, not served. The one reading served is among `links`, its statement marked `our reading`.
             */
            our_readings_left_out: number;
            /** Reads */
            reads: string;
            /** @default null */
            sections?: components["schemas"]["ContextSections"] | null;
        };
        /** RenumberedUnitComparison */
        RenumberedUnitComparison: {
            /** Diff */
            diff: components["schemas"]["ComparedWordingRun"][];
            /** From Address */
            from_address: string;
            /** From Label */
            from_label: string;
            /** Similarity */
            similarity: number;
            /** To Address */
            to_address: string;
            /** To Label */
            to_label: string;
        };
        /** ResolvedCandidate */
        ResolvedCandidate: {
            /** Celex */
            celex: string;
            /** Kind */
            kind: string;
            /**
             * Title
             * @default null
             */
            title?: string | null;
        };
        /**
         * ResolveIdentifierResponse
         * @description Canonical EU legal identifier resolved from a URL, number, ECLI, procedure ref, or name.
         */
        ResolveIdentifierResponse: {
            /** Asked */
            asked: string;
            /** Candidates */
            candidates?: components["schemas"]["ResolvedCandidate"][];
            /**
             * Case
             * @default null
             */
            case?: string | null;
            /**
             * Celex
             * @default null
             */
            celex?: string | null;
            /**
             * Kind
             * @enum {string}
             */
            kind: "act" | "court_document" | "court_case" | "procedure" | "unresolved";
            /** Matched By */
            matched_by: string;
            /**
             * Official Url
             * @default null
             */
            official_url?: string | null;
            /**
             * Procedure
             * @default null
             */
            procedure?: string | null;
            /**
             * Regelex Api
             * @default null
             */
            regelex_api?: string | null;
            /**
             * Regelex Url
             * @default null
             */
            regelex_url?: string | null;
            /** Resolved */
            resolved: boolean;
            /**
             * Title
             * @default null
             */
            title?: string | null;
            /**
             * Unavailable Reason
             * @default null
             */
            unavailable_reason?: string | null;
            /**
             * Unit Address
             * @default null
             */
            unit_address?: string | null;
            /**
             * Work
             * @default null
             */
            work?: string | null;
        };
        /** ResponseAttachment */
        ResponseAttachment: {
            /** Pages */
            pages: number | null;
            /** Url */
            url: string;
        };
        /** ResponsesPage */
        ResponsesPage: {
            /** Kind */
            kind: string | null;
            /** Limit */
            limit: number | null;
            /** Next Offset */
            next_offset: number | null;
            /** Offset */
            offset: number;
            /** Organisation */
            organisation: string | null;
            /** Publication */
            publication: string | null;
            /** Total */
            total: number;
        };
        /** ResultingAct */
        ResultingAct: {
            /** Celex */
            celex: string | null;
            /**
             * Celex Reads
             * @default null
             */
            celex_reads?: string | null;
            /**
             * Commission Document
             * @default null
             */
            commission_document?: string | null;
            /**
             * Council Document
             * @default null
             */
            council_document?: string | null;
            /**
             * Document
             * @default null
             */
            document?: string | null;
            /**
             * Label
             * @default null
             */
            label?: string | null;
            /** Link */
            link: string | null;
            /**
             * Opinion Document
             * @default null
             */
            opinion_document?: string | null;
            /**
             * Stated By
             * @default null
             */
            stated_by?: string | null;
            /**
             * Work
             * @default null
             */
            work?: string | null;
        };
        /**
         * ResultsOfVotesPlaceLinkEnd
         * @description An agenda item, or a line under one, in the results of votes annexed to a sitting's
         *     minutes.
         */
        ResultsOfVotesPlaceLinkEnd: {
            /**
             * Agenda Item
             * @description The agenda item's place in the file, from 1.
             */
            agenda_item: number;
            /**
             * Is
             * @description What this end of the link is, in words.
             */
            is: string;
            /**
             * Line
             * @description The line's place under the agenda item, from 1; null for the item itself.
             */
            line: number | null;
            /**
             * Results Of Votes File
             * @description Parliament's address of the file.
             */
            results_of_votes_file: string;
            /**
             * Title
             * @description The English title or published name of this end where Regelex holds a record stating one; omitted when none is held.
             * @default null
             */
            title?: string | null;
        };
        /**
         * RollCall
         * @description Recorded member positions. Corrections do not replace the original recorded vote.
         */
        RollCall: {
            /**
             * Corrections Reads
             * @default null
             */
            corrections_reads?: string | null;
            /**
             * @description Unavailable, with the reason: a Member's country and national party on the day of the vote, and the counts by them, are not given, since the error rate of Regelex's reading of them is not measured.
             * @default null
             */
            countries_and_national_parties_how?: components["schemas"]["HowKnown"] | null;
            /**
             * Groups Reads
             * @default null
             */
            groups_reads?: string | null;
            /**
             * Groups Stated By
             * @default null
             */
            groups_stated_by?: string | null;
            /**
             * Member Details
             * @description Each Member's political groups on the day of the vote: Regelex's reading of Parliament's dated memberships (`membership_how`), not what the roll call states; absent where that reading is not given.
             * @default null
             */
            member_details?: {
                [key: string]: components["schemas"]["MemberAffiliations"];
            } | null;
            /**
             * @description How `member_details` and `membership_stats` are known: Regelex's reading, with its method and measured error rate, for votes from 23 November 2021; unavailable, with the reason, before then, where it was not measured. The group the annex prints each Member under in this roll call is stated, under `positions`.
             * @default null
             */
            membership_how?: components["schemas"]["HowKnown"] | null;
            /**
             * Membership Organisations
             * @default null
             */
            membership_organisations?: {
                [key: string]: components["schemas"]["MembershipOrganisation"];
            } | null;
            /**
             * Membership Reads
             * @default null
             */
            membership_reads?: string | null;
            /** @default null */
            membership_sources?: components["schemas"]["MembershipSources"] | null;
            /**
             * @description The roll call's Members in favour, against and abstaining, counted by political group on the day of the vote: counted by Regelex from its reading (`membership_how`).
             * @default null
             */
            membership_stats?: components["schemas"]["MembershipCounts"] | null;
            /**
             * Membership Stats Reads
             * @default null
             */
            membership_stats_reads?: string | null;
            /**
             * Names
             * @default null
             */
            names?: {
                [key: string]: string;
            } | null;
            /**
             * Names Read On
             * @default null
             */
            names_read_on?: string | null;
            /**
             * @description Unavailable, with the reason: which Members did not vote is not given. Parliament records only who voted in favour, against or abstained.
             * @default null
             */
            non_participation_how?: components["schemas"]["HowKnown"] | null;
            /** Positions */
            positions: components["schemas"]["VotePosition"][];
            /** Vote */
            vote: string;
        };
        /** SearchAttachment */
        SearchAttachment: {
            /** Address */
            address: string;
            /** Heading */
            heading: string | null;
            /**
             * Name
             * @description The unit's name in words, as a text answer names it in wording.unit.name: 'Article 5, paragraph 1, point (f)', 'Appendix 1 (second occurrence)'.
             */
            name: string;
        };
        /** SearchConsultation */
        SearchConsultation: {
            /** Consultation */
            consultation: string;
            /** Feedback */
            feedback: string | null;
            /** Feedback Label */
            feedback_label: string | null;
            /** Found By */
            found_by: string[];
            /** Status */
            status: string | null;
            /** Status Label */
            status_label: string | null;
            /** Title */
            title: string | null;
            /** Url */
            url: string;
        };
        /**
         * SearchDocument
         * @description A document identified by its official number or a stated title.
         */
        SearchDocument: {
            /**
             * Celex
             * @description EUR-Lex document number, when established.
             */
            celex: string | null;
            /**
             * Court Document Kinds
             * @default null
             */
            court_document_kinds?: string[] | null;
            /** @default null */
            found_by?: components["schemas"]["MatchedTitle"] | null;
            /**
             * In Force Stated
             * @description Source statements, not an inferred legal status.
             */
            in_force_stated: string[];
            /**
             * Is
             * @description The kind of document, in plain words.
             */
            is: string;
            /**
             * Matched By
             * @default null
             */
            matched_by?: string | null;
            /**
             * Name
             * @description A court document's name as its own page names it: its title's first line and its case numbers, 'Judgment of the Court (Grand Chamber) of 16 July 2020. Case C-311/18'; given for court documents only.
             * @default null
             */
            name?: string | null;
            /** @default null */
            short_name?: components["schemas"]["SearchShortName"] | null;
            /**
             * Status Label
             * @description The document's status today in plain words, as its own record's `reading_status.status_label` states it: 'In force', 'In force (partially repealed)', 'In force (staged application)', 'Not yet in force', 'No longer in force', 'Proposal (not enacted law)', 'Consolidated text', 'Official Journal corrigendum', 'Published judgment' or 'Removed at source'; null when no distinct status applies.
             * @default null
             */
            status_label?: string | null;
            /**
             * Status Tone
             * @description Semantic tone accompanying `status_label`; null when `status_label` is null.
             * @default null
             */
            status_tone?: ("in-force" | "caution" | "removed" | "neutral") | null;
            /** Title */
            title: string | null;
            /**
             * Title Words Matched
             * @default null
             */
            title_words_matched?: string[] | null;
            /**
             * Work
             * @description Official document identifier at the Publications Office.
             */
            work: string;
        };
        /** SearchFlag */
        SearchFlag: {
            /** Detail */
            detail: string;
            /** Flag */
            flag: string;
        };
        /**
         * SearchPassage
         * @description A matching passage. Snippets can contain HTML bold tags around matching words; a passage
         *     found by its meaning alone has none.
         */
        SearchPassage: {
            act: components["schemas"]["SearchDocument"];
            /** Address */
            address: string;
            /** End */
            end: number;
            /** Heading */
            heading: string | null;
            /**
             * Language
             * @description Language edition of the matched wording.
             * @default ENG
             */
            language?: string;
            /**
             * Match Basis
             * @description How the passage was found: 'words' (it holds the query's words), 'meaning' (its meaning is close to the query's, though it does not hold its words) or 'words and meaning'; absent for a passage asked for by its law and citation. Where any passage was found by meaning, the units after those of a law the query names are listed by word order and meaning order combined (reciprocal rank fusion), not by `rank`. Closeness of meaning is not a legal relationship.
             * @default null
             */
            match_basis?: ("words" | "meaning" | "words and meaning") | null;
            /**
             * Name
             * @description The unit's name in words, as a text answer names it in wording.unit.name: 'Article 5, paragraph 1, point (f)', 'Appendix 1 (second occurrence)'.
             */
            name: string;
            /** Number Stated */
            number_stated: string | null;
            /**
             * Rank
             * @description How closely the passage's words match the query's words; 0 for a passage found by its meaning alone.
             */
            rank: number;
            /** @default null */
            served?: components["schemas"]["SearchServedWording"] | null;
            /** Snippet */
            snippet: string;
            /** @default null */
            source_document?: components["schemas"]["SearchAttachment"] | null;
            /** Start */
            start: number;
            /** Subdivision Type */
            subdivision_type: string;
            /** Version */
            version: string;
            /** Work */
            work: string;
        };
        /** SearchProcedure */
        SearchProcedure: {
            /** Procedure */
            procedure: string;
            /** Title */
            title: string;
            /** Title Stated By */
            title_stated_by: string;
            /** Url */
            url: string;
        };
        /**
         * SearchResponse
         * @description Search results grouped by document, passage, procedure and requested consultations.
         */
        SearchResponse: {
            /** Acts */
            acts: components["schemas"]["SearchDocument"][];
            /**
             * Cases
             * @description Cases before the EU courts; present only when the query is a case number.
             * @default null
             */
            cases?: components["schemas"]["CourtCaseSummary"][] | null;
            /**
             * Consultations
             * @description Present only when the query asks for consultations.
             * @default null
             */
            consultations?: components["schemas"]["SearchConsultation"][] | null;
            /**
             * Kinds
             * @description Counts by kind among the ranked title matches (up to 2,000 title matches, plus exact-number matches), before the result limit.
             */
            kinds: {
                [key: string]: number;
            };
            /** Procedures */
            procedures: components["schemas"]["SearchProcedure"][];
            /** Q */
            q: string;
            /**
             * Reads
             * @description Explanation when no results match.
             * @default null
             */
            reads?: string | null;
            /** Wording */
            wording: (components["schemas"]["SearchPassage"] | components["schemas"]["DocumentSearchPassage"])[];
        };
        /**
         * SearchServedWording
         * @description Freshness and qualifications of a standalone document's wording.
         */
        SearchServedWording: {
            /** Class */
            class: string;
            /**
             * Fetched
             * @default null
             */
            fetched?: string | null;
            /** Flags */
            flags: components["schemas"]["SearchFlag"][];
            /**
             * Last Checked
             * @default null
             */
            last_checked?: string | null;
            /** Reads */
            reads: string;
            /**
             * Requested Date
             * @default null
             */
            requested_date?: string | null;
        };
        /** SearchShortName */
        SearchShortName: {
            /** Name */
            name: string;
            /** Reads */
            reads: string;
            /**
             * Source
             * @default null
             */
            source?: string | null;
            /**
             * Source Says
             * @default null
             */
            source_says?: string | null;
            /** Stated By */
            stated_by: string;
        };
        /**
         * ServedVersion
         * @description Requested dated version and actual wording served, which may be an earlier version.
         */
        ServedVersion: {
            /**
             * Adopted Wording Held
             * @description Whether Regelex holds wording for the document as adopted in the requested language when no dated version is established for the requested date.
             * @default null
             */
            adopted_wording_held?: boolean | null;
            /** @default null */
            availability?: components["schemas"]["DocumentAvailability"] | null;
            /**
             * Class
             * @default null
             */
            class?: string | null;
            /**
             * Fetched
             * @default null
             */
            fetched?: string | null;
            /**
             * Last Checked
             * @default null
             */
            last_checked?: string | null;
            /**
             * Later Versions
             * @default null
             */
            later_versions?: string | null;
            /** @default null */
            latest?: components["schemas"]["SourceDeletion"] | null;
            /**
             * Note
             * @default null
             */
            note?: string | null;
            /**
             * Reads
             * @default null
             */
            reads?: string | null;
            /** @default null */
            served?: components["schemas"]["DocumentVersion"] | null;
            /**
             * Served Date
             * @default null
             */
            served_date?: string | null;
            /** @default null */
            version?: components["schemas"]["DocumentVersion"] | null;
        };
        /** SharedCitationReference */
        SharedCitationReference: {
            /**
             * Citations
             * @description The requested work's citation followed by the other work's citation.
             */
            citations: [
                components["schemas"]["CitationEdge"],
                components["schemas"]["CitationEdge"]
            ];
            /** Reference */
            reference: string;
        };
        /** SharedCitationReferences */
        SharedCitationReferences: {
            /**
             * Documents
             * @description Descriptions of requested and returned documents keyed by their canonical Publications Office address. Null when the search was incomplete.
             */
            documents: {
                [key: string]: components["schemas"]["CitationDocument"];
            } | null;
            /**
             * Incomplete Reason
             * @description Plain-language explanation when outcome is search_incomplete, otherwise null.
             */
            incomplete_reason: string | null;
            /**
             * Items
             * @description Other works ranked by exact overlap, breaking ties by canonical address. A pair of distinct works with no shared references has a count of zero. Null when the search was incomplete.
             */
            items: components["schemas"]["WorkWithSharedCitationReferences"][] | null;
            /**
             * Other Work
             * @description The other work's canonical address for a pair comparison, otherwise null.
             */
            other_work: string | null;
            /**
             * Outcome
             * @enum {string}
             */
            outcome: "complete" | "search_incomplete";
            /** Scope */
            scope: string;
            /**
             * Work
             * @description The canonical Publications Office address of the requested work.
             */
            work: string;
        };
        /**
         * SittingEventLinkEnd
         * @description Another event of a plenary sitting, by the identifier Parliament gives it.
         */
        SittingEventLinkEnd: {
            /** Event */
            event: string;
            /**
             * Is
             * @description What this end of the link is, in words.
             */
            is: string;
            /**
             * Title
             * @description The English title or published name of this end where Regelex holds a record stating one; omitted when none is held.
             * @default null
             */
            title?: string | null;
        };
        /**
         * SourceAnnotation
         * @description Source statements keyed by their published annotation names.
         */
        SourceAnnotation: {
            /** Target */
            target: string;
        } & {
            [key: string]: components["schemas"]["AnnotatedSourceValue"][];
        };
        /** SourceDeletion */
        SourceDeletion: {
            /** Reads */
            reads: string;
        };
        /** SourceMarkedChange */
        SourceMarkedChange: {
            /** Action */
            action: string;
            /**
             * Addresses
             * @description Every article, annex, recital, note, paragraph and point (a court document's section, block or operative part) the change's marked passage overlaps: the same units asking each of them alone names. A unit asked for itself is always named, first.
             */
            addresses: string[];
            /** By */
            by: string | null;
            /**
             * Category
             * @description Whether the named changing document is a corrigendum; the source action is kept separately, since a correction can be marked REPLACED.
             * @enum {string}
             */
            category: "amendment" | "corrigendum";
            /** Label */
            label: string;
            /**
             * Link
             * @default null
             */
            link?: string | null;
            /**
             * Own Words
             * @description Those of `addresses`, in their order, that are not in `whole`, enclose another address in `addresses`, and have non-whitespace wording of their own outside those child units inside the passages the source marks for the change (such as a paragraph's lead-in or closing subparagraph changed alongside one of its points). Pure whitespace separators between sibling child units do not count. Omitted when none.
             * @default null
             */
            own_words?: string[] | null;
            /**
             * Passage Reads
             * @default null
             */
            passage_reads?: string | null;
            /**
             * Whole
             * @description Those of `addresses`, in their order, whose whole wording, from its number to its end, lies inside the passages the source marks for the change: a paragraph inserted whole and every unit in it, but not the article it was inserted into, nor a paragraph that only holds an inserted point. A unit whose number the source leaves unmarked is not whole: the amending act replaced what follows the number. A note is measured from its label, (1), which Regelex prints and the source does not mark, so a note changed whole may be left out and listed only in `addresses`, never the reverse. A deletion leaves no wording, so it names a unit here only where the source states that unit was removed.
             */
            whole: string[];
        };
        /** SourceQualityIssue */
        SourceQualityIssue: {
            /**
             * Class
             * @description Whether this information is official, derived by Regelex, or unavailable.
             */
            class: string;
            /** Issue */
            issue: string;
            /** Label */
            label: string | null;
            /**
             * Message
             * @default null
             */
            message?: string[] | null;
            /**
             * Original Value
             * @default null
             */
            original_value?: string[] | null;
            /** Statement */
            statement: string;
            /** Value */
            value: string;
        };
        /** SourceUnavailable */
        SourceUnavailable: {
            /**
             * Page
             * @default null
             */
            page?: string | null;
            /** Read */
            read: boolean;
            /** Reads */
            reads: string;
            /**
             * Stated By
             * @default null
             */
            stated_by?: string | null;
        };
        /** StandaloneWordingStatus */
        StandaloneWordingStatus: {
            /** @default null */
            availability?: components["schemas"]["DocumentAvailability"] | null;
            /**
             * Class
             * @description Whether this information is official, derived by Regelex, or unavailable.
             */
            class: string;
            /**
             * Fetched
             * @default null
             */
            fetched?: string | null;
            /**
             * Flags
             * @default null
             */
            flags?: components["schemas"]["ReadingFlag"][] | null;
            /**
             * Last Checked
             * @default null
             */
            last_checked?: string | null;
            /** @default null */
            latest?: components["schemas"]["SourceDeletion"] | null;
            /** Reads */
            reads: string;
        };
        /**
         * StatedRangeOfAmendments
         * @description A range of amendments as a line states it, by its first and last number. The line does
         *     not list the amendments the range covers.
         */
        StatedRangeOfAmendments: {
            /** First Amendment */
            first_amendment: number;
            /** Last Amendment */
            last_amendment: number;
        };
        /**
         * StatementOfReadingOfRegelex
         * @description What Regelex's reading rests on: the heading the text adopted prints.
         */
        StatementOfReadingOfRegelex: {
            /**
             * Error Rate
             * @description The share of such links found wrong in a checked sample, with how it was measured and when.
             */
            error_rate: string;
            /**
             * @description The value the reading rests on, as the record prints it, and the record. Left out of a compact answer unless asked for.
             * @default null
             */
            evidence?: components["schemas"]["LinkEvidence"] | null;
            /**
             * How
             * @description `our reading`: worked out by Regelex from what the record prints. No source states the link.
             * @constant
             */
            how: "our reading";
            /**
             * Kind
             * @description The kind of link, by the name the relations answer gives it.
             */
            kind: string;
            /**
             * Method
             * @description How Regelex worked the link out, in plain words.
             */
            method: string;
            /**
             * Reason
             * @description Always null: a reading is not unavailable.
             */
            reason: null;
            /**
             * Stated By
             * @description Who makes the reading: Regelex, with the publisher of the record it reads.
             */
            stated_by: string;
            /**
             * States
             * @description What the value the reading rests on is, in words.
             */
            states: string;
        };
        /** StatusComponent */
        StatusComponent: {
            /** Detail */
            detail: string;
            /**
             * Last Updated
             * @default null
             */
            last_updated?: string | null;
            /** Name */
            name: string;
            /**
             * Status
             * @enum {string}
             */
            status: "operational" | "degraded";
        };
        /** StatusCorpus */
        StatusCorpus: {
            /** Eu Languages Held */
            eu_languages_held: number;
            /** Jurisdictions Total */
            jurisdictions_total: number;
            /** Jurisdictions With Acts */
            jurisdictions_with_acts: number;
            /**
             * Latest Change Observed
             * @default null
             */
            latest_change_observed?: string | null;
            /** Live Jurisdictions */
            live_jurisdictions: components["schemas"]["StatusLiveJurisdiction"][];
            /** Total Acts */
            total_acts: number;
            /** Total Nims */
            total_nims: number;
            /** Total Units */
            total_units: number;
        };
        /** StatusHosting */
        StatusHosting: {
            /** Customer Pii In Api */
            customer_pii_in_api: boolean;
            /** Provider */
            provider: string;
            /** Region */
            region: string;
        };
        /** StatusLiveJurisdiction */
        StatusLiveJurisdiction: {
            /** Act Count */
            act_count: number;
            /** Country Code */
            country_code: string;
            /** Country Name */
            country_name: string;
            /**
             * Latest Consolidation Date
             * @default null
             */
            latest_consolidation_date?: string | null;
            /** Nim Count */
            nim_count: number;
        };
        /** StructuredContainerNode */
        StructuredContainerNode: {
            /** Children */
            children: components["schemas"]["StructuredWordingNode"][];
            /**
             * Col
             * @default null
             */
            col?: number | null;
            /**
             * Colspan
             * @default null
             */
            colspan?: number | null;
            /**
             * Identifiers
             * @default null
             */
            identifiers?: {
                [key: string]: string;
            } | null;
            /**
             * @description discriminator enum property added by openapi-typescript
             * @enum {string}
             */
            kind: "caption" | "em" | "heading" | "item" | "link" | "list" | "p" | "reference" | "s" | "strong" | "sub" | "sup" | "table" | "tbody" | "td" | "th" | "tr" | "u";
            /**
             * Link Reads
             * @default null
             */
            link_reads?: string | null;
            /**
             * Reference Type
             * @default null
             */
            reference_type?: string | null;
            /**
             * Rowspan
             * @default null
             */
            rowspan?: number | null;
            /**
             * Url
             * @default null
             */
            url?: string | null;
        };
        /** StructuredImageNode */
        StructuredImageNode: {
            /**
             * @description discriminator enum property added by openapi-typescript
             * @enum {string}
             */
            kind: "image";
            /** Label */
            label: string;
            /**
             * Url
             * @default null
             */
            url?: string | null;
        };
        /** StructuredTextNode */
        StructuredTextNode: {
            /**
             * @description discriminator enum property added by openapi-typescript
             * @enum {string}
             */
            kind: "text";
            /** Text */
            text: string;
        };
        /**
         * StructuredUnitStartNode
         * @description Where a unit begins inside the wording: it holds no text. It stands in the innermost
         *     part the unit begins in; a unit that holds no text (an empty table row) is marked after its
         *     empty part, so a marker can stand directly in a table, its body or a row. A page of a
         *     document read from a PDF (pag_2) is marked where the page breaks, which can be inside a
         *     paragraph or a sentence: pages do not nest with the document's own units.
         */
        StructuredUnitStartNode: {
            /**
             * Address
             * @description The unit's full address, as `wording.unit.address` and `contents` state it (art_5.par_1.pnt_a; anx_II.pnt@3 for a unit told apart by its occurrence). Each address is marked once, and asked, answers this unit; a unit the wording gives the same address as another unit is not marked, since that address answers the flag several_units.
             */
            address: string;
            /**
             * @description discriminator enum property added by openapi-typescript
             * @enum {string}
             */
            kind: "unit";
        };
        /**
         * StructuredWordingNode
         * @description Recursive source structure, with required text, image label or ordered children, and a
         *     zero-width unit node where each unit begins.
         */
        StructuredWordingNode: components["schemas"]["StructuredTextNode"] | components["schemas"]["StructuredImageNode"] | components["schemas"]["StructuredUnitStartNode"] | components["schemas"]["StructuredContainerNode"];
        /** SuggestedTool */
        SuggestedTool: {
            /** Arguments */
            arguments: {
                [key: string]: string;
            };
            /** Name */
            name: string;
        };
        /** SummaryLink */
        SummaryLink: {
            /** Label */
            label: string;
            /** Url */
            url: string;
        };
        /**
         * TabledAmendment
         * @description A proposed edit as tabled, with the original and proposed wording. This does not
         *     establish adoption.
         */
        TabledAmendment: {
            /** Amends */
            amends: string | null;
            /** By */
            by: components["schemas"]["AmendmentAuthor"][];
            /** Columns */
            columns: components["schemas"]["AmendmentColumn"][] | null;
            /** Justification */
            justification: string | null;
            /** Number */
            number: number;
            /** Original */
            original: string | null;
            /** Other Lines */
            other_lines: string[];
            /** Target */
            target: string | null;
        };
        /**
         * TabledAmendmentStep
         * @description The amendment as a list of amendments tabled for the plenary vote prints it.
         */
        TabledAmendmentStep: {
            /**
             * How
             * @description `stated`: every record the step rests on states it. `unavailable`: no source read states the step; it is listed in its place, never left out, and `reason` says why.
             * @enum {string}
             */
            how: "stated" | "unavailable";
            /**
             * @description The list of amendments that prints it; null when none read does. A compact answer gives a value once: where an earlier step of the answer holds the same in this field, the field is left out here and `sections.same_as` names it with that step's field (`steps.7.reached` with `steps.3.reached`, steps counted from 0).
             * @default null
             */
            reached?: components["schemas"]["ParliamentDocumentLinkEnd"] | null;
            /**
             * Reason
             * @description Why the step is unavailable; null when stated. A compact answer gives a value once: where an earlier step of the answer holds the same in this field, the field is left out here and `sections.same_as` names it with that step's field (`steps.7.reached` with `steps.3.reached`, steps counted from 0).
             * @default null
             */
            reason?: string | null;
            /**
             * Statement
             * @description What the step says, in plain words.
             */
            statement: string;
            /**
             * Statements
             * @description Each record's statement the step rests on; empty when it rests on none. A compact answer gives a value once: where an earlier step of the answer holds the same in this field, the field is left out here and `sections.same_as` names it with that step's field (`steps.7.reached` with `steps.3.reached`, steps counted from 0).
             */
            statements?: components["schemas"]["TraceStatement"][];
            /**
             * Step
             * @constant
             */
            step: "amendment as tabled";
            tabled: components["schemas"]["TraceTabledAmendment"] | null;
        };
        /**
         * TextAdoptedStep
         * @description A text adopted: walking forward, one whose record states that it adopts the document
         *     amended; walking back, one whose record states that the procedure produced it.
         */
        TextAdoptedStep: {
            /**
             * Date
             * @description The text adopted's date, as its own record states it; null when that record is not held or states none. A report can have several texts adopted: their dates and each vote's `sitting_date` show the order in time, which no step works out.
             */
            date: string | null;
            /**
             * How
             * @description `stated`: every record the step rests on states it. `unavailable`: no source read states the step; it is listed in its place, never left out, and `reason` says why.
             * @enum {string}
             */
            how: "stated" | "unavailable";
            /**
             * @description The text adopted; null when none is reached. A compact answer gives a value once: where an earlier step of the answer holds the same in this field, the field is left out here and `sections.same_as` names it with that step's field (`steps.7.reached` with `steps.3.reached`, steps counted from 0).
             * @default null
             */
            reached?: components["schemas"]["ParliamentDocumentLinkEnd"] | null;
            /**
             * Reason
             * @description Why the step is unavailable; null when stated. A compact answer gives a value once: where an earlier step of the answer holds the same in this field, the field is left out here and `sections.same_as` names it with that step's field (`steps.7.reached` with `steps.3.reached`, steps counted from 0).
             * @default null
             */
            reason?: string | null;
            /**
             * Statement
             * @description What the step says, in plain words.
             */
            statement: string;
            /**
             * Statements
             * @description Each record's statement the step rests on; empty when it rests on none. A compact answer gives a value once: where an earlier step of the answer holds the same in this field, the field is left out here and `sections.same_as` names it with that step's field (`steps.7.reached` with `steps.3.reached`, steps counted from 0).
             */
            statements?: components["schemas"]["TraceStatement"][];
            /**
             * Step
             * @constant
             */
            step: "text adopted";
        };
        /**
         * TextResponse
         * @description Whole text or one passage, with version selection and source qualifications.
         */
        TextResponse: {
            /** @default null */
            act?: components["schemas"]["UnderlyingAct"] | null;
            /**
             * @description Strictly abstaining provision-level application reading from the served act's own application and transitional articles, labelled `our reading` with verbatim source clauses, linked application articles, and amending-act postponement guards. English-edition only (`lang='en'`): present on English single-provision reads of operative units in acts with identified application or transitional articles; omitted for other language editions and non-operative parts (recitals, preamble, titles, signatures).
             * @default null
             */
            application_schedule?: components["schemas"]["ProvisionApplicationSchedule"] | null;
            /** Applies Later */
            applies_later: components["schemas"]["LaterApplication"][] | null;
            /**
             * Contents
             * @description The contents of the version served, whatever unit is asked: its articles, annexes and attached documents (a court document's parts, sections and paragraphs) in text order. The section `contents`; absent when the wording is not held.
             * @default null
             */
            contents?: components["schemas"]["ContentsEntry"][] | null;
            /** @default null */
            deleted?: components["schemas"]["SourceDeletion"] | null;
            /**
             * Flags
             * @description Qualifications and uncertainty that must accompany this information.
             */
            flags: components["schemas"]["ReadingFlag"][];
            /**
             * @description Requested language edition when other than the default English.
             * @default null
             */
            language?: components["schemas"]["ReadingLabel"] | null;
            /**
             * Not Established
             * @default null
             */
            not_established?: number | null;
            /**
             * On
             * @description Reading date, today by default; not a per-provision application date.
             */
            on: string;
            /** @default null */
            prior?: components["schemas"]["PriorWording"] | null;
            /**
             * @description Authoritative legal-status, date-clock and unconsolidated-change summary.
             * @default null
             */
            reading_status?: components["schemas"]["ReadingStatusSummary"] | null;
            /**
             * Requested
             * @description Requested legal document identifier, normalized to its canonical spelling.
             */
            requested: string;
            /** @default null */
            sections?: components["schemas"]["ReadingSections"] | null;
            /** @description Selected and readable versions; reads and availability explain differences. */
            served: components["schemas"]["ServedVersion"] | null;
            /** Unconsolidated */
            unconsolidated: number | null;
            /**
             * @description Whether the served or requested version is the latest in this language.
             * @default null
             */
            version_currency?: components["schemas"]["VersionCurrencySummary"] | null;
            wording: components["schemas"]["DocumentWording"];
        };
        /**
         * ThingReachedStep
         * @description The document amended, the procedure, or a final act the procedure lists.
         */
        ThingReachedStep: {
            /**
             * How
             * @description `stated`: every record the step rests on states it. `unavailable`: no source read states the step; it is listed in its place, never left out, and `reason` says why.
             * @enum {string}
             */
            how: "stated" | "unavailable";
            /**
             * Reached
             * @description The document, the procedure or the act; null when none is reached. A compact answer gives a value once: where an earlier step of the answer holds the same in this field, the field is left out here and `sections.same_as` names it with that step's field (`steps.7.reached` with `steps.3.reached`, steps counted from 0).
             * @default null
             */
            reached?: components["schemas"]["ParliamentDocumentLinkEnd"] | components["schemas"]["ProcedureLinkEnd"] | components["schemas"]["DocumentByCelexLinkEnd"] | null;
            /**
             * Reason
             * @description Why the step is unavailable; null when stated. A compact answer gives a value once: where an earlier step of the answer holds the same in this field, the field is left out here and `sections.same_as` names it with that step's field (`steps.7.reached` with `steps.3.reached`, steps counted from 0).
             * @default null
             */
            reason?: string | null;
            /**
             * Statement
             * @description What the step says, in plain words.
             */
            statement: string;
            /**
             * Statements
             * @description Each record's statement the step rests on; empty when it rests on none. A compact answer gives a value once: where an earlier step of the answer holds the same in this field, the field is left out here and `sections.same_as` names it with that step's field (`steps.7.reached` with `steps.3.reached`, steps counted from 0).
             */
            statements?: components["schemas"]["TraceStatement"][];
            /**
             * Step
             * @enum {string}
             */
            step: "document amended" | "procedure" | "final act";
        };
        /** TraceAsked */
        TraceAsked: {
            /** @description The document the amendment was asked as an amendment to. */
            amended_document: components["schemas"]["ParliamentDocumentLinkEnd"];
            amendment: components["schemas"]["ParliamentDocumentLinkEnd"];
            /** Amendment Number */
            amendment_number: number;
        };
        /** TraceBackFromActAsked */
        TraceBackFromActAsked: {
            /** @description The act the trace was asked back from. */
            celex: components["schemas"]["AskedDocumentByCelex"];
        };
        /** TraceBackFromProcedureAsked */
        TraceBackFromProcedureAsked: {
            /** @description The procedure the trace was asked from. */
            procedure: components["schemas"]["ProcedureLinkEnd"];
        };
        /**
         * TraceBackResponse
         * @description From an adopted act or a procedure, back through what the sources state, to the lists
         *     of amendments and the votes on them. A step no source states is listed as unavailable,
         *     or, for the amendment of the text adopted, as Regelex's reading. No step claims cause:
         *     no source states which tabled amendment an amendment of a text adopted comes from, and
         *     the reading compares no wording.
         */
        TraceBackResponse: {
            /** Asked */
            asked: components["schemas"]["TraceBackFromActAsked"] | components["schemas"]["TraceBackFromProcedureAsked"];
            /**
             * Our Readings Left Out
             * @description Links worked out by Regelex that are not released, met on the way: counted, not served. The one reading served is the `amendment of the text adopted`.
             */
            our_readings_left_out: number;
            /** Reads */
            reads: string;
            /**
             * @description Links along the walk, given in the records section.
             * @default null
             */
            related_records?: components["schemas"]["RelatedPolicyRecords"] | null;
            /** @default null */
            sections?: components["schemas"]["ContextSections"] | null;
            /**
             * Steps
             * @description In order: asked from an act, the procedure that lists it as final act; asked from a procedure, the final act it lists; each text adopted the procedure produced; the document each adopts, and the committee's draft report the procedure produced or a report reached states that it adopts; for each text adopted, the amendment of the text adopted (Regelex's reading, or unavailable); the lists of amendments to each of those documents; a page of the votes on their amendments, each followed by its decision and roll call; for each draft report, a `vote` step that says the votes on its amendments, taken in committee, are not held; the opinions committees gave in the procedure. Every step but the paged votes is on every page; a step that holds lists of amendments or opinions gives a page of them.
             */
            steps: (components["schemas"]["ThingReachedStep"] | components["schemas"]["AmendmentOfTextAdoptedStep"] | components["schemas"]["TextAdoptedStep"] | components["schemas"]["ListsOfAmendmentsStep"] | components["schemas"]["VoteOnAmendmentToDocumentStep"] | components["schemas"]["DecisionAndRollCallStep"] | components["schemas"]["CommitteeOpinionsStep"])[];
            /** @description The `vote` steps given a page at a time, of how many: `total`, `offset`, `limit` and `next_offset`, null when none is left. The `vote` step that says a committee's votes are not held is on every page and is not counted. */
            votes_page: components["schemas"]["ListPage"];
        };
        /**
         * TraceDecisionVote
         * @description The vote as Parliament's decision states it, in the fields of a vote answer.
         */
        TraceDecisionVote: {
            /** Abstention */
            abstention: number | null;
            /** Against */
            against: number | null;
            /** Date */
            date: string | null;
            /** Favor */
            favor: number | null;
            /** Method */
            method: string | null;
            /** Method Label */
            method_label: string | null;
            /** Outcome */
            outcome: string | null;
            /** Outcome Label */
            outcome_label: string | null;
            /**
             * Roll Call
             * @description Whether the decision lists how each Member voted.
             */
            roll_call: boolean;
            /** Title */
            title: string | null;
            /** Vote */
            vote: string;
        };
        /**
         * TraceFromEitherEnd
         * @description A trace: from one amendment forward (asked with `amendment`, or `report` and
         *     `number`), or from an adopted act or a procedure back (asked with `celex` or
         *     `procedure`).
         */
        TraceFromEitherEnd: components["schemas"]["TraceResponse"] | components["schemas"]["TraceBackResponse"];
        /**
         * TraceResponse
         * @description From one amendment tabled for the plenary vote, forward through what the sources
         *     state. A step no source states is listed as unavailable. No step claims cause.
         */
        TraceResponse: {
            asked: components["schemas"]["TraceAsked"];
            /**
             * Our Readings Left Out
             * @description Links worked out by Regelex that are not released, met on the way: counted, not served. The one reading served is the `amendment of the text adopted`.
             */
            our_readings_left_out: number;
            /** Reads */
            reads: string;
            /** @default null */
            sections?: components["schemas"]["ContextSections"] | null;
            /**
             * Steps
             * @description In order: the amendment as tabled; a page of the votes, each stated one followed by its decision and roll call; the document amended; for each text adopted, the amendment of the text adopted (Regelex's reading, or unavailable); each text adopted; the procedure; the final act; the changes it makes to other acts. Every step but the votes is on every page.
             */
            steps: (components["schemas"]["TabledAmendmentStep"] | components["schemas"]["VoteStep"] | components["schemas"]["DecisionAndRollCallStep"] | components["schemas"]["ThingReachedStep"] | components["schemas"]["AmendmentOfTextAdoptedStep"] | components["schemas"]["TextAdoptedStep"] | components["schemas"]["ChangesStep"])[];
            /** @description The `vote` steps given, of how many: `total`, `offset`, `limit` and `next_offset`, null when none is left. */
            votes_page: components["schemas"]["ListPage"];
        };
        /**
         * TraceStatement
         * @description One record's statement that a step rests on: a stored link, or a value two records
         *     state alike.
         */
        TraceStatement: {
            /**
             * @description Left out of a compact answer unless asked for.
             * @default null
             */
            evidence?: components["schemas"]["LinkEvidence"] | null;
            /**
             * How
             * @description `stated`: copied from a field of the record. `unavailable`: the record expected to state it does not.
             * @enum {string}
             */
            how: "stated" | "unavailable";
            /**
             * Kind
             * @description The kind of link, by the name the relations answer gives it, when the statement is a link Regelex holds; null for a value that is no link, such as a number two records state.
             */
            kind: string | null;
            /**
             * Reason
             * @description Why it is unavailable; null when stated.
             */
            reason: string | null;
            /**
             * Stated By
             * @description Who publishes the record.
             */
            stated_by: string;
            /**
             * States
             * @description What the value the record states is, in words.
             */
            states: string;
        };
        /**
         * TraceTabledAmendment
         * @description What the list of amendments prints for the amendment, as a procedure answer's
         *     `amendments` give it, without its wording.
         */
        TraceTabledAmendment: {
            /**
             * Amends
             * @description The text amended, as printed.
             */
            amends: string | null;
            /**
             * By
             * @description Who tabled it: the lines of Members and of bodies they act on behalf of, in the printed order, names as printed.
             */
            by: components["schemas"]["AmendmentAuthor"][];
            /** Number */
            number: number | null;
            /**
             * Original
             * @description The language it was tabled in, as printed.
             */
            original: string | null;
            /**
             * Standing
             * @description What a tabled amendment is and is not.
             */
            standing: string;
            /**
             * Target
             * @description The passage amended, as printed.
             */
            target: string | null;
        };
        /**
         * TraceVoteLine
         * @description One line of the results of votes annexed to a sitting's minutes, each value as the file
         *     states it. A list of votes (from 15 January 2024) states codes; the annex as printed
         *     (before) states symbols, whose meaning its own table of abbreviations gives.
         */
        TraceVoteLine: {
            /** Abstentions */
            abstentions: string | null;
            /** Against */
            against: string | null;
            /**
             * Amendment Number
             * @description The line's amendment number, whole as stated: one number, several, or ranges, with the marks printed on them.
             */
            amendment_number: string | null;
            /**
             * Amendment Number Part
             * @description The part of it that names the amendment asked, or a range whose first and last number its number lies between, as stated, with any mark printed on it.
             */
            amendment_number_part: string | null;
            /**
             * Author
             * @description Who tabled what was voted, as the line states it.
             */
            author: string | null;
            /**
             * Corresponding Part
             * @description Set when that part prints the mark the file's own table of abbreviations states as "corresponding part", as printed (CP1 of 118CP1): the line then states a vote on that part of the amendment, and its result and numbers are the part's. Where the decision under the line's voting number names the whole amendment instead, the step says the two records differ.
             */
            corresponding_part: string | null;
            /** In Favour */
            in_favour: string | null;
            /** Label */
            label: string | null;
            /**
             * Published Under
             * @description Each file that states the line. Several when Parliament publishes one annex under several sittings and each of its files states the line alike: the records then do not state on which of those sittings the vote was taken.
             */
            published_under: components["schemas"]["PublicationOfVoteLine"][];
            /**
             * Remarks
             * @description How the vote was taken, as stated: a roll call, an electronic vote, a split or separate vote.
             */
            remarks: string | null;
            /** Remarks Type Code */
            remarks_type_code: string | null;
            /**
             * Result Code
             * @description The result as a list of votes states it.
             */
            result_code: string | null;
            /**
             * Result Symbol
             * @description The result as a printed annex prints it.
             */
            result_symbol: string | null;
            /**
             * Result Symbol Meaning
             * @description What the file's own table of abbreviations states that symbol means.
             */
            result_symbol_meaning: string | null;
            /**
             * Result Type Code
             * @description How the result was established, as a list of votes states it.
             */
            result_type_code: string | null;
            /** @description Set when that part is a range: the line then states a vote on the range, and its result and numbers are the range's. Null when the part is the amendment's own number. */
            stated_range: components["schemas"]["StatedRangeOfAmendments"] | null;
            /** Subject */
            subject: string | null;
            /** Voters Count */
            voters_count: string | null;
            /**
             * Voting Number
             * @description The line's number in the sitting's voting list; a printed annex states none.
             */
            voting_number: string | null;
        };
        /** TranslatedTitle */
        TranslatedTitle: {
            /** Language */
            language: string;
            /**
             * Stated By
             * @default null
             */
            stated_by?: string | null;
            /** Title */
            title: string;
        };
        /**
         * TranspositionCoverage
         * @description Summary counts of EU-27 Member States and stated national implementing measures.
         */
        TranspositionCoverage: {
            /**
             * Member States Total
             * @description Total Member States covered by this response (27, or 1 when filtered by country).
             */
            member_states_total: number;
            /**
             * Member States With Measures
             * @description Count of Member States in the response with at least one stated measure.
             */
            member_states_with_measures: number;
            /**
             * Total Measures
             * @description Total number of stated national implementing measures across the response.
             */
            total_measures: number;
        };
        /**
         * TranspositionMeasure
         * @description One national implementing measure as stated in Publications Office records.
         */
        TranspositionMeasure: {
            /**
             * Celex
             * @description The measure's EUR-Lex sector-7 CELEX identifier, or null when unstated.
             * @default null
             */
            celex?: string | null;
            /**
             * Document Date
             * @description Document date stated on the measure (YYYY-MM-DD), or null when unstated.
             * @default null
             */
            document_date?: string | null;
            /**
             * Eli
             * @description European Legislation Identifier stated for the national measure, or null.
             * @default null
             */
            eli?: string | null;
            /**
             * Entry Into Force Date
             * @description Entry-into-force date stated on the measure (YYYY-MM-DD), or null.
             * @default null
             */
            entry_into_force_date?: string | null;
            /**
             * How
             * @description Always `stated`: copied from the Publications Office record.
             * @constant
             */
            how: "stated";
            /**
             * @description Held official national act matched to this notified implementing measure by official ELI or national identifier, or null when none is held.
             * @default null
             */
            national_act?: components["schemas"]["LinkedNationalAct"] | null;
            /**
             * Notification Date
             * @description Notification or transposition date stated on the measure (YYYY-MM-DD), or null.
             * @default null
             */
            notification_date?: string | null;
            /**
             * Official Url
             * @description Official EUR-Lex or Publications Office URL for the measure.
             */
            official_url: string;
            /**
             * Source Url
             * @description Publications Office record address backing this entry.
             */
            source_url: string;
            /**
             * Stated By
             * @description Publisher of the underlying official record.
             */
            stated_by: string;
            /**
             * Title
             * @description Title of the national implementing measure as stated, or null when absent.
             * @default null
             */
            title?: string | null;
            /**
             * Work
             * @description The Publications Office work address of the measure.
             */
            work: string;
        };
        /**
         * TranspositionResponse
         * @description EU-27 national transposition measures notified for an EU directive or legal act.
         */
        TranspositionResponse: {
            /**
             * Act Held
             * @description Whether Regelex currently holds the Publications Office record for this act.
             */
            act_held: boolean;
            /**
             * Celex
             * @description Canonical CELEX number of the requested EU act.
             */
            celex: string;
            /**
             * Country Filter
             * @description Normalized ISO alpha-2 country filter applied, or null for all 27 Member States.
             * @default null
             */
            country_filter?: string | null;
            /** @description Counts of Member States with stated measures and total stated measures. */
            coverage: components["schemas"]["TranspositionCoverage"];
            /**
             * How
             * @description `stated` when at least one national implementing measure is held for the act; `unavailable` when none is held.
             * @enum {string}
             */
            how: "stated" | "unavailable";
            /**
             * Member States
             * @description Transposition entries grouped by EU Member State (all 27 by default, or the one Member State requested via `country`).
             */
            member_states: components["schemas"]["MemberStateTransposition"][];
            /**
             * Official Url
             * @description Official EUR-Lex URL for the EU act.
             */
            official_url: string;
            /**
             * Qualification
             * @description Explicit qualification explaining that notified measures do not by themselves establish complete, timely, or compliant transposition.
             */
            qualification: string;
            /**
             * Regelex Url
             * @description Regelex reading page path for the act, or null when not held.
             * @default null
             */
            regelex_url?: string | null;
            /**
             * Stated By
             * @description Publisher of the underlying official records.
             */
            stated_by: string;
            /**
             * Title
             * @description English title of the act as stated by the Publications Office, or null.
             * @default null
             */
            title?: string | null;
            /**
             * Transposition Deadlines
             * @description Transposition deadline dates (YYYY-MM-DD) stated on the directive, if any.
             */
            transposition_deadlines: string[];
            /**
             * Unavailable Reason
             * @description Explanation when `how` is `unavailable`; null when measures are stated.
             * @default null
             */
            unavailable_reason?: string | null;
            /**
             * Work
             * @description Publications Office work address of the act, or null when not held.
             * @default null
             */
            work?: string | null;
        };
        /** TypedLegalDate */
        TypedLegalDate: {
            /** Comment Codes */
            comment_codes: string[][];
            /** Comments */
            comments: string[];
            /** Date */
            date: string | null;
            /** Malformed */
            malformed: string[];
            /** Not A Date */
            not_a_date: string | null;
            /**
             * Reads
             * @default null
             */
            reads?: string | null;
            /** Stated */
            stated: string;
            /** Types */
            types: string[];
        };
        /** UnavailableRegister */
        UnavailableRegister: {
            /** Held */
            held: boolean;
            /**
             * List Exported On
             * @default null
             */
            list_exported_on?: string | null;
            /** Read */
            read: boolean;
            /**
             * Read On
             * @default null
             */
            read_on?: string | null;
            /** Reads */
            reads: string;
        };
        /**
         * UnavailableVoteContext
         * @description A linked official summary whose wording is unavailable for this procedure.
         */
        UnavailableVoteContext: {
            /**
             * @description Set when the summary is linked to the vote only through the procedure of a vote item Regelex reads (`vote_item_how`): how that link is known.
             * @default null
             */
            link_how?: components["schemas"]["HowKnown"] | null;
            /**
             * Reads
             * @description Why the linked summary has no wording in this answer.
             */
            reads: string;
            /** Url */
            url: string;
        };
        /** UnderlyingAct */
        UnderlyingAct: {
            /** Celex */
            celex: string | null;
            /** Work */
            work: string;
        };
        /** UnitedNationsDocumentLinkEnd */
        UnitedNationsDocumentLinkEnd: {
            /**
             * Is
             * @description What this end of the link is, in words.
             */
            is: string;
            /** Link */
            link: string;
            /**
             * Title
             * @description The English title or published name of this end where Regelex holds a record stating one; omitted when none is held.
             * @default null
             */
            title?: string | null;
            /** Un Symbol */
            un_symbol: string;
        };
        /** UnreadApplicationPointer */
        UnreadApplicationPointer: {
            /** Reads */
            reads: string;
            /** Stated */
            stated: string;
        };
        /** ValidityStatement */
        ValidityStatement: {
            /** By */
            by: string;
            /**
             * From
             * @default null
             */
            from?: string[] | null;
            /** Link */
            link: string;
            /** Reads */
            reads: string;
            /** Roles */
            roles: string[];
            /**
             * Until
             * @default null
             */
            until?: string[] | null;
            /**
             * Where
             * @default null
             */
            where?: string[] | null;
        };
        /** VersionCoverage */
        VersionCoverage: {
            /**
             * As Of
             * @default null
             */
            as_of?: string | null;
            /** Complete */
            complete: boolean;
            /**
             * Not Fetched
             * @description Source identifiers of listed versions not yet available here.
             * @default null
             */
            not_fetched?: string[] | null;
            /**
             * Reads
             * @default null
             */
            reads?: string | null;
            /**
             * Stated
             * @default null
             */
            stated?: number | null;
            /**
             * Stored
             * @default null
             */
            stored?: number | null;
        };
        /**
         * VersionCurrencySummary
         * @description Whether the served or requested version is the latest published wording in this language.
         */
        VersionCurrencySummary: {
            /** Is Latest */
            is_latest: boolean;
            /**
             * Label
             * @description Plain-English version currency badge (for example 'Latest consolidated version', 'Latest English version', 'Earlier version (latest: 2026-09-18)', 'Upcoming version (2030-03-19)').
             */
            label: string;
            /** Latest Celex */
            latest_celex: string | null;
            /** Latest Date */
            latest_date: string | null;
            /**
             * Reason
             * @description Plain-English explanation of the version currency assessment.
             */
            reason: string;
            /**
             * Tone
             * @enum {string}
             */
            tone: "latest" | "caution" | "neutral";
            /**
             * Upcoming Celex
             * @description Next future-dated consolidated version in this language when already published ahead of the reading date.
             * @default null
             */
            upcoming_celex?: string | null;
            /**
             * Upcoming Date
             * @description Effective date (YYYY-MM-DD) of `upcoming_celex` when present.
             * @default null
             */
            upcoming_date?: string | null;
        };
        /** VoteDocument */
        VoteDocument: {
            /** Document */
            document: string;
            /** Link */
            link: string | null;
        };
        /** VoteGroup */
        VoteGroup: {
            /** Group */
            group: string | null;
            /** Members */
            members: string[];
        };
        /**
         * VoteItemLinkEnd
         * @description The votes on one agenda item of one plenary sitting, as a procedure answer's
         *     `vote_items` name it.
         */
        VoteItemLinkEnd: {
            /**
             * Is
             * @description What this end of the link is, in words.
             */
            is: string;
            /** Sitting */
            sitting: string;
            /**
             * Title
             * @description The English title or published name of this end where Regelex holds a record stating one; omitted when none is held.
             * @default null
             */
            title?: string | null;
            /** Vote Item */
            vote_item: string;
        };
        /**
         * VoteLinkEnd
         * @description A vote of a plenary sitting, by the identifier of the decision Parliament publishes for
         *     it, as the vote answers take it.
         */
        VoteLinkEnd: {
            /**
             * Api
             * @description The vote as JSON, with how each Member voted in a roll call. It does not establish that the vote is held.
             */
            api: string;
            /**
             * Is
             * @description What this end of the link is, in words.
             */
            is: string;
            /** Page */
            page: string;
            /** Sitting */
            sitting: string;
            /**
             * Title
             * @description The English title or published name of this end where Regelex holds a record stating one; omitted when none is held.
             * @default null
             */
            title?: string | null;
            /** @description The MCP tool and arguments that read the vote. */
            tool: components["schemas"]["SuggestedTool"];
            /** Vote */
            vote: string;
        };
        /**
         * VoteListSummary
         * @description One recorded vote in `/api/v1/votes`, with member-specific fields when `member` is set.
         */
        VoteListSummary: {
            /** About */
            about: string | null;
            /** Abstention */
            abstention: number | null;
            /** Against */
            against: number | null;
            /** Attendees */
            attendees: number | null;
            /** Comment */
            comment: string | null;
            /** Date */
            date: string | null;
            /**
             * Document Parts
             * @description The documents the decision states the vote was taken on a part of. Null as `documents` is.
             */
            document_parts: components["schemas"]["VoteDocument"][] | null;
            /**
             * Documents
             * @description The documents Parliament's decision states the vote was taken on. Null while Regelex has not yet read them from the sitting's decisions (`documents_reads`).
             */
            documents: components["schemas"]["VoteDocument"][] | null;
            /**
             * Documents Reads
             * @description Only where `documents` is null: why, in plain words.
             * @default null
             */
            documents_reads?: string | null;
            /** Favor */
            favor: number | null;
            /** Heading */
            heading: string | null;
            /**
             * Member Intended Positions
             * @description Present when filtered by `member`: any separate later corrections or voting intentions recorded for that Member on this decision.
             * @default null
             */
            member_intended_positions?: components["schemas"]["MemberIntendedPosition"][] | null;
            /**
             * Member Position
             * @description Present when filtered by `member`: the Member's recorded ballot position (`favor`, `against` or `abstention`), excluding later voting intentions.
             * @default null
             */
            member_position?: string | null;
            /**
             * Member Position Label
             * @description Present when filtered by `member`: official label for `member_position`.
             * @default null
             */
            member_position_label?: string | null;
            /** Method */
            method: string | null;
            /** Method Label */
            method_label: string | null;
            /** Outcome */
            outcome: string | null;
            /** Outcome Label */
            outcome_label: string | null;
            /**
             * Outcome Reads
             * @default null
             */
            outcome_reads?: string | null;
            /**
             * Procedures
             * @description Present when filtered by `member`: procedures stated by the vote item.
             * @default null
             */
            procedures?: string[] | null;
            /** Reference Text */
            reference_text: string | null;
            /** Requested */
            requested: components["schemas"]["VoteRequest"][];
            /** Roll Call */
            roll_call: boolean;
            /** Stated By */
            stated_by: string;
            /** Time */
            time: string | null;
            /** Title */
            title: string | null;
            /** Vote */
            vote: string;
            /**
             * Vote Item
             * @description The vote item (the votes on one agenda item of one sitting) the vote is under, known as `vote_item_how` says: before 15 January 2024 Parliament's decisions state none, and a vote item given then is Regelex's reading.
             */
            vote_item: string | null;
            vote_item_how: components["schemas"]["HowKnown"];
        };
        /**
         * VoteOnAmendmentToDocumentStep
         * @description One vote reached by walking back from an act or a procedure: one line of a sitting's
         *     results of votes and one amendment number, or one range, it prints under an agenda item
         *     that names the document amended. The step is the one the trace from that amendment gives
         *     for the line, with what the line prints, and the amendment that names where the records
         *     join the line to it, beside it. Three kinds of step are no one line: one that counts the
         *     lines whose amendment number is not read, with each number as printed; one for each
         *     annex whose lines are not read; and one for each committee's draft report, which says
         *     that the votes on its amendments, taken in committee, are not held, on every page and
         *     outside the count of `votes_page`.
         */
        VoteOnAmendmentToDocumentStep: {
            /**
             * Abbreviations
             * @description The table of abbreviations and symbols a printed annex states, row by row, for reading the line's result and remarks; null for a list of votes. Left out of a compact answer unless asked for. A compact answer gives a value once: where an earlier step of the answer holds the same in this field, the field is left out here and `sections.same_as` names it with that step's field (`steps.7.reached` with `steps.3.reached`, steps counted from 0).
             * @default null
             */
            abbreviations?: (string | null)[][] | null;
            /** @description What the line prints, and the amendment or range that names where the records join the line to it. Null for a step that is no one line. */
            amendment_voted_on: components["schemas"]["AmendmentVotedOn"] | null;
            /**
             * How
             * @description `stated`: every record the step rests on states it. `unavailable`: no source read states the step; it is listed in its place, never left out, and `reason` says why.
             * @enum {string}
             */
            how: "stated" | "unavailable";
            /**
             * Lines
             * @description The step's one line, each value as stated. Empty when no line is read or the line is joined to no one document.
             */
            lines: components["schemas"]["TraceVoteLine"][];
            /**
             * @description The line's place, when one file states the line; null when several do (the line's `published_under` gives each place) or no line is read. A compact answer gives a value once: where an earlier step of the answer holds the same in this field, the field is left out here and `sections.same_as` names it with that step's field (`steps.7.reached` with `steps.3.reached`, steps counted from 0).
             * @default null
             */
            reached?: components["schemas"]["ResultsOfVotesPlaceLinkEnd"] | null;
            /**
             * Reason
             * @description Why the step is unavailable; null when stated. A compact answer gives a value once: where an earlier step of the answer holds the same in this field, the field is left out here and `sections.same_as` names it with that step's field (`steps.7.reached` with `steps.3.reached`, steps counted from 0).
             * @default null
             */
            reason?: string | null;
            /**
             * Statement
             * @description What the step says, in plain words.
             */
            statement: string;
            /**
             * Statements
             * @description Each record's statement the step rests on; empty when it rests on none. A compact answer gives a value once: where an earlier step of the answer holds the same in this field, the field is left out here and `sections.same_as` names it with that step's field (`steps.7.reached` with `steps.3.reached`, steps counted from 0).
             */
            statements?: components["schemas"]["TraceStatement"][];
            /**
             * Step
             * @constant
             */
            step: "vote";
        };
        /** VotePosition */
        VotePosition: {
            /** Groups */
            groups: components["schemas"]["VoteGroup"][];
            /** Members */
            members: number;
            /** Position */
            position: string;
            /** Position Label */
            position_label: string;
        };
        /** VoteRequest */
        VoteRequest: {
            /** By */
            by: string | null;
            /** On */
            on: string | null;
            /** Request */
            request: string | null;
            /** Type */
            type: string | null;
            /** Type Label */
            type_label: string | null;
        };
        /** VoteResponse */
        VoteResponse: {
            /** About */
            about: string | null;
            /** Abstention */
            abstention: number | null;
            /** Against */
            against: number | null;
            /** Attendees */
            attendees: number | null;
            /** Comment */
            comment: string | null;
            /** Context */
            context: (components["schemas"]["OfficialVoteContext"] | components["schemas"]["UnavailableVoteContext"] | components["schemas"]["PendingProcedureVoteContext"])[];
            /** Date */
            date: string | null;
            /**
             * Document Parts
             * @description The documents the decision states the vote was taken on a part of. Null as `documents` is.
             */
            document_parts: components["schemas"]["VoteDocument"][] | null;
            /**
             * Documents
             * @description The documents Parliament's decision states the vote was taken on. Null while Regelex has not yet read them from the sitting's decisions (`documents_reads`).
             */
            documents: components["schemas"]["VoteDocument"][] | null;
            /**
             * Documents Reads
             * @description Only where `documents` is null: why, in plain words.
             * @default null
             */
            documents_reads?: string | null;
            /** Favor */
            favor: number | null;
            /** Heading */
            heading: string | null;
            members: components["schemas"]["RollCall"] | null;
            /** Method */
            method: string | null;
            /** Method Label */
            method_label: string | null;
            /** Outcome */
            outcome: string | null;
            /** Outcome Label */
            outcome_label: string | null;
            /**
             * Outcome Reads
             * @default null
             */
            outcome_reads?: string | null;
            /**
             * Procedures
             * @description The procedures the vote item states, known as `vote_item_how` says.
             */
            procedures: string[];
            /** Read On */
            read_on: string | null;
            /** Reference Text */
            reference_text: string | null;
            /** Referenced Documents */
            referenced_documents: string[];
            /** Requested */
            requested: components["schemas"]["VoteRequest"][];
            /** Roll Call */
            roll_call: boolean;
            /** Sources */
            sources: string[];
            /** Stated By */
            stated_by: string;
            /** Time */
            time: string | null;
            /** Title */
            title: string | null;
            /** Vote */
            vote: string;
            /**
             * Vote Item
             * @description The vote item (the votes on one agenda item of one sitting) the vote is under, known as `vote_item_how` says: before 15 January 2024 Parliament's decisions state none, and a vote item given then is Regelex's reading.
             */
            vote_item: string | null;
            vote_item_how: components["schemas"]["HowKnown"];
        };
        /** VotesPage */
        VotesPage: {
            /** Limit */
            limit: number | null;
            /** Next Offset */
            next_offset: number | null;
            /** Offset */
            offset: number;
            /** Total */
            total: number;
            /**
             * Vote
             * @default null
             */
            vote?: string | null;
        };
        /** VotesResponse */
        VotesResponse: {
            /** Coverage */
            coverage: string;
            /** Limit */
            limit: number;
            /**
             * Next Offset
             * @description Null at the end; otherwise the next page offset.
             */
            next_offset: number | null;
            /** Offset */
            offset: number;
            /** Votes */
            votes: components["schemas"]["VoteListSummary"][];
        };
        /**
         * VoteStep
         * @description One line of a sitting's results of votes that prints the amendment's number. `stated`
         *     when the line states a vote on that number, or states a range and the decision published
         *     under the line's number of the sitting's voting list names the amendment's own id.
         *     `unavailable`, with the line as stated and no result that is the amendment's, when the
         *     line states only a range that holds the number, or when the records do not tell which of
         *     several lines of its agenda item is the amendment's (lines that do not state the same
         *     author, or files of one annex that state the lines differently): each of those lines is
         *     then a step of its own.
         */
        VoteStep: {
            /**
             * Abbreviations
             * @description The table of abbreviations and symbols a printed annex states, row by row, for reading the line's result and remarks; null for a list of votes. Left out of a compact answer unless asked for. A compact answer gives a value once: where an earlier step of the answer holds the same in this field, the field is left out here and `sections.same_as` names it with that step's field (`steps.7.reached` with `steps.3.reached`, steps counted from 0).
             * @default null
             */
            abbreviations?: (string | null)[][] | null;
            /**
             * How
             * @description `stated`: every record the step rests on states it. `unavailable`: no source read states the step; it is listed in its place, never left out, and `reason` says why.
             * @enum {string}
             */
            how: "stated" | "unavailable";
            /**
             * Lines
             * @description The step's one line, each value as stated. Empty when no line is read or the line is joined to no one document.
             */
            lines: components["schemas"]["TraceVoteLine"][];
            /**
             * @description The line's place, when one file states the line; null when several do (the line's `published_under` gives each place) or no line is read. A compact answer gives a value once: where an earlier step of the answer holds the same in this field, the field is left out here and `sections.same_as` names it with that step's field (`steps.7.reached` with `steps.3.reached`, steps counted from 0).
             * @default null
             */
            reached?: components["schemas"]["ResultsOfVotesPlaceLinkEnd"] | null;
            /**
             * Reason
             * @description Why the step is unavailable; null when stated. A compact answer gives a value once: where an earlier step of the answer holds the same in this field, the field is left out here and `sections.same_as` names it with that step's field (`steps.7.reached` with `steps.3.reached`, steps counted from 0).
             * @default null
             */
            reason?: string | null;
            /**
             * Statement
             * @description What the step says, in plain words.
             */
            statement: string;
            /**
             * Statements
             * @description Each record's statement the step rests on; empty when it rests on none. A compact answer gives a value once: where an earlier step of the answer holds the same in this field, the field is left out here and `sections.same_as` names it with that step's field (`steps.7.reached` with `steps.3.reached`, steps counted from 0).
             */
            statements?: components["schemas"]["TraceStatement"][];
            /**
             * Step
             * @constant
             */
            step: "vote";
        };
        /**
         * VoteSummary
         * @description One recorded vote. A missing outcome is never inferred from the totals.
         */
        VoteSummary: {
            /** About */
            about: string | null;
            /** Abstention */
            abstention: number | null;
            /** Against */
            against: number | null;
            /** Attendees */
            attendees: number | null;
            /** Comment */
            comment: string | null;
            /** Date */
            date: string | null;
            /**
             * Document Parts
             * @description The documents the decision states the vote was taken on a part of. Null as `documents` is.
             */
            document_parts: components["schemas"]["VoteDocument"][] | null;
            /**
             * Documents
             * @description The documents Parliament's decision states the vote was taken on. Null while Regelex has not yet read them from the sitting's decisions (`documents_reads`).
             */
            documents: components["schemas"]["VoteDocument"][] | null;
            /**
             * Documents Reads
             * @description Only where `documents` is null: why, in plain words.
             * @default null
             */
            documents_reads?: string | null;
            /** Favor */
            favor: number | null;
            /** Heading */
            heading: string | null;
            /** Method */
            method: string | null;
            /** Method Label */
            method_label: string | null;
            /** Outcome */
            outcome: string | null;
            /** Outcome Label */
            outcome_label: string | null;
            /**
             * Outcome Reads
             * @default null
             */
            outcome_reads?: string | null;
            /** Reference Text */
            reference_text: string | null;
            /** Requested */
            requested: components["schemas"]["VoteRequest"][];
            /** Roll Call */
            roll_call: boolean;
            /** Stated By */
            stated_by: string;
            /** Time */
            time: string | null;
            /** Title */
            title: string | null;
            /** Vote */
            vote: string;
            /**
             * Vote Item
             * @description The vote item (the votes on one agenda item of one sitting) the vote is under, known as `vote_item_how` says: before 15 January 2024 Parliament's decisions state none, and a vote item given then is Regelex's reading.
             */
            vote_item: string | null;
            vote_item_how: components["schemas"]["HowKnown"];
        };
        /**
         * VotingListNumberLinkEnd
         * @description A number in one sitting's voting list. Headings and the opening line of a split vote
         *     are numbered too, so a number alone does not establish that a vote was taken.
         */
        VotingListNumberLinkEnd: {
            /**
             * Is
             * @description What this end of the link is, in words.
             */
            is: string;
            /** Sitting */
            sitting: string;
            /**
             * Title
             * @description The English title or published name of this end where Regelex holds a record stating one; omitted when none is held.
             * @default null
             */
            title?: string | null;
            /** Voting Number */
            voting_number: string;
        };
        /** WordingCorrection */
        WordingCorrection: {
            /**
             * Class
             * @default null
             */
            class?: string | null;
            /** Corrigendum */
            corrigendum: string;
            /**
             * Of
             * @default null
             */
            of?: string | null;
            /** Reads */
            reads: string;
        };
        /** WordingEffect */
        WordingEffect: {
            /** Amender */
            amender: string;
            /**
             * Changed Later By
             * @default null
             */
            changed_later_by?: string[] | null;
            /**
             * Class
             * @description Whether this information is official, derived by Regelex, or unavailable.
             */
            class: string;
            /**
             * Flagged
             * @default null
             */
            flagged?: boolean | null;
            /**
             * Label
             * @default null
             */
            label?: string | null;
            /**
             * Link
             * @default null
             */
            link?: string | null;
            /**
             * Location
             * @default null
             */
            location?: string[] | null;
            /**
             * Location Items
             * @default null
             */
            location_items?: components["schemas"]["ChangeLocationItem"][][] | null;
            /** Reads */
            reads: string;
            /**
             * Retroactive
             * @default null
             */
            retroactive?: boolean | null;
            /**
             * Role
             * @default null
             */
            role?: string | null;
            /**
             * Start
             * @default null
             */
            start?: string | null;
            /**
             * Start Is
             * @default null
             */
            start_is?: string | null;
            /**
             * Until
             * @default null
             */
            until?: string | null;
        };
        /** WordingUnit */
        WordingUnit: {
            /** Address */
            address: string;
            /** Cite Path */
            cite_path: string | null;
            /**
             * Former Address
             * @default null
             */
            former_address?: string | null;
            /** Heading */
            heading: string | null;
            /**
             * Name
             * @description The unit's name in words, as Regelex's pages cite it: 'Article 5, paragraph 1, point (f)', in English whatever wording language is asked. An annex numbered by its position, and a unit at the top level numbered by its position, read by the number their text states ('ANNEX XXIIIB, point (1)'), as the edition asked states it, so that part of a name is in the language of the wording; any other unit numbered by its position reads by its place ('Annex I, first section, point (3)'). A stated number that is only a sign (a dash, asterisks) or a lead-in ('Re:') names nothing, and such a unit reads by its place. A unit numbered by its position whose address holds no place a reader could count reads by its noun alone: an annex whose text states no number that names it ('an annex'), and a unit in a run of repeated numbers after the first ('second list, a point'). A unit whose number the text states again at the same place says which occurrence it is ('Annex I, Appendix 3, point (1) (second occurrence)', 'Appendix 1 (second occurrence)').
             */
            name: string;
            /** Number Stated */
            number_stated: string | null;
            /** Subdivision Type */
            subdivision_type: string;
            /**
             * Within
             * @description The units it lies in, outermost first ('Article 5', then 'Article 5, paragraph 1', for point (f) of it), each with the number and heading its text states; empty for a unit at the top level.
             */
            within: components["schemas"]["EnclosingWordingUnit"][];
        };
        /** WorkAddressLinkEnd */
        WorkAddressLinkEnd: {
            /**
             * Is
             * @description What this end of the link is, in words.
             */
            is: string;
            /**
             * Title
             * @description The English title or published name of this end where Regelex holds a record stating one; omitted when none is held.
             * @default null
             */
            title?: string | null;
            /** Work Address */
            work_address: string;
        };
        /** WorkResolution */
        WorkResolution: {
            /** Celex Requested */
            celex_requested: string;
            /**
             * Class
             * @description Whether this information is official, derived by Regelex, or unavailable.
             */
            class: string;
            /**
             * Flags
             * @description Qualifications and uncertainty that must accompany this information.
             */
            flags: components["schemas"]["ReadingFlag"][];
            /**
             * Last Checked
             * @default null
             */
            last_checked?: string | null;
            /**
             * Stated
             * @default null
             */
            stated?: string | null;
            /**
             * Via
             * @default null
             */
            via?: string | null;
            /** Work */
            work: string | null;
        };
        /** WorkWithSharedCitationReferences */
        WorkWithSharedCitationReferences: {
            /**
             * Shared Reference Count
             * @description Exact count of distinct shared references.
             */
            shared_reference_count: number;
            /**
             * Shared References
             * @description Up to ten shared references in canonical address order.
             */
            shared_references: components["schemas"]["SharedCitationReference"][];
            /**
             * Work
             * @description Canonical address of the other work.
             */
            work: string;
        };
        /** WP29Document */
        WP29Document: {
            /**
             * Link
             * @description Official UN document address. Availability may vary by language.
             */
            link: string;
            /** Symbol */
            symbol: string;
        };
        /**
         * WP29Preview
         * @description Experimental Regelex reading of one paragraph, without any claim of legal effect.
         */
        WP29Preview: {
            /** After */
            after: string;
            base: components["schemas"]["WP29Document"];
            /** Before */
            before: string;
            /** Instruction */
            instruction: string;
            /** Number */
            number: string;
            /** Publication */
            publication: string | null;
            /** Scope */
            scope: string;
            /** Source */
            source: string;
        };
        /** WP29Proposal */
        WP29Proposal: {
            /** Basis */
            basis: string;
            /**
             * Date
             * @description Date of the EU Council decision, when listed.
             */
            date: string | null;
            /** Decision */
            decision: string | null;
            /** Documents */
            documents: components["schemas"]["WP29Document"][];
            /** Meeting */
            meeting: string | null;
            /**
             * Page
             * @description The relevant row of the Council decision.
             */
            page: string | null;
            /** Readings */
            readings: components["schemas"]["WP29Preview"][];
            /** Reference */
            reference: string;
            /** Regulation */
            regulation: string;
            /** Title */
            title: string;
            /**
             * Votes
             * @description Recorded AC.1 results held for this document. Omission means unknown.
             */
            votes: components["schemas"]["WP29Vote"][];
            /** Working Documents */
            working_documents: components["schemas"]["WP29Document"][];
        };
        /** WP29Register */
        WP29Register: {
            /** Items */
            items: components["schemas"]["WP29Proposal"][];
            /** Next */
            next: number | null;
            /** Offset */
            offset: number;
            /** Preview */
            preview: boolean;
            /** Previous */
            previous: number | null;
            /** Query */
            query: string;
            /** Total */
            total: number;
        };
        /** WP29Vote */
        WP29Vote: {
            /** Abstentions */
            abstentions: number;
            /** Against */
            against: number;
            /** Caveat */
            caveat: string | null;
            /**
             * Document
             * @description The document as put to the vote, with any qualifications.
             */
            document: string;
            /** For Count */
            for_count: number;
            /** Regulation */
            regulation: string;
            /** Remarks */
            remarks: string[];
            report: components["schemas"]["WP29Document"];
            /** Represented */
            represented: number;
            /** Series */
            series: string;
            /** Subject */
            subject: string;
            /** Symbol */
            symbol: string;
        };
    };
    responses: never;
    parameters: never;
    requestBodies: never;
    headers: never;
    pathItems: never;
}
export type $defs = Record<string, never>;
export interface operations {
    getAct: {
        parameters: {
            query: {
                /** @description EUR-Lex document number (for example 32016R0679), or an EU court ECLI identifier. */
                celex: string;
                /** @description Comma-separated; given, even empty, the compact answer plus these: versions: every consolidated version and revision, and the details of the version served (its CELLAR work, layer, creation, languages and what it consolidates); links: each document this act links to and each that links to it (acts, court rulings, Official Journal notices); their counts by kind of link are always given; over MCP the first 5 of each kind, or 25 of one kind at a time when asked with `link` (`links_page` gives the next offset); effects: each amending effect read against the version served, the corrections and the amended amending acts; their counts are always given; provisions: the wording, as adopted and as served, of the articles the stated application dates point to; validity: each end date stated, whole or partial, with its comment, and each statement other acts make about the act's validity (repeals, derogations, extensions); given anyway when there are 10 or fewer, and whether and when the act ended always; procedures: the procedures the act's notice names, each with how it is stated and whether a source Regelex reads holds it; given anyway when there are 3 or fewer; files: each file the source lists for the document, in every language and format, with its official link and whether Regelex holds it and serves its wording; how many there are, in how many languages, is always given; given anyway when there are 3 or fewer; or all. Without it, every field. */
                sections?: string | null;
                /** @description Reading date, YYYY-MM-DD; today when omitted. Selects published wording, not when each obligation applies. */
                wording_date?: string | null;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ActRecordResponse"];
                };
            };
            /** @description Invalid request, including unknown or repeated scalar query keys, or an identifier requiring clarification. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The API key sent is not valid or has been revoked. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description No answer is currently available. This does not establish nonexistence. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description Too many requests. Wait for the Retry-After interval before retrying. */
            429: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The service could not answer this request. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The service is busy or unavailable. Retry after the stated interval. */
            503: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
        };
    };
    getCourtCase: {
        parameters: {
            query: {
                /** @description The case number, for example C-328/25 or T-1077/23. */
                number: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CourtCase"];
                };
            };
            /** @description Invalid request, including unknown or repeated scalar query keys, or an identifier requiring clarification. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The API key sent is not valid or has been revoked. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description No answer is currently available. This does not establish nonexistence. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description Too many requests. Wait for the Retry-After interval before retrying. */
            429: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The service could not answer this request. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The service is busy or unavailable. Retry after the stated interval. */
            503: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
        };
    };
    findCourtCases: {
        parameters: {
            query?: {
                /** @description CELEX number of an act or decision the Official Journal's notice of a new case names (cases since 2007). */
                act?: string | null;
                /** @description C Court of Justice, T General Court, F Civil Service Tribunal. */
                court?: ("C" | "T" | "F") | null;
                /** @description Maximum number of results returned in each applicable list. */
                limit?: number;
                /** @description First lodging date, inclusive. */
                lodged_from?: string | null;
                /** @description Last lodging date, inclusive. */
                lodged_to?: string | null;
                /** @description Number of results to skip, starting at zero. */
                offset?: number;
                /** @description Pending or closed cases only. */
                state?: ("pending" | "closed") | null;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CourtCases"];
                };
            };
            /** @description Invalid request, including unknown or repeated scalar query keys, or an identifier requiring clarification. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The API key sent is not valid or has been revoked. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description No answer is currently available. This does not establish nonexistence. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description Too many requests. Wait for the Retry-After interval before retrying. */
            429: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The service could not answer this request. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The service is busy or unavailable. Retry after the stated interval. */
            503: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
        };
    };
    listChanges: {
        parameters: {
            query?: {
                /** @description Filter to changes affecting a specific provision address (for example art_6 or art_17.par_1). */
                address?: string | null;
                /** @description Opaque cursor returned as next_cursor to read subsequent observations in sequence order. */
                after?: string | null;
                /** @description Filter to changes affecting one EUR-Lex document number (for example 32024R1689) or EU court ECLI identifier. */
                celex?: string | null;
                /** @description Filter to one kind of official change. */
                kind?: ("amendment_effect" | "consolidated_version" | "corrigendum" | "procedure_milestone" | "consultation_milestone") | null;
                /** @description Maximum number of change events to return per page (default 50, max 200). */
                limit?: number;
                /** @description Start from changes written to the change log (recorded_at) at or after this ISO date (YYYY-MM-DD) or UTC timestamp. since is only a starting point: a change being written as you ask can be stamped just before that moment, so continue with next_cursor rather than a later since to miss none. A change whose address changes is listed again under the same event_id. */
                since?: string | null;
                /** @description Filter to one subject identifier (CELEX number, procedure key such as 2025-0360, or consultation initiative number). */
                subject_key?: string | null;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ChangeLogResponse"];
                };
            };
            /** @description Invalid request, including unknown or repeated scalar query keys, or an identifier requiring clarification. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The API key sent is not valid or has been revoked. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description No answer is currently available. This does not establish nonexistence. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description Too many requests. Wait for the Retry-After interval before retrying. */
            429: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The service could not answer this request. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The service is busy or unavailable. Retry after the stated interval. */
            503: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
        };
    };
    checkLegalCitation: {
        parameters: {
            query: {
                /** @description A CELEX number, short name, EUR-Lex URL, ECLI, or law-and-passage citation (for example GDPR Article 17(1)(a) or 32016R0679). */
                citation: string;
                /** @description Language edition, for example en, fr or el. English by default. */
                lang?: string;
                /** @description Reading date, YYYY-MM-DD; today when omitted. */
                on?: string | null;
                /** @description Optional quoted text to check deterministically against official wording. */
                quote?: string | null;
                /** @description Optional unit address (for example art_17 or art_17.par_1.pnt_a); overrides any unit parsed from citation. */
                unit?: string | null;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CheckCitationResponse"];
                };
            };
            /** @description Invalid request, including unknown or repeated scalar query keys, or an identifier requiring clarification. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The API key sent is not valid or has been revoked. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description Too many requests. Wait for the Retry-After interval before retrying. */
            429: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The service could not answer this request. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The service is busy or unavailable. Retry after the stated interval. */
            503: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
        };
    };
    getCitationNeighbors: {
        parameters: {
            query: {
                /** @description The previous page's next_cursor value. */
                cursor?: string | null;
                /** @description Follow citations out from this work or in from citing works. */
                direction?: "incoming" | "outgoing";
                /** @description Maximum number of results returned in each applicable list. */
                limit?: number;
                /** @description A CELEX number or a Publications Office work address. */
                work: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CitationNeighbors"];
                };
            };
            /** @description Invalid request, including unknown or repeated scalar query keys, or an identifier requiring clarification. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The API key sent is not valid or has been revoked. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description No answer is currently available. This does not establish nonexistence. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description Too many requests. Wait for the Retry-After interval before retrying. */
            429: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The service could not answer this request. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The service is busy or unavailable. Retry after the stated interval. */
            503: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
        };
    };
    getSharedCitationReferences: {
        parameters: {
            query: {
                /** @description Maximum number of results returned in each applicable list. */
                limit?: number;
                /** @description Compare with this CELEX number or work address instead of ranking works. */
                other_work?: string | null;
                /** @description A CELEX number or a Publications Office work address. */
                work: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SharedCitationReferences"];
                };
            };
            /** @description Invalid request, including unknown or repeated scalar query keys, or an identifier requiring clarification. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The API key sent is not valid or has been revoked. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description No answer is currently available. This does not establish nonexistence. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description Too many requests. Wait for the Retry-After interval before retrying. */
            429: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The service could not answer this request. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The service is busy or unavailable. Retry after the stated interval. */
            503: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
        };
    };
    getShortestCitationPath: {
        parameters: {
            query: {
                /** @description A CELEX number or a Publications Office work address. */
                from_work: string;
                /** @description Maximum number of citation links in the path. */
                max_hops?: number;
                /** @description A CELEX number or a Publications Office work address. */
                to_work: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CitationPath"];
                };
            };
            /** @description Invalid request, including unknown or repeated scalar query keys, or an identifier requiring clarification. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The API key sent is not valid or has been revoked. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description No answer is currently available. This does not establish nonexistence. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description Too many requests. Wait for the Retry-After interval before retrying. */
            429: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The service could not answer this request. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The service is busy or unavailable. Retry after the stated interval. */
            503: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
        };
    };
    getCommissionMeeting: {
        parameters: {
            query: {
                /** @description The Commission's native meeting UUID. */
                meeting: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CommissionMeeting"];
                };
            };
            /** @description Invalid request, including unknown or repeated scalar query keys, or an identifier requiring clarification. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The API key sent is not valid or has been revoked. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description No answer is currently available. This does not establish nonexistence. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description Too many requests. Wait for the Retry-After interval before retrying. */
            429: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The service could not answer this request. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The service is busy or unavailable. Retry after the stated interval. */
            503: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
        };
    };
    findCommissionMeetings: {
        parameters: {
            query?: {
                /** @description First meeting date, inclusive. */
                date_from?: string | null;
                /** @description Last meeting date, inclusive. */
                date_to?: string | null;
                /** @description Maximum number of results returned in each applicable list. */
                limit?: number;
                /** @description Words in the official's published name, matched per meeting. */
                official?: string | null;
                /** @description Number of results to skip, starting at zero. */
                offset?: number;
                /** @description An EU Transparency Register number. */
                register_number?: string | null;
                /** @description Words in the published meeting subject. */
                subject?: string | null;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CommissionMeetings"];
                };
            };
            /** @description Invalid request, including unknown or repeated scalar query keys, or an identifier requiring clarification. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The API key sent is not valid or has been revoked. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description No answer is currently available. This does not establish nonexistence. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description Too many requests. Wait for the Retry-After interval before retrying. */
            429: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The service could not answer this request. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The service is busy or unavailable. Retry after the stated interval. */
            503: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
        };
    };
    compareText: {
        parameters: {
            query: {
                /** @description Passage address, for example art_5.par_1.pnt_a (Article 5, paragraph 1, point a). */
                address: string;
                /** @description EUR-Lex document number (for example 32016R0679), or an EU court ECLI identifier. */
                celex: string;
                /** @description EUR-Lex number of the law making the change; compares wording around that change. Do not combine with from_date or to_date. */
                changed_by?: string | null;
                /** @description First reading date, YYYY-MM-DD. Supply both from_date and to_date, or use changed_by instead. */
                from_date?: string | null;
                /** @description Language edition, for example en, fr or el. English by default. Unavailable wording stays unavailable in the requested language. */
                language?: string;
                /** @description Second reading date, YYYY-MM-DD. Supply both from_date and to_date, or use changed_by instead. */
                to_date?: string | null;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ComparisonResponse"];
                };
            };
            /** @description Invalid request, including unknown or repeated scalar query keys, or an identifier requiring clarification. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The API key sent is not valid or has been revoked. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description No answer is currently available. This does not establish nonexistence. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description Too many requests. Wait for the Retry-After interval before retrying. */
            429: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The service could not answer this request. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The service is busy or unavailable. Retry after the stated interval. */
            503: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
        };
    };
    getConsultation: {
        parameters: {
            query: {
                /** @description Have Your Say consultation initiative number, for example 12975. */
                initiative_number: string;
                /** @description Only the organisations of this kind, as Have Your Say states it (BUSINESS_ASSOCIATION, NGO, COMPANY…) */
                kind?: string | null;
                /** @description How many organisations to give; all by default */
                limit?: number | null;
                /** @description The first organisation to give, from 0 */
                offset?: number;
                /** @description Only the organisations whose name holds these letters, ignoring case */
                organisation?: string | null;
                /** @description Only the responses to this publication (its id, as `responses` names it) */
                publication?: string | null;
                /** @description Comma-separated; given, even empty, the compact answer plus these: publications: each publication of the initiative (a call for evidence, a draft act, the act adopted): its type, stage, reference, date and feedback period, and official document links and how much feedback it received; whether feedback is open is always given; responses: the responses Regelex read for each publication that received any: how many of how many, counted by kind of respondent, and each organisation's name, kind, country, register number as typed, date, what it wrote and its attachments, linked to its response on Have Your Say; a private person's response, or one Have Your Say does not state as a named organisation's, is counted and nothing its respondent wrote is held; over MCP 10 organisations at a time, the counts whole (`responses_page` gives the total and the next offset); or all. Without it, every field. */
                sections?: string | null;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ConsultationResponse"];
                };
            };
            /** @description Invalid request, including unknown or repeated scalar query keys, or an identifier requiring clarification. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The API key sent is not valid or has been revoked. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description No answer is currently available. This does not establish nonexistence. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description Too many requests. Wait for the Retry-After interval before retrying. */
            429: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The service could not answer this request. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The service is busy or unavailable. Retry after the stated interval. */
            503: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
        };
    };
    getConsultationDocument: {
        parameters: {
            query: {
                /** @description The document identifier published by Have Your Say. */
                document: string;
                /** @description plain returns text in JSON; structured also returns wording nodes. */
                format?: "plain" | "structured";
                /** @description An article or page address, such as art_1 or pag_4. */
                unit?: string | null;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ConsultationDocumentResponse"];
                };
            };
            /** @description Invalid request, including unknown or repeated scalar query keys, or an identifier requiring clarification. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The API key sent is not valid or has been revoked. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description No answer is currently available. This does not establish nonexistence. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description Structured wording for this document exceeds the size served in one response; request plain text or a smaller passage. */
            413: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description Too many requests. Wait for the Retry-After interval before retrying. */
            429: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The service could not answer this request. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The service is busy or unavailable. Retry after the stated interval. */
            503: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
        };
    };
    getConsultationResponse: {
        parameters: {
            query: {
                /** @description A publication and response number, such as 23024/33411412. */
                feedback_response: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ConsultationSubmissionResponse"];
                };
            };
            /** @description Invalid request, including unknown or repeated scalar query keys, or an identifier requiring clarification. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The API key sent is not valid or has been revoked. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description No answer is currently available. This does not establish nonexistence. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description Too many requests. Wait for the Retry-After interval before retrying. */
            429: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The service could not answer this request. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The service is busy or unavailable. Retry after the stated interval. */
            503: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
        };
    };
    listConsultations: {
        parameters: {
            query?: {
                /** @description Maximum number of results returned in each applicable list. */
                limit?: number;
                /** @description Number of results to skip, starting at zero. */
                offset?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ConsultationsListResponse"];
                };
            };
            /** @description Invalid request, including unknown or repeated scalar query keys, or an identifier requiring clarification. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The API key sent is not valid or has been revoked. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description Too many requests. Wait for the Retry-After interval before retrying. */
            429: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The service could not answer this request. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The service is busy or unavailable. Retry after the stated interval. */
            503: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
        };
    };
    getCouncilDocument: {
        parameters: {
            query: {
                /** @description The Council's number: ST 16687 2025 INIT or ST-16687-2025-INIT */
                document: string;
                /** @description plain (the default) or structured */
                format?: "plain" | "structured";
                /** @description One unit's address (pag_2, par_5, art_1, rct_3) */
                unit?: string | null;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CouncilDocumentResponse"];
                };
            };
            /** @description Invalid request, including unknown or repeated scalar query keys, or an identifier requiring clarification. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The API key sent is not valid or has been revoked. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description No answer is currently available. This does not establish nonexistence. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description Structured wording for this document exceeds the size served in one response; request plain text or a smaller passage. */
            413: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description Too many requests. Wait for the Retry-After interval before retrying. */
            429: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The service could not answer this request. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The service is busy or unavailable. Retry after the stated interval. */
            503: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
        };
    };
    getCourtCalendar: {
        parameters: {
            query?: {
                /** @description First day; today by default. */
                date_from?: string | null;
                /** @description Last day; four weeks after the first by default. */
                date_to?: string | null;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CourtCalendar"];
                };
            };
            /** @description Invalid request, including unknown or repeated scalar query keys, or an identifier requiring clarification. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The API key sent is not valid or has been revoked. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description No answer is currently available. This does not establish nonexistence. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description Too many requests. Wait for the Retry-After interval before retrying. */
            429: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The service could not answer this request. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The service is busy or unavailable. Retry after the stated interval. */
            503: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
        };
    };
    exportChangesNdjson: {
        parameters: {
            query?: {
                /** @description Opaque cursor from a prior X-Regelex-Next-Cursor header. */
                cursor?: string | null;
                /** @description Filter by event kind (amendment_effect, consolidated_version, etc.). */
                kind?: string | null;
                /** @description Maximum NDJSON lines per page. */
                limit?: number;
                /** @description Only include events recorded on or after this ISO-8601 UTC date or timestamp. */
                since?: string | null;
                /** @description Filter by subject kind (act, procedure, or consultation). */
                subject_kind?: string | null;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ChangesExportItem"];
                };
            };
            /** @description Invalid request, including unknown or repeated scalar query keys, or an identifier requiring clarification. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The API key sent is not valid or has been revoked. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description No answer is currently available. This does not establish nonexistence. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description Too many requests. Wait for the Retry-After interval before retrying. */
            429: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The service could not answer this request. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The service is busy or unavailable. Retry after the stated interval. */
            503: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
        };
    };
    exportNationalNdjson: {
        parameters: {
            query?: {
                /** @description Cursor from X-Regelex-Next-Cursor (`COUNTRY:ACT_KEY`). */
                after?: string | null;
                /** @description Two-letter EU Member State code (AT, DE, DK, ES, FI, FR, NL, PL, SE). */
                country?: string | null;
                /** @description Maximum NDJSON lines per page. */
                limit?: number;
                /** @description Only include acts with consolidation_date >= YYYY-MM-DD. */
                updated_since?: string | null;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NationalExportItem"];
                };
            };
            /** @description Invalid request, including unknown or repeated scalar query keys, or an identifier requiring clarification. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The API key sent is not valid or has been revoked. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description No answer is currently available. This does not establish nonexistence. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description Too many requests. Wait for the Retry-After interval before retrying. */
            429: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The service could not answer this request. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The service is busy or unavailable. Retry after the stated interval. */
            503: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
        };
    };
    submitFeedback: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["FeedbackSubmission"];
            };
        };
        responses: {
            /** @description An identical submission was already received; same receipt. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["FeedbackReceipt"];
                };
            };
            /** @description Successful Response */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["FeedbackReceipt"];
                };
            };
            /** @description Invalid request, including unknown or repeated scalar query keys, or an identifier requiring clarification. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description Cross-origin feedback submissions are refused. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The submission body took too long to arrive. */
            408: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description Submission body exceeds the allowed size. */
            413: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description Too many requests. Wait for the Retry-After interval before retrying. */
            429: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The service could not answer this request. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description Feedback cannot be received now; retry after the stated interval. */
            503: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
        };
    };
    getActChangeFeed: {
        parameters: {
            query?: {
                /** @description Optional provision address filter (for example art_6 or art_17.par_1) for an article-level change feed. */
                address?: string | null;
                /** @description Opaque cursor returned as next_after to read subsequent observations in order. */
                after?: string | null;
            };
            header?: never;
            path: {
                /** @description EUR-Lex document number (for example 32016R0679), or an EU court ECLI identifier. */
                celex: string;
                /** @description Feed format: atom, rss or json. */
                format_name: "atom" | "rss" | "json";
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/atom+xml": unknown;
                    "application/json": components["schemas"]["ActChangeFeed"];
                    "application/rss+xml": unknown;
                };
            };
            /** @description Invalid request, including unknown or repeated scalar query keys, or an identifier requiring clarification. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The API key sent is not valid or has been revoked. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description No answer is currently available. This does not establish nonexistence. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description Too many requests. Wait for the Retry-After interval before retrying. */
            429: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The service could not answer this request. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The service is busy or unavailable. Retry after the stated interval. */
            503: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
        };
    };
    getConsultationFeed: {
        parameters: {
            query?: {
                /** @description Event ID returned as next_after. Read up to 100 subsequent observations. */
                after?: string | null;
            };
            header?: never;
            path: {
                /** @description Feed format: atom, rss or json. */
                format_name: "rss" | "atom" | "json";
                /** @description Commission transport consultations supported by this feed: 16573, 19073, 19072. */
                initiative_number: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/atom+xml": unknown;
                    "application/json": components["schemas"]["ConsultationFeed"];
                    "application/rss+xml": unknown;
                };
            };
            /** @description Invalid request, including unknown or repeated scalar query keys, or an identifier requiring clarification. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The API key sent is not valid or has been revoked. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description No answer is currently available. This does not establish nonexistence. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description Too many requests. Wait for the Retry-After interval before retrying. */
            429: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The service could not answer this request. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The service is busy or unavailable. Retry after the stated interval. */
            503: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
        };
    };
    getActLinks: {
        parameters: {
            query: {
                /** @description EUR-Lex document number (for example 32016R0679), or an EU court ECLI identifier. */
                celex: string;
                /** @description out lists this act's links to other documents; in lists other documents linking to this act. */
                direction: string;
                /** @description One relationship key from the act record's links; empty includes all kinds, up to 200 per kind. */
                link?: string;
                /** @description Number of results to skip, starting at zero. */
                offset?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DocumentLinksResponse"];
                };
            };
            /** @description Invalid request, including unknown or repeated scalar query keys, or an identifier requiring clarification. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The API key sent is not valid or has been revoked. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description No answer is currently available. This does not establish nonexistence. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description Too many requests. Wait for the Retry-After interval before retrying. */
            429: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The service could not answer this request. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The service is busy or unavailable. Retry after the stated interval. */
            503: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
        };
    };
    getMember: {
        parameters: {
            query?: {
                /** @description Optional expansions: `procedures`, `procedures.evidence`, `memberships`, `procedures,memberships`, or `procedures.evidence,memberships`. */
                expand?: ("procedures" | "procedures.evidence" | "memberships" | "procedures,memberships" | "procedures.evidence,memberships") | null;
                /** @description Maximum number of distinct procedures. */
                limit?: number;
            };
            header?: never;
            path: {
                /** @description The numeric ID Parliament gives the Member. */
                person: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["IdentifiedMember"];
                };
            };
            /** @description Invalid request, including unknown or repeated scalar query keys, or an identifier requiring clarification. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The API key sent is not valid or has been revoked. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description No answer is currently available. This does not establish nonexistence. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description Too many requests. Wait for the Retry-After interval before retrying. */
            429: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The service could not answer this request. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The service is busy or unavailable. Retry after the stated interval. */
            503: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
        };
    };
    getMemberProcedures: {
        parameters: {
            query?: {
                /** @description Exclusive procedure reference supplied by the previous page. */
                before?: string | null;
                /** @description Maximum number of distinct procedures. */
                limit?: number;
                /** @description Comma-separated: evidence or all includes the publisher and its original value. Omission or an empty selector omits that evidence. */
                sections?: string | null;
            };
            header?: never;
            path: {
                /** @description The numeric ID Parliament gives the Member. */
                person: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["MemberProceduresPage"];
                };
            };
            /** @description Invalid request, including unknown or repeated scalar query keys, or an identifier requiring clarification. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The API key sent is not valid or has been revoked. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description No answer is currently available. This does not establish nonexistence. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description Too many requests. Wait for the Retry-After interval before retrying. */
            429: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The service could not answer this request. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The service is busy or unavailable. Retry after the stated interval. */
            503: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
        };
    };
    exportMemberVotesCsv: {
        parameters: {
            query?: {
                /** @description Maximum number of votes to export. */
                limit?: number;
                /** @description Filter by the Member's recorded ballot: favor, against or abstention. */
                position?: ("favor" | "against" | "abstention") | null;
                /** @description Words in Parliament's English title for the vote or the agenda item its decision names. */
                query?: string;
                /** @description Include votes on or after this date (YYYY-MM-DD). */
                since?: string | null;
                /** @description Include votes on or before this date (YYYY-MM-DD). */
                until?: string | null;
            };
            header?: never;
            path: {
                /** @description The numeric ID Parliament gives the Member. */
                person: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Recorded plenary roll-call ballots for this Member as UTF-8 CSV. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "text/csv": string;
                };
            };
            /** @description Invalid request, including unknown or repeated scalar query keys, or an identifier requiring clarification. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The API key sent is not valid or has been revoked. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description No answer is currently available. This does not establish nonexistence. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description Too many requests. Wait for the Retry-After interval before retrying. */
            429: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The service could not answer this request. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The service is busy or unavailable. Retry after the stated interval. */
            503: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
        };
    };
    getMemberVotingSummary: {
        parameters: {
            query?: {
                /** @description Rolling window length in days ending on the Member's most recent recorded plenary roll-call vote (default 180). */
                days?: number;
            };
            header?: never;
            path: {
                /** @description The numeric ID Parliament gives the Member. */
                person: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["MemberVotingSummary"];
                };
            };
            /** @description Invalid request, including unknown or repeated scalar query keys, or an identifier requiring clarification. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The API key sent is not valid or has been revoked. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description No answer is currently available. This does not establish nonexistence. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description Too many requests. Wait for the Retry-After interval before retrying. */
            429: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The service could not answer this request. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The service is busy or unavailable. Retry after the stated interval. */
            503: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
        };
    };
    get_national_coverage: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NationalCoverageResponse"];
                };
            };
            /** @description Invalid request, including unknown or repeated scalar query keys, or an identifier requiring clarification. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The API key sent is not valid or has been revoked. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description Too many requests. Wait for the Retry-After interval before retrying. */
            429: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The service could not answer this request. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The service is busy or unavailable. Retry after the stated interval. */
            503: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
        };
    };
    search_national_law: {
        parameters: {
            query: {
                /** @description Optional EU-27 Member State filter as ISO alpha-2 (for example DE, FR, NL, AT), ISO alpha-3 (DEU), or English country name. Full national texts are currently held for a subset of EU-27 Member States; see /api/v1/national/coverage. */
                country?: string | null;
                /** @description Maximum number of matching national acts to return (1 to 50). */
                limit?: number;
                /** @description Words or phrase to search for in held national legislation. */
                query: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NationalSearchResponse"];
                };
            };
            /** @description Invalid request, including unknown or repeated scalar query keys, or an identifier requiring clarification. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The API key sent is not valid or has been revoked. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description Too many requests. Wait for the Retry-After interval before retrying. */
            429: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The service could not answer this request. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The service is busy or unavailable. Retry after the stated interval. */
            503: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
        };
    };
    get_national_act_text: {
        parameters: {
            query: {
                /** @description Canonical native identifier of the national act (for example eli/bund/bgbl-1/2017/s2097) or its European Legislation Identifier (ELI). */
                act: string;
                /** @description EU-27 Member State as ISO alpha-2 (for example DE, FR, NL, AT), ISO alpha-3 (DEU), or English country name. See /api/v1/national/coverage for which Member States currently have held full national texts. */
                country: string;
                /** @description Optional deterministic unit address within the act (for example sec_1, art_1, anx_1) to return only that provision. */
                unit?: string | null;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NationalActTextResponse"];
                };
            };
            /** @description Invalid request, including unknown or repeated scalar query keys, or an identifier requiring clarification. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The API key sent is not valid or has been revoked. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description No answer is currently available. This does not establish nonexistence. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description Too many requests. Wait for the Retry-After interval before retrying. */
            429: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The service could not answer this request. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The service is busy or unavailable. Retry after the stated interval. */
            503: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
        };
    };
    getOrganisation: {
        parameters: {
            query?: {
                /** @description How many meetings and responses to give; all by default */
                limit?: number | null;
                /** @description The first meeting to give, from 0 */
                meetings_offset?: number;
                /** @description Words of its name or acronym as the register states it; several organisations so named answer with each one's register number */
                name?: string | null;
                /** @description Its Transparency Register number, e.g. 3978240953-79 */
                register_number?: string | null;
                /** @description The first consultation response to give, from 0 */
                responses_offset?: number;
                /** @description Comma-separated; given, even empty, the compact answer plus these: meetings: each meeting the Commission's lists state the organisation held, newest first: its date, the Commissioner's cabinet or directorate-general that held it, who on the Commission's side met it, the location, the subject as written and every organisation met, each by register number; over MCP 10 at a time (`meetings_page` gives the total and the next offset), and given anyway then; responses: each response to a Commission consultation whose respondent typed this register number on Have Your Say, alone or with only white space around it, newest first, linked to the response; over MCP 10 at a time (`consultation_responses_page`), and given anyway then; register_page: the public consultations, roadmaps and Commission expert groups the organisation's register page lists; given anyway when there are 10 or fewer in all; register_details: the register entry's other free texts: communication activities, groupings in Parliament, forums and platforms, memberships and members; or all. Without it, every field. */
                sections?: string | null;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OrganisationResponse"];
                };
            };
            /** @description Invalid request, including unknown or repeated scalar query keys, or an identifier requiring clarification. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The API key sent is not valid or has been revoked. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description No answer is currently available. This does not establish nonexistence. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description This organisation is no longer shown: removed on request. */
            410: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description Too many requests. Wait for the Retry-After interval before retrying. */
            429: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The service could not answer this request. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The service is busy or unavailable. Retry after the stated interval. */
            503: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
        };
    };
    getParliamentDebate: {
        parameters: {
            query: {
                /** @description European Parliament plenary debate item identifier, for example CRE-10-2025-11-25-ITM-017. */
                document: string;
                /** @description Transcript language edition, for example en, fr or original. Defaults to English when available, otherwise original languages. */
                language?: string | null;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ParliamentDebateResponse"];
                };
            };
            /** @description Invalid request, including unknown or repeated scalar query keys, or an identifier requiring clarification. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The API key sent is not valid or has been revoked. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description No answer is currently available. This does not establish nonexistence. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description Too many requests. Wait for the Retry-After interval before retrying. */
            429: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The service could not answer this request. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The service is busy or unavailable. Retry after the stated interval. */
            503: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
        };
    };
    getParliamentDocument: {
        parameters: {
            query: {
                /** @description Parliament document identifier, for example A-9-2023-0188. */
                document: string;
                /** @description plain (the default) or structured (tables and marked words as nodes) */
                format?: "plain" | "structured";
                /** @description One unit's address (sec@1.amd_3, art_5) */
                unit?: string | null;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ParliamentDocumentResponse"];
                };
            };
            /** @description Invalid request, including unknown or repeated scalar query keys, or an identifier requiring clarification. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The API key sent is not valid or has been revoked. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description No answer is currently available. This does not establish nonexistence. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description Structured wording for this document exceeds the size served in one response; request plain text or a smaller passage. */
            413: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description Too many requests. Wait for the Retry-After interval before retrying. */
            429: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The service could not answer this request. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The service is busy or unavailable. Retry after the stated interval. */
            503: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
        };
    };
    searchPeople: {
        parameters: {
            query: {
                /** @description Maximum number of results returned in each applicable list. */
                limit?: number;
                /** @description Words in a member, Commissioner or organisation’s name. */
                query: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PeopleResponse"];
                };
            };
            /** @description Invalid request, including unknown or repeated scalar query keys, or an identifier requiring clarification. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The API key sent is not valid or has been revoked. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description Too many requests. Wait for the Retry-After interval before retrying. */
            429: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The service could not answer this request. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The service is busy or unavailable. Retry after the stated interval. */
            503: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
        };
    };
    getPolicyFile: {
        parameters: {
            query: {
                /** @description The policy file's name in its address, as /files lists them (refueleu-aviation). */
                file: string;
                /** @description Only the events of one kind, as `kinds` names them: law (the law and its changes), linking (documents linking to its acts), parliament (votes, reports, amendments), council, commission (and consultations), other (other procedure steps). The counts in `kinds` stay whole. */
                kind?: ("law" | "linking" | "parliament" | "council" | "commission" | "other") | null;
                /** @description First WP.29 proposal in this page, starting at zero. */
                offset?: number;
                /** @description Opt into WP.29 previews by Regelex. These have no legal effect. */
                preview?: boolean;
                /** @description For file=wp29, search by regulation (R171), symbol or words. */
                q?: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PolicyFileResponse"];
                };
            };
            /** @description Invalid request, including unknown or repeated scalar query keys, or an identifier requiring clarification. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The API key sent is not valid or has been revoked. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description No answer is currently available. This does not establish nonexistence. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description Too many requests. Wait for the Retry-After interval before retrying. */
            429: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The service could not answer this request. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The service is busy or unavailable. Retry after the stated interval. */
            503: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
        };
    };
    listPolicyFiles: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PolicyFilesResponse"];
                };
            };
            /** @description Invalid request, including unknown or repeated scalar query keys, or an identifier requiring clarification. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The API key sent is not valid or has been revoked. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description Too many requests. Wait for the Retry-After interval before retrying. */
            429: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The service could not answer this request. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The service is busy or unavailable. Retry after the stated interval. */
            503: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
        };
    };
    getProcedure: {
        parameters: {
            query: {
                /** @description One committee document's id (JURI-AM-791127): only its amendments, their section given */
                amendments?: string | null;
                /** @description How many amendments to give; all by default */
                limit?: number | null;
                /** @description The first amendment to give, from 0 */
                offset?: number;
                /** @description Only the amendments to this passage as printed, ignoring case: Recital 10 also finds Recital 10 a (new) */
                passage?: string | null;
                /** @description EU procedure reference, for example 2021-0106 or 2021/0106(COD). */
                reference: string;
                /** @description Comma-separated; given, even empty, the compact answer plus these: events: each step the European Parliament, its Legislative Observatory and the Publications Office state, with its date and how it reads; the ends they state are always given; forecasts: every forecast each source states, carried out or dated before it was read; those still scheduled are always given; people: each rapporteur, co-rapporteur, rapporteur for an opinion and shadow rapporteur Parliament states, by name, with their committee, political group, term and date; and the Legislative Observatory's key players, apart: each committee and Member its page lists, the Council's meetings and the Commission's department and Commissioner; given anyway when there are 10 or fewer in all, and the rapporteurs of the committee responsible always (`rapporteurs`); amendments: each amendment tabled in the committee draft reports and lists of amendments Parliament's record names, by document, as printed: its number, the Members who tabled it and on whose behalf, the text and passage it amends, the two columns (the text and the amendment) with the words printed in bold italics marked, the language it was tabled in and its justification; tabled, never stated adopted. Long: thousands of amendments on a contested proposal; over MCP given 10 at a time (`amendments_page` gives the total and the next offset); documents: each report, text adopted, draft opinion, opinion, opinion as a letter, provisional agreement and list of plenary amendments Parliament's record names for the procedure, as its own record states it: its type, number, title, date, committees and Members named as its authors, the procedures it states, its English files, and whether Regelex holds its wording and where to read it; also the Legislative Observatory’s document gateway and additional source links, preserving their dates, references and institutional headings; given anyway when there are 10 or fewer; summaries: official explanatory summaries linked by Parliament’s Legislative Observatory, including their source links, dates and wording; votes: each vote Parliament held on the procedure's vote items, as stated: what it was on (its label, the amendment or text voted), how it was taken, its outcome, the counts in favour, against and abstaining, and who asked for a roll call; before 15 January 2024 the vote item a roll call is under is Regelex's reading, said beside it (`vote_item_how`), and a roll call whose reading is not given is not listed; given anyway when there are 10 or fewer; over MCP 25 at a time (`votes_page`); votes_by_member: for each roll call, every Member by position (in favour, against, abstention, and the corrections and voting intentions the minutes publish for information only) and political group as the minutes print them, each by name as Parliament's list of Members writes it; about 700 Members a roll call, so over MCP only for the one vote asked for with `vote`; committee_votes: final roll-call votes printed in held parliamentary committee reports and opinions: committee, role, adoption date, roll-call and procedure-table counts, and each Member by position and political group as printed; council_documents: for each Council document a step names, what the Publications Office's record of it states (its English title, type, date, whether it is part of that step, whether the Office holds its PDF), the Council's documents site's last answer on its English PDF, and whether Regelex holds its wording (its reading page and JSON) or why not; each reference's link to that PDF, when served, and why not, when not, are always given; or all. Without it, every field. */
                sections?: string | null;
                /** @description Only the amendments tabled by a Member whose printed name holds these words, ignoring case (Negrescu) */
                tabled_by?: string | null;
                /** @description One plenary vote's id from `votes` (MTG-PL-2024-03-13-DEC-166051): only it, and who voted how in it, their sections given */
                vote?: string | null;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ProcedureResponse"];
                };
            };
            /** @description Invalid request, including unknown or repeated scalar query keys, or an identifier requiring clarification. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The API key sent is not valid or has been revoked. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description No answer is currently available. This does not establish nonexistence. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description Too many requests. Wait for the Retry-After interval before retrying. */
            429: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The service could not answer this request. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The service is busy or unavailable. Retry after the stated interval. */
            503: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
        };
    };
    listProcedures: {
        parameters: {
            query?: {
                /** @description Maximum number of results returned in each applicable list. */
                limit?: number;
                /** @description Number of results to skip, starting at zero. */
                offset?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ProceduresListResponse"];
                };
            };
            /** @description Invalid request, including unknown or repeated scalar query keys, or an identifier requiring clarification. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The API key sent is not valid or has been revoked. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description Too many requests. Wait for the Retry-After interval before retrying. */
            429: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The service could not answer this request. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The service is busy or unavailable. Retry after the stated interval. */
            503: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
        };
    };
    getRelations: {
        parameters: {
            query?: {
                /** @description An act or other document by its CELEX number, e.g. 32024R1689. */
                celex?: string | null;
                /** @description A Commission COM or C document number. */
                commission_document?: string | null;
                /** @description A European Commission internal procedure UUID. */
                commission_procedure?: string | null;
                /** @description A Council document number, e.g. ST 16687 2025 INIT. */
                council_document?: string | null;
                /** @description A Court of Justice of the European Union case number, e.g. C-311/18. */
                court_case?: string | null;
                /** @description out keeps the links from the thing asked to others; in keeps the links from others to it; both when left out. */
                direction?: ("out" | "in") | null;
                /** @description A European Parliament document by its id: a report (A-9-2023-0188, or as printed A9-0188/2023), a text adopted (TA-9-2023-0236, or T9-0236/2023), a list of amendments, or one amendment to a report (A-9-2023-0188-AM-808). */
                document?: string | null;
                /** @description A Have Your Say publication and response number, separated by /. */
                feedback_response?: string | null;
                /** @description A Have Your Say initiative number. */
                initiative?: string | null;
                /** @description A Publications Office initiative record UUID. */
                initiative_record?: string | null;
                /** @description Keep one kind of link, by its name as `kinds` gives it: lists commission representative (a Commission meeting names a professional representative and their role at that meeting); lists attendee (a European Commission meeting record or list names an organisation by its Transparency Register number); states register number (a named organisation’s response to a Have Your Say publication, to the EU Transparency Register number the respondent typed. Have Your Say does not verify that number); contributed to (an organisation, to a consultation or roadmap its register entry says it contributed to); participates in expert group (an organisation, to a Commission expert group in which its register entry lists a role); proposes amendments to (a list of amendments, to the document its amendments would change: one tabled for the plenary vote to a report or a motion, one tabled in committee to a draft); adopts (a document, to the document it adopts: a text adopted by the plenary to the report or motion voted on, a committee's report to its draft report); is based on (a procedure or event, to a document its record states it is based on); produced (a procedure or event, to a document it produced); lists as final act (a procedure, to an act its page in the Legislative Observatory lists under "Final act": the act adopted, and each corrigendum to it the page lists there); is recorded in (a procedure or event to the document recording it; or an event of a plenary sitting, or a number in the sitting's voting list, to the part of the sitting's minutes that records it: a vote item to the agenda item of the results of votes; a number in the voting list to the line that states it there, which may be a vote's line, a heading or the opening line of a split vote, so the link alone says no decision was published under the number); refers to (an agenda item, procedure or step, to a document its publisher names; or a document, to a document number its record states as its internal reference, which does not say how the two documents relate); contains (a procedure file or step, to a document the Publications Office says it contains); records the vote on (a WP.29 session report to a proposal named in the AC.1 vote table, including any amendments stated beside its symbol, or a line of a sitting's results of votes, to what the vote it records was on: one amendment, or a range of amendments stated by its first and last number; unavailable from an agenda item, for all its lines that state an amendment number, where the item does not state the one document those amendments are to); records the vote on a part of (a line of a sitting's results of votes, to the amendment a part of which the vote it records was on: the line prints the amendment's number with the mark its annex's table of abbreviations states as "corresponding part" ("118CP1"), so the line states a vote on that part, and its result is the part's); is read as an amendment of (an amendment to a report, to a text adopted on that report that prints an amendment under the same number. No source states this link: it is Regelex's reading, made by the printed number alone and never by wording, and its statement gives the method and its measured error rate, or says why the printed number names no one amendment); is numbered in the voting list as (a vote of a plenary sitting, to the number in the sitting's voting list its decision states it is published under: the number a line of the sitting's results of votes states too, so the two records name one vote); is part of (a vote, event, document or consultation response, to the vote item, procedure file, step, publication, court case, plenary session, EESC file or Commission internal procedure it forms part of); decides on (a procedure or event, including a vote of a plenary sitting, to a document it decides on: an amendment, a report, a motion or another text); decides on a part of (a vote of a plenary sitting, to a document its decision states it was taken on a part of: an amendment voted in parts); is derived from (a joint motion for a resolution, to a motion for a resolution its record states it is derived from: the motions it replaces); changes (an act, to the place in another act its record states it changes (where it replaces, adds or deletes wording, among others), or to that act where the record states no place; each with how and, for wording, the day it changed, never the day it applies); names procedure (a document, to the procedure its source names by reference, procedure fields or procedure-file address); prints amendment (a list of amendments, to an amendment it prints under its own number); has reference (a source record or agenda item, to the identifying reference its publisher gives it); has activity type (an event, to the activity type its source states); has participant (a procedure, to a Member identified by Parliament or its Legislative Observatory); has publication (a Have Your Say initiative, to a publication listed in its Commission record); leads to (a Commission initiative record, to the procedure file or Commission dossier the Publications Office says it leads to); court affects (the relationship the Publications Office states between two works (court affects)); court amends (the relationship the Publications Office states between two works (court amends)); court confirms (the relationship the Publications Office states between two works (court confirms)); court corrects judgement (the relationship the Publications Office states between two works (court corrects judgement)); court declares incidentally valid (the relationship the Publications Office states between two works (court declares incidentally valid)); court declares valid (the relationship the Publications Office states between two works (court declares valid)); court declares void by preliminary ruling (the relationship the Publications Office states between two works (court declares void by preliminary ruling)); court declares void (the relationship the Publications Office states between two works (court declares void)); court defers application of (the relationship the Publications Office states between two works (court defers application of)); court immediately enforces (the relationship the Publications Office states between two works (court immediately enforces)); court incidentally declares void (the relationship the Publications Office states between two works (court incidentally declares void)); court interprets judgement (the relationship the Publications Office states between two works (court interprets judgement)); court interprets (the relationship the Publications Office states between two works (court interprets)); national court ruling is based on (the relationship the Publications Office states between two works (national court ruling is based on)); court partially annuls (the relationship the Publications Office states between two works (court partially annuls)); court requests annulment of (the relationship the Publications Office states between two works (court requests annulment of)); court requests to establish failure to fulfill an obligation under (the relationship the Publications Office states between two works (court requests to establish failure to fulfill an obligation under)); court requests interpretation of (the relationship the Publications Office states between two works (court requests interpretation of)); court requests an opinion on (the relationship the Publications Office states between two works (court requests an opinion on)); court requests validation of (the relationship the Publications Office states between two works (court requests validation of)); court reviews judgement (the relationship the Publications Office states between two works (court reviews judgement)); court states failure concerning (the relationship the Publications Office states between two works (court states failure concerning)); court suspends application of (the relationship the Publications Office states between two works (court suspends application of)); modifies (the relationship the Publications Office states between two works (modifies)); is added to (the relationship the Publications Office states between two works (is added to)); adds to (the relationship the Publications Office states between two works (adds to)); is adopted by (the relationship the Publications Office states between two works (is adopted by)); adopts a legal act (the relationship the Publications Office states between two works (adopts a legal act)); is amended by (the relationship the Publications Office states between two works (is amended by)); has amendment proposed by (the relationship the Publications Office states between two works (has amendment proposed by)); amends (the relationship the Publications Office states between two works (amends)); has application deferred by (the relationship the Publications Office states between two works (has application deferred by)); has application extended by (the relationship the Publications Office states between two works (has application extended by)); associates an international agreement (the relationship the Publications Office states between two works (associates an international agreement)); has legal basis in (the relationship the Publications Office states between two works (has legal basis in)); is basis for (the relationship the Publications Office states between two works (is basis for)); is completed by (the relationship the Publications Office states between two works (is completed by)); completes (the relationship the Publications Office states between two works (completes)); is confirmed by (the relationship the Publications Office states between two works (is confirmed by)); confirms (the relationship the Publications Office states between two works (confirms)); contains committee of the regions opinion on (the relationship the Publications Office states between two works (contains Committee of the Regions opinion on)); contains economic and social committee opinion on (the relationship the Publications Office states between two works (contains Economic and Social Committee opinion on)); contains european parliament opinion on (the relationship the Publications Office states between two works (contains European Parliament opinion on)); contains the article (the relationship the Publications Office states between two works (contains the article)); is a committee of the regions opinion contained in (the relationship the Publications Office states between two works (is a Committee of the Regions opinion contained in)); is corrected by (the relationship the Publications Office states between two works (is corrected by)); corrects (the relationship the Publications Office states between two works (corrects)); defers application of (the relationship the Publications Office states between two works (defers application of)); is derogated by (the relationship the Publications Office states between two works (is derogated by)); derogates (the relationship the Publications Office states between two works (derogates)); does deletion of (the relationship the Publications Office states between two works (does deletion of)); does impact of (the relationship the Publications Office states between two works (does impact of)); does insertion of (the relationship the Publications Office states between two works (does insertion of)); does renumbering of (the relationship the Publications Office states between two works (does renumbering of)); does repeal of (the relationship the Publications Office states between two works (does repeal of)); does replacement of (the relationship the Publications Office states between two works (does replacement of)); is an economic and social committee opinion contained in (the relationship the Publications Office states between two works (is an Economic and Social Committee opinion contained in)); is a european parliament opinion contained in (the relationship the Publications Office states between two works (is a European Parliament opinion contained in)); extends application of (the relationship the Publications Office states between two works (extends application of)); extends validity of (the relationship the Publications Office states between two works (extends validity of)); is implemented by (the relationship the Publications Office states between two works (is implemented by)); implements (the relationship the Publications Office states between two works (implements)); is implicitly repealed by (the relationship the Publications Office states between two works (is implicitly repealed by)); implicitly repeals (the relationship the Publications Office states between two works (implicitly repeals)); is incorporated by (the relationship the Publications Office states between two works (is incorporated by)); incorporates (the relationship the Publications Office states between two works (incorporates)); is influenced by (the relationship the Publications Office states between two works (is influenced by)); influences (the relationship the Publications Office states between two works (influences)); is interpreted authoritatively by (the relationship the Publications Office states between two works (is interpreted authoritatively by)); interprets authoritatively (the relationship the Publications Office states between two works (interprets authoritatively)); is partially adopted by (the relationship the Publications Office states between two works (is partially adopted by)); partially adopts (the relationship the Publications Office states between two works (partially adopts)); is partially referred to by (the relationship the Publications Office states between two works (is partially referred to by)); partially refers to (the relationship the Publications Office states between two works (partially refers to)); is partially suspended by (the relationship the Publications Office states between two works (is partially suspended by)); partially suspends (the relationship the Publications Office states between two works (partially suspends)); proposes to amend (the relationship the Publications Office states between two works (proposes to amend)); is reestablished by (the relationship the Publications Office states between two works (is reestablished by)); reestablishes (the relationship the Publications Office states between two works (reestablishes)); raises a related question to (the relationship the Publications Office states between two works (raises a related question to)); relates to a legal act (the relationship the Publications Office states between two works (relates to a legal act)); is rendered obsolete by (the relationship the Publications Office states between two works (is rendered obsolete by)); renders obsolete (the relationship the Publications Office states between two works (renders obsolete)); is repealed by (the relationship the Publications Office states between two works (is repealed by)); repeals (the relationship the Publications Office states between two works (repeals)); is replaced by (the relationship the Publications Office states between two works (is replaced by)); replaces (the relationship the Publications Office states between two works (replaces)); is suspended by (the relationship the Publications Office states between two works (is suspended by)); suspends (the relationship the Publications Office states between two works (suspends)); tackles similar question as (the relationship the Publications Office states between two works (tackles similar question as)); has validity extended by (the relationship the Publications Office states between two works (has validity extended by)); cites (the relationship the Publications Office states between two works (cites)); is the logical successor of (the relationship the Publications Office states between two works (is the logical successor of)); relates to a work (the relationship the Publications Office states between two works (relates to a work)); is a consolidated version of (the relationship the Publications Office states between two works (is a consolidated version of)); consolidates (the relationship the Publications Office states between two works (consolidates)) */
                kind?: string | null;
                /** @description How many links to give, at most 200 */
                limit?: number;
                /** @description The Commission's native meeting UUID. */
                meeting?: string | null;
                /** @description A source-scoped official appearance from a Commission meeting. */
                official_appearance?: string | null;
                /** @description The first link to give, from 0 */
                offset?: number;
                /** @description A Member’s European Parliament number. */
                person?: string | null;
                /** @description A plenary session identifier (body and start date), e.g. EP 2024-03-11. */
                plenary_session?: string | null;
                /** @description An EU procedure by its reference, e.g. 2021/0106(COD) or 2021-0106. */
                procedure?: string | null;
                /** @description A Publications Office procedure file by its UUID. */
                procedure_record?: string | null;
                /** @description A procedure step by its Publications Office address. */
                procedure_step?: string | null;
                /** @description An initiative number and its publication ID, e.g. 12975/16583. */
                publication?: string | null;
                /** @description An EU Transparency Register number. */
                register_number?: string | null;
                /** @description Comma-separated; given, even empty, the compact answer plus these: evidence: where each record states each link: the value exactly as the record states it, the record in words, its publisher's own address for it and the day Regelex read it; or all. Without it, every field. */
                sections?: string | null;
                /** @description A WP.29 UN document symbol, e.g. ECE/TRANS/WP.29/2025/7. */
                un_symbol?: string | null;
                /** @description A plenary vote of the European Parliament by the id of the decision Parliament publishes for it, as find_votes gives it: MTG-PL-2024-03-13-DEC-166051. */
                vote?: string | null;
                /** @description A document by its Publications Office address. */
                work_address?: string | null;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["RelationsResponse"];
                };
            };
            /** @description Invalid request, including unknown or repeated scalar query keys, or an identifier requiring clarification. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The API key sent is not valid or has been revoked. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description No answer is currently available. This does not establish nonexistence. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description This organisation is no longer shown: removed on request. */
            410: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description Too many requests. Wait for the Retry-After interval before retrying. */
            429: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The service could not answer this request. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The service is busy or unavailable. Retry after the stated interval. */
            503: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
        };
    };
    resolveLegalIdentifier: {
        parameters: {
            query: {
                /** @description An official EUR-Lex, ELI, CELLAR, OEIL, or Regelex URL; a CELEX number, EU ECLI, procedure reference, short name (for example GDPR), or law and passage (for example GDPR Article 17(1)(a)). */
                identifier: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ResolveIdentifierResponse"];
                };
            };
            /** @description Invalid request, including unknown or repeated scalar query keys, or an identifier requiring clarification. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The API key sent is not valid or has been revoked. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description Too many requests. Wait for the Retry-After interval before retrying. */
            429: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The service could not answer this request. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The service is busy or unavailable. Retry after the stated interval. */
            503: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
        };
    };
    searchRecords: {
        parameters: {
            query: {
                /** @description Include earlier held editions, explicitly identified as earlier wording. */
                include_historical?: boolean;
                /** @description Jurisdiction for passage matches. */
                jurisdiction?: ("EU" | "AT" | "DE" | "DK" | "ES" | "FI" | "FR" | "NL" | "PL" | "SE") | null;
                /** @description Language of wording matches, for example en, fr or el; all includes every language and und selects wording without a stated language. Document title matches use all stored languages, and procedure title matches use English. */
                language?: string | null;
                /** @description Maximum number of results returned in each applicable list. */
                limit?: number;
                /** @description Keep one kind of result, as each result's `is` says: act; preparatory or information document; not an act; not established; consolidation; court document; OJ notice; other court material, not a decision; court decision of another kind. `kinds` counts how many of each matched. */
                only?: string | null;
                /** @description Words, an official number, a familiar law name, or a law and passage. */
                query: string;
                /** @description Publisher group for passage matches; exact EU document lookup is unchanged. */
                source?: ("eu-publications" | "council" | "parliament" | "commission" | "national") | null;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SearchResponse"];
                };
            };
            /** @description Invalid request, including unknown or repeated scalar query keys, or an identifier requiring clarification. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The API key sent is not valid or has been revoked. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description Too many requests. Wait for the Retry-After interval before retrying. */
            429: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The service could not answer this request. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The service is busy or unavailable. Retry after the stated interval. */
            503: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
        };
    };
    getPublicStatus: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PublicStatusResponse"];
                };
            };
            /** @description Invalid request, including unknown or repeated scalar query keys, or an identifier requiring clarification. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The API key sent is not valid or has been revoked. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description No answer is currently available. This does not establish nonexistence. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description Too many requests. Wait for the Retry-After interval before retrying. */
            429: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The service could not answer this request. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The service is busy or unavailable. Retry after the stated interval. */
            503: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
        };
    };
    getText: {
        parameters: {
            query: {
                /** @description Passage address, for example art_5.par_1.pnt_a (Article 5, paragraph 1, point a). */
                address?: string | null;
                /** @description EUR-Lex document number (for example 32016R0679), or an EU court ECLI identifier. */
                celex: string;
                /** @description adopted selects original wording for a base act. A named consolidated version keeps its own wording. */
                edition?: "adopted" | null;
                /** @description plain returns text in JSON; structured adds semantic text structure, marking where each unit begins; markdown downloads text/markdown. */
                format?: "plain" | "structured" | "markdown";
                /** @description Language edition, for example en, fr or el. English by default. Unavailable wording stays unavailable in the requested language. */
                language?: string;
                /** @description Comma-separated; given, even empty, the compact answer plus these: changes: the publication's change attributions, the passages each touches and those it changed whole; versions: the details of the version served (its CELLAR work, layer, creation, languages, language tags, version currency, reading status and what it consolidates); sources: where the wording was read: the version's and the file's CELLAR addresses; contents: the contents of the version served, whatever unit is asked: its articles, annexes and attached documents (a court document's parts, sections and paragraphs) in text order, each with its address, its name in words, the number and heading its text states and, for one removed, what removed it; application: the full verbatim text of each linked application, entry-into-force, or transitional article in `application_schedule.application_articles`, plus the full list of `application_schedule.matched_clauses` (the derived status, `applies_from`, primary `source_clause`, `evidence_unit`, qualification or abstention notes, postponement guards, and article links are always given in the core); or all. Without it, every field. */
                sections?: string | null;
                /** @description Specific published version CELEX of this act (for example 02023R1115-20230609) or 'adopted' for the original act, keeping legal status anchored to the reading date. */
                version?: string | null;
                /** @description Reading date, YYYY-MM-DD; today when omitted. Selects published wording, not when each obligation applies. */
                wording_date?: string | null;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["TextResponse"];
                    "text/markdown": string;
                };
            };
            /** @description Invalid request, including unknown or repeated scalar query keys, or an identifier requiring clarification. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The API key sent is not valid or has been revoked. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description No answer is currently available. This does not establish nonexistence. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description Structured wording for this document exceeds the size served in one response; request plain text or a smaller passage. */
            413: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description Too many requests. Wait for the Retry-After interval before retrying. */
            429: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The service could not answer this request. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The service is busy or unavailable. Retry after the stated interval. */
            503: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
        };
    };
    traceRelationships: {
        parameters: {
            query?: {
                /** @description To trace forward: one amendment to a report or a motion tabled for the plenary vote, by its id, as a vote's `documents` and the relations answer give it: A-9-2023-0188-AM-808. Exactly one way of asking is given: this, `report` with `number`, `celex`, or `procedure`. */
                amendment?: string | null;
                /** @description Instead, to trace back: an adopted act by its CELEX number, the number EUR-Lex gives a legal document, 32024R1689. */
                celex?: string | null;
                /** @description How many votes to give, at most 200 */
                limit?: number;
                /** @description Tracing back: the first list of amendments each `lists of amendments` step gives, from 0; a step gives 200 at most */
                lists_offset?: number;
                /** @description With `report`: the amendment's number, 808. */
                number?: number | null;
                /** @description The first vote to give, from 0 */
                offset?: number;
                /** @description Tracing back: the first opinion the `committee opinions` step gives, from 0; it gives 200 at most */
                opinions_offset?: number;
                /** @description Instead, to trace back: an EU decision-making procedure by its reference, 2021/0106(COD) or 2021-0106. */
                procedure?: string | null;
                /** @description The first related link, from 0. */
                records_offset?: number;
                /** @description Instead, with `number`: the document amended, a report by its id (A-9-2023-0188) or its printed number (A9-0188/2023), or a motion by its id. */
                report?: string | null;
                /** @description Comma-separated; given, even empty, the compact answer plus these: evidence: where each record states what each step rests on: the value exactly as the record states it, the record in words, its publisher's own address for it and the day Regelex read it; abbreviations: the table of abbreviations and symbols a printed results of votes states, for reading a line's result and remarks; records: the source statements connecting an act or procedure to other acts, documents, consultations, people and respondents; or all. Without it, every field. */
                sections?: string | null;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["TraceFromEitherEnd"];
                };
            };
            /** @description Invalid request, including unknown or repeated scalar query keys, or an identifier requiring clarification. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The API key sent is not valid or has been revoked. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description No answer is currently available. This does not establish nonexistence. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description Too many requests. Wait for the Retry-After interval before retrying. */
            429: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The service could not answer this request. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The service is busy or unavailable. Retry after the stated interval. */
            503: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
        };
    };
    getNationalTransposition: {
        parameters: {
            query: {
                /** @description CELEX number of the EU directive or legal act, for example 32016L0680. */
                celex: string;
                /** @description Optional EU-27 Member State filter as ISO alpha-2 (for example DE, FR, NL, AT), ISO alpha-3 (DEU), or English country name. */
                country?: string | null;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["TranspositionResponse"];
                };
            };
            /** @description Invalid request, including unknown or repeated scalar query keys, or an identifier requiring clarification. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The API key sent is not valid or has been revoked. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description No answer is currently available. This does not establish nonexistence. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description Too many requests. Wait for the Retry-After interval before retrying. */
            429: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The service could not answer this request. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The service is busy or unavailable. Retry after the stated interval. */
            503: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
        };
    };
    searchVotes: {
        parameters: {
            query?: {
                /** @description Maximum number of results returned in each applicable list. */
                limit?: number;
                /** @description Parliament member's numeric identifier; selects recorded votes, excluding later intentions. */
                member?: string | null;
                /** @description Number of results to skip, starting at zero. */
                offset?: number;
                /** @description Filter by the queried `member`'s recorded ballot position (`favor`, `against` or `abstention`). Requires `member`. */
                position?: ("favor" | "against" | "abstention") | null;
                /** @description Words in Parliament's English title for the vote or the agenda item its decision names. */
                query?: string;
                /** @description Include votes on or after this date (YYYY-MM-DD). */
                since?: string | null;
                /** @description Include votes on or before this date (YYYY-MM-DD). */
                until?: string | null;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["VotesResponse"];
                };
            };
            /** @description Invalid request, including unknown or repeated scalar query keys, or an identifier requiring clarification. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The API key sent is not valid or has been revoked. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description Too many requests. Wait for the Retry-After interval before retrying. */
            429: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The service could not answer this request. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The service is busy or unavailable. Retry after the stated interval. */
            503: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
        };
    };
    getVote: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Parliament vote identifier, for example MTG-PL-2026-07-08-DEC-195067. */
                identifier: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["VoteResponse"];
                };
            };
            /** @description Invalid request, including unknown or repeated scalar query keys, or an identifier requiring clarification. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The API key sent is not valid or has been revoked. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description No answer is currently available. This does not establish nonexistence. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description Too many requests. Wait for the Retry-After interval before retrying. */
            429: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The service could not answer this request. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description The service is busy or unavailable. Retry after the stated interval. */
            503: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
        };
    };
}
