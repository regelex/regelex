// Generated from https://regelex.com/openapi.json. Do not edit.
import type { operations } from "./openapi.js";

type Part<T> = T extends object ? T : unknown;
export type Params<K extends keyof operations> = Omit<
  Part<operations[K]["parameters"]["query"]> &
    Part<operations[K]["parameters"]["path"]>,
  "format"
>;
export type Result<K extends keyof operations> = operations[K] extends {
  responses: { 200: { content: { "application/json": infer T } } };
}
  ? T
  : never;

export abstract class Operations {
  protected abstract get<T>(path: string, params: object): Promise<T>;

  /** Check that a citation exists and a quote matches. */
  checkCitation(params: Params<"checkLegalCitation">): Promise<Result<"checkLegalCitation">> {
    return this.get("/api/v1/citations/check", params);
  }

  /** Word-by-word diff of a provision, by date or by amending act. */
  compare(params: Params<"compareText">): Promise<Result<"compareText">> {
    return this.get("/api/v1/compare", params);
  }

  /** Commission lobby meetings. */
  findCommissionMeetings(params: Params<"findCommissionMeetings"> = {}): Promise<Result<"findCommissionMeetings">> {
    return this.get("/api/v1/commission-meetings", params);
  }

  /** Find cases before the EU courts. */
  findCourtCases(params: Params<"findCourtCases"> = {}): Promise<Result<"findCourtCases">> {
    return this.get("/api/v1/cases", params);
  }

  /** An act's metadata, status and versions. */
  getAct(params: Params<"getAct">): Promise<Result<"getAct">> {
    return this.get("/api/v1/act", params);
  }

  /** Documents an act links to, or that link to it. */
  getActLinks(params: Params<"getActLinks">): Promise<Result<"getActLinks">> {
    return this.get("/api/v1/links", params);
  }

  /** Documents cited by or citing a document. */
  getCitationNeighbors(params: Params<"getCitationNeighbors">): Promise<Result<"getCitationNeighbors">> {
    return this.get("/api/v1/citations/neighbors", params);
  }

  /** Shortest citation path between two documents. */
  getCitationPath(params: Params<"getShortestCitationPath">): Promise<Result<"getShortestCitationPath">> {
    return this.get("/api/v1/citations/shortest-path", params);
  }

  /** One Commission meeting. */
  getCommissionMeeting(params: Params<"getCommissionMeeting">): Promise<Result<"getCommissionMeeting">> {
    return this.get("/api/v1/commission-meeting", params);
  }

  /** A Have Your Say consultation. */
  getConsultation(params: Params<"getConsultation">): Promise<Result<"getConsultation">> {
    return this.get("/api/v1/consultation", params);
  }

  /** A consultation document's text. */
  getConsultationDocument(params: Params<"getConsultationDocument">): Promise<Result<"getConsultationDocument">> {
    return this.get("/api/v1/consultation-document", params);
  }

  /** One organisation's response. */
  getConsultationResponse(params: Params<"getConsultationResponse">): Promise<Result<"getConsultationResponse">> {
    return this.get("/api/v1/consultation-response", params);
  }

  /** A Council document and its text. */
  getCouncilDocument(params: Params<"getCouncilDocument">): Promise<Result<"getCouncilDocument">> {
    return this.get("/api/v1/council-document", params);
  }

  /** Hearings, opinions and judgments by day. */
  getCourtCalendar(params: Params<"getCourtCalendar"> = {}): Promise<Result<"getCourtCalendar">> {
    return this.get("/api/v1/court-calendar", params);
  }

  /** One court case: state, documents, sittings. */
  getCourtCase(params: Params<"getCourtCase">): Promise<Result<"getCourtCase">> {
    return this.get("/api/v1/case", params);
  }

  /** A Member of the European Parliament. */
  getMember(params: Params<"getMember">): Promise<Result<"getMember">> {
    return this.get("/api/v1/members/{person}", params);
  }

  /** Procedures a Member works on. */
  getMemberProcedures(params: Params<"getMemberProcedures">): Promise<Result<"getMemberProcedures">> {
    return this.get("/api/v1/members/{person}/procedures", params);
  }

  /** How often a Member votes, and how. */
  getMemberVotingSummary(params: Params<"getMemberVotingSummary">): Promise<Result<"getMemberVotingSummary">> {
    return this.get("/api/v1/members/{person}/voting-summary", params);
  }

