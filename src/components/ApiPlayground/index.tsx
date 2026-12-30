'use client';

import { FormEvent, useEffect, useState } from "react";
import { Check, Copy, Send } from "lucide-react";

import { profile } from "../../constants/constants";
import { Node, NodeBar, Section, SectionTitle } from "../../styles/GlobalComponents";
import { BASE, endpoints } from "./endpoints";
import { JsonView } from "./JsonView";
import {
  EndpointButton,
  EndpointList,
  Intro,
  Method,
  Output,
  Panel,
  Placeholder,
  RequestBar,
  RequestUrl,
  ResponseMeta,
  SendButton,
  Status,
  ToolButton,
  Workspace,
} from "./elements";

interface Result {
  status: number;
  statusText: string;
  ms: number;
  remaining: string | null;
  limit: string | null;
  body: unknown;
}

const STATUS_TEXT: Record<number, string> = {
  200: "OK",
  404: "Not Found",
  429: "Too Many Requests",
};

const shellQuote = (s: string) => `'${s.replace(/'/g, `'\\''`)}'`;

export const ApiPlayground = () => {
  const [selected, setSelected] = useState(endpoints[0]);
  const [result, setResult] = useState<Result | null>(null);
  const [networkError, setNetworkError] = useState(false);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  // When the rate limit lets requests through again
  const [blockedUntil, setBlockedUntil] = useState(0);
  const [now, setNow] = useState(0);

  const wait = blockedUntil ? Math.max(0, Math.ceil((blockedUntil - now) / 1000)) : 0;

  useEffect(() => {
    if (!blockedUntil) return;
    const timer = setInterval(() => {
      setNow(Date.now());
      if (Date.now() >= blockedUntil) setBlockedUntil(0);
    }, 250);
    return () => clearInterval(timer);
  }, [blockedUntil]);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 1800);
    return () => clearTimeout(timer);
  }, [copied]);

  const send = async (e: FormEvent) => {
    e.preventDefault();
    if (loading || wait > 0) return;
    setLoading(true);
    setNetworkError(false);
    const started = performance.now();
    try {
      const res = await fetch(BASE + selected.path);
      const body = await res.json();
      setResult({
        status: res.status,
        statusText: STATUS_TEXT[res.status] ?? "",
        ms: Math.round(performance.now() - started),
        remaining: res.headers.get("X-RateLimit-Remaining"),
        limit: res.headers.get("X-RateLimit-Limit"),
        body,
      });
      if (res.status === 429) {
        const seconds = Number(res.headers.get("Retry-After")) || 1;
        setNow(Date.now());
        setBlockedUntil(Date.now() + seconds * 1000);
      }
    } catch {
      setResult(null);
      setNetworkError(true);
    } finally {
      setLoading(false);
    }
  };

  const copyCurl = async () => {
    const url = shellQuote(window.location.origin + BASE + selected.path);
    try {
      await navigator.clipboard.writeText(`curl ${url}`);
      setCopied(true);
    } catch {}
  };

  return (
    <Section id="playground">
      <Node data-node data-port="0.72">
      <NodeBar>/api/v1</NodeBar>
      <SectionTitle>API Playground</SectionTitle>
      <Intro>
        This site has a real REST API. Pick an endpoint and send a request. Send more than ten in
        30 seconds and you&apos;ll meet the rate limiter.
      </Intro>

      <Panel>
        <EndpointList aria-label="Endpoints">
          {endpoints.map((endpoint) => (
            <li key={endpoint.id}>
              <EndpointButton
                type="button"
                aria-pressed={endpoint.id === selected.id}
                disabled={loading}
                onClick={() => {
                  setSelected(endpoint);
                  setResult(null);
                  setNetworkError(false);
                }}
              >
                <Method>GET</Method>
                <span className="path">{endpoint.path}</span>
                <span className="hint">{endpoint.hint}</span>
              </EndpointButton>
            </li>
          ))}
          <li>
            <EndpointButton as="a" href={`mailto:${profile.email}`}>
              <Method $mail>MAIL</Method>
              <span className="path">Send me a message</span>
              <span className="hint">Opens your email app</span>
            </EndpointButton>
          </li>
        </EndpointList>

        <Workspace onSubmit={send} noValidate>
          <RequestBar>
            <RequestUrl>
              <Method>GET</Method>
              <span>{BASE + selected.path}</span>
            </RequestUrl>
            <ToolButton
              type="button"
              onClick={copyCurl}
              aria-label={copied ? "Copied" : "Copy as cURL"}
              title="Copy as cURL"
            >
              {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
              <span>{copied ? "Copied" : "cURL"}</span>
            </ToolButton>
            <SendButton type="submit" disabled={loading || wait > 0}>
              <Send size={15} aria-hidden="true" />
              {loading ? "Sending…" : wait > 0 ? `Wait ${wait}s` : "Send"}
            </SendButton>
          </RequestBar>

          <ResponseMeta role="status" aria-live="polite">
            {result && (
              <>
                <Status $ok={result.status < 400}>
                  {result.status} {result.statusText}
                </Status>
                <span>{result.ms} ms</span>
                {result.remaining !== null && (
                  <span>
                    {result.remaining}/{result.limit} requests left
                  </span>
                )}
              </>
            )}
            {networkError && <Status $ok={false}>Request failed</Status>}
          </ResponseMeta>

          <Output tabIndex={0} role="region" aria-label="Response body" aria-busy={loading}>
            {result ? (
              <JsonView value={result.body} />
            ) : (
              <Placeholder>
                {networkError
                  ? "No response from the server. Check your connection and try again."
                  : "Press Send to see the response."}
              </Placeholder>
            )}
          </Output>
        </Workspace>
      </Panel>
      </Node>
    </Section>
  );
};
