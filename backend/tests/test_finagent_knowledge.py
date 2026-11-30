"""Keep FinAgent's proposed capabilities distinct from completed projects."""

import json
import os
from types import SimpleNamespace

import pytest

os.environ.setdefault("DATABASE_URL", "sqlite+pysqlite:///:memory:")

from app.project_knowledge import PROJECT_KNOWLEDGE
from app.profile_knowledge import PROFILE_KNOWLEDGE
from app.schemas import ChatRequest
from app.services import chat, knowledge_context, knowledge_retrieval
from app.services.knowledge_builder import build_knowledge_chunks
from app.services.knowledge_retrieval import (
    RetrievalCandidate,
    RetrievedKnowledge,
    match_project_keys,
)
from app.services.knowledge_selector import select_project_keys


@pytest.mark.parametrize("name", ["FinAgent", "FinAgent AI", "finagent-ai", "Fin Agent AI"])
def test_finagent_aliases_route_both_knowledge_paths(name: str) -> None:
    message = f"What stage is {name} at?"
    assert match_project_keys(message) == ("finagent-ai",)
    assert select_project_keys(ChatRequest(message=message)) == ["finagent-ai"]


def test_financial_workflow_question_selects_finagent() -> None:
    assert select_project_keys(ChatRequest(
        message="What is the financial application processing project?",
    )) == ["finagent-ai"]


def test_finagent_overview_keeps_stage_within_chat_context_limit() -> None:
    overview = next(
        chunk for chunk in build_knowledge_chunks()
        if chunk.source_key == "finagent-ai" and chunk.section == "overview"
    )
    visible = overview.content[:knowledge_context.MAX_CHUNK_CONTEXT_CHARS]

    assert "Status: In Development" in visible
    assert "pre-implementation" in visible
    assert "not implemented capabilities" in visible
    assert "must not approve or reject loans" in visible


def test_finagent_does_not_advertise_public_demo_or_achieved_metrics() -> None:
    project = PROJECT_KNOWLEDGE["finagent-ai"]
    assert "public_demo" not in project
    assert "live_demo" not in project["public_links"]
    assert not project.get("verified_metrics")
    assert not project.get("outcomes")
    assert project["public_links"]["source_code"] == (
        "https://github.com/salehmmrezaei/finagent-ai"
    )


def test_supplied_notebook_evidence_remains_design_work() -> None:
    details = next(
        chunk for chunk in build_knowledge_chunks()
        if chunk.source_key == "finagent-ai" and chunk.section == "engineering_details"
    )
    visible = details.content[:knowledge_context.MAX_CHUNK_CONTEXT_CHARS]

    assert "genuine original notebook photographs" in visible
    assert "working design notes" in visible
    assert "not evidence of implemented capabilities" in visible
    assert "no notebook photographs" not in visible


def test_profile_skills_use_implemented_project_technologies() -> None:
    skills = json.dumps(PROFILE_KNOWLEDGE["skills"])

    for technology in (
        "OpenAI Agents SDK", "OpenAI Responses API", "pgvector", "Faster-Whisper",
        "AWS Lambda", "AWS Step Functions", "DynamoDB", "Cognito", "AWS SAM",
        "EventBridge", "XGBoost", "LightGBM", "PySpark", "Gymnasium", "Ruff", "mypy",
    ):
        assert technology in skills

    assert "LangGraph" not in skills
    assert "Amazon Bedrock" not in skills


def test_finagent_demo_question_retrieves_explicit_unavailability(monkeypatch) -> None:
    chunks = [
        chunk for chunk in build_knowledge_chunks()
        if chunk.source_key == "finagent-ai"
        and chunk.section in {"architecture", "public_links"}
    ]
    candidates = {
        chunk.section: RetrievalCandidate(
            id=index,
            source_type=chunk.source_type,
            source_key=chunk.source_key,
            section=chunk.section,
            chunk_index=chunk.chunk_index,
            title=chunk.title,
            content=chunk.content,
        )
        for index, chunk in enumerate(chunks)
    }
    links = RetrievedKnowledge(
        candidate=candidates["public_links"], score=1.0, matched_by=("catalog",),
    )
    monkeypatch.setattr(
        knowledge_retrieval,
        "project_catalog",
        lambda *, section="overview": [links] if section == "public_links" else [],
    )
    monkeypatch.setattr(
        knowledge_retrieval, "lexical_search",
        lambda *args, **kwargs: [candidates["architecture"]],
    )
    monkeypatch.setattr(
        knowledge_retrieval, "vector_search",
        lambda *args, **kwargs: [candidates["architecture"]],
    )

    results = knowledge_retrieval.retrieve_knowledge(
        "Where can I try the FinAgent AI demo?", limit=1,
    )

    assert len(results) == 1
    assert results[0].candidate.section == "public_links"
    assert "No live demo is available" in results[0].candidate.content
    assert "https://github.com/salehmmrezaei/finagent-ai" in results[0].candidate.content


def test_finagent_stage_and_proposed_stack_reach_chat_model(monkeypatch) -> None:
    chunks = [
        chunk for chunk in build_knowledge_chunks()
        if chunk.source_key == "finagent-ai"
        and chunk.section in {"overview", "stack", "public_links", "limitations"}
    ]
    results = [
        RetrievedKnowledge(
            candidate=RetrievalCandidate(
                id=index,
                source_type=chunk.source_type,
                source_key=chunk.source_key,
                section=chunk.section,
                chunk_index=chunk.chunk_index,
                title=chunk.title,
                content=chunk.content,
            ),
            score=1.0,
            matched_by=("vector",),
        )
        for index, chunk in enumerate(chunks)
    ]
    request = {}

    def create_response(**kwargs):
        request.update(kwargs)
        return SimpleNamespace(output_text="FinAgent AI is in design and pre-implementation.")

    monkeypatch.setattr(knowledge_context, "retrieve_knowledge", lambda *args, **kwargs: results)
    monkeypatch.setattr(
        chat, "_get_openai_client",
        lambda: SimpleNamespace(responses=SimpleNamespace(create=create_response)),
    )

    chat.generate_chat_answer(ChatRequest(
        message="Has FinAgent AI already implemented LangGraph and Amazon Bedrock?",
    ))

    instructions = request["instructions"]
    serialized_context = instructions.split("<portfolio_knowledge>\n", 1)[1]
    context = json.loads(serialized_context.rsplit("\n</portfolio_knowledge>", 1)[0])

    assert "Proposed technologies and planned capabilities are not" in instructions
    assert "pre-implementation" in context["profile_facts"]["overview"]["summary"]
    assert {chunk["source_key"] for chunk in context["retrieved_chunks"]} == {"finagent-ai"}
    assert "Status: In Development" in instructions
    assert "LangGraph" in instructions and "Amazon Bedrock" in instructions
    assert "not implemented capabilities" in instructions
    assert "must not approve or reject loans" in instructions