  /** National laws held, by country. */
  getNationalCoverage(): Promise<Result<"get_national_coverage">> {
    return this.get("/api/v1/national/coverage", {});
  }

  /** The text of a national law. */
  getNationalText(params: Params<"get_national_act_text">): Promise<Result<"get_national_act_text">> {
    return this.get("/api/v1/national/text", params);
  }

  /** An organisation in the Transparency Register. */
  getOrganisation(params: Params<"getOrganisation"> = {}): Promise<Result<"getOrganisation">> {
    return this.get("/api/v1/organisation", params);
  }

  /** A plenary debate transcript. */
  getParliamentDebate(params: Params<"getParliamentDebate">): Promise<Result<"getParliamentDebate">> {
    return this.get("/api/v1/parliament-debate", params);
  }

  /** A Parliament document and its text. */
  getParliamentDocument(params: Params<"getParliamentDocument">): Promise<Result<"getParliamentDocument">> {
    return this.get("/api/v1/parliament-document", params);
  }

  /** One policy file and its dated events. */
  getPolicyFile(params: Params<"getPolicyFile">): Promise<Result<"getPolicyFile">> {
    return this.get("/api/v1/policy-file", params);
  }

  /** A lawmaking procedure: steps, amendments, votes, people. */
  getProcedure(params: Params<"getProcedure">): Promise<Result<"getProcedure">> {
    return this.get("/api/v1/procedure", params);
  }

  /** Everything linked to one record. */
  getRelations(params: Params<"getRelations"> = {}): Promise<Result<"getRelations">> {
    return this.get("/api/v1/relations", params);
  }

  /** References two documents share. */
  getSharedCitations(params: Params<"getSharedCitationReferences">): Promise<Result<"getSharedCitationReferences">> {
    return this.get("/api/v1/citations/shared-references", params);
  }

  /** Service status and data freshness. */
  getStatus(): Promise<Result<"getPublicStatus">> {
    return this.get("/api/v1/status", {});
  }

  /** The wording of an act or one provision, on a date, in 24 languages. */
  getText(params: Params<"getText">): Promise<Result<"getText">> {
    return this.get("/api/v1/text", params);
  }

  /** National laws that implement a directive. */
  getTransposition(params: Params<"getNationalTransposition">): Promise<Result<"getNationalTransposition">> {
    return this.get("/api/v1/transposition", params);
  }

  /** One Parliament vote and how each Member voted. */
  getVote(params: Params<"getVote">): Promise<Result<"getVote">> {
    return this.get("/api/v1/votes/{identifier}", params);
  }

  /** Changes to major EU acts and every act someone watches. */
  listChanges(params: Params<"listChanges"> = {}): Promise<Result<"listChanges">> {
    return this.get("/api/v1/changes", params);
  }

  /** Consultations, newest first. */
  listConsultations(params: Params<"listConsultations"> = {}): Promise<Result<"listConsultations">> {
    return this.get("/api/v1/consultations", params);
  }

  /** Policy files by area. */
  listPolicyFiles(): Promise<Result<"listPolicyFiles">> {
    return this.get("/api/v1/policy-files", {});
  }

  /** Lawmaking procedures, newest first. */
  listProcedures(params: Params<"listProcedures"> = {}): Promise<Result<"listProcedures">> {
    return this.get("/api/v1/procedures", params);
  }

  /** Turn a URL, CELEX, ECLI or name into a record. */
  resolve(params: Params<"resolveLegalIdentifier">): Promise<Result<"resolveLegalIdentifier">> {
    return this.get("/api/v1/resolve", params);
  }

  /** Search EU law by meaning or exact words. */
  search(params: Params<"searchRecords">): Promise<Result<"searchRecords">> {
    return this.get("/api/v1/search", params);
  }

  /** Search national laws. */
  searchNational(params: Params<"search_national_law">): Promise<Result<"search_national_law">> {
    return this.get("/api/v1/national/search", params);
  }

  /** Find Members, Commissioners and organisations. */
  searchPeople(params: Params<"searchPeople">): Promise<Result<"searchPeople">> {
    return this.get("/api/v1/people", params);
  }

  /** Find Parliament votes. */
  searchVotes(params: Params<"searchVotes"> = {}): Promise<Result<"searchVotes">> {
    return this.get("/api/v1/votes", params);
  }

  /** Follow an amendment into law, or a law back to its proposal. */
  trace(params: Params<"traceRelationships"> = {}): Promise<Result<"traceRelationships">> {
    return this.get("/api/v1/trace", params);
  }
}
