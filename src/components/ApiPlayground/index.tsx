'use client';

import { FormEvent, useEffect, useState } from "react";
import { Check, Copy, Send } from "lucide-react";

import { Node, NodeBar, Section, SectionTitle } from "../../styles/GlobalComponents";
import { BASE, endpoints } from "./endpoints";
import { JsonView } from "./JsonView";
import {
  ContactFields,
  EndpointButton,
  EndpointList,
  Field,
  FormNote,
  Honeypot,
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
  202: "Accepted",
  400: "Bad Request",
  403: "Forbidden",
  404: "Not Found",
  413: "Content Too Large",
  429: "Too Many Requests",
  502: "Bad Gateway",
  503: "Service Unavailable",
};

const EMPTY_FORM = { name: "", email: "", message: "" };
const shellQuote = (s: string) => `'${s.replace(/'/g, `'\\''`)}'`;

export const ApiPlayground = () => {
  const [selected, setSelected] = useState(endpoints[0]);
  const [form, setForm] = useState(EMPTY_FORM);
  const [website, setWebsite] = useState("");
  const [result, setResult] = useState<Result | null>(null);
  const [networkError, setNetworkError] = useState(false);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  // Which endpoint is blocked matters: the contact limit doesn't affect the GET routes.
  const [blocked, setBlocked] = useState<{ until: number; contactOnly: boolean } | null>(null);
  const [now, setNow] = useState(0);

  const isPost = selected.method === "POST";
  const wait =
    blocked && (!blocked.contactOnly || isPost)
      ? Math.max(0, Math.ceil((blocked.until - now) / 1000))
      : 0;

  useEffect(() => {
    if (!blocked) return;
    const timer = setInterval(() => {
      setNow(Date.now());
      if (Date.now() >= blocked.until) setBlocked(null);
    }, 250);
    return () => clearInterval(timer);
  }, [blocked]);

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
      const res = await fetch(BASE + selected.path, {
        method: selected.method,
        ...(isPost && {
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...form, ...(website && { website }) }),
        }),
      });
      const body = await res.json();
      const remaining = res.headers.get("X-RateLimit-Remaining");
      setResult({
        status: res.status,
        statusText: STATUS_TEXT[res.status] ?? "",
        ms: Math.round(performance.now() - started),
        remaining,
        limit: res.headers.get("X-RateLimit-Limit"),
        body,
      });
      if (res.status === 429) {
        const seconds = Number(res.headers.get("Retry-After")) || 1;
        setNow(Date.now());
        setBlocked({ until: Date.now() + seconds * 1000, contactOnly: remaining !== "0" });
      }
      if (res.status === 202) setForm(EMPTY_FORM);
    } catch {
      setResult(null);
      setNetworkError(true);
    } finally {
      setLoading(false);
    }
  };

  const copyCurl = async () => {
    const url = shellQuote(window.location.origin + BASE + selected.path);
    const command = isPost
      ? `curl -X POST ${url} -H 'Content-Type: application/json' -d ${shellQuote(JSON.stringify(form))}`
      : `curl ${url}`;
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
    } catch {}
  };

  const setField = (key: keyof typeof EMPTY_FORM) => (e: { target: { value: string } }) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  const waitText = wait >= 60 ? `${Math.ceil(wait / 60)} min` : `${wait}s`;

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
                <Method $method={endpoint.method}>{endpoint.method}</Method>
                <span className="path">{endpoint.path}</span>
                <span className="hint">{endpoint.hint}</span>
              </EndpointButton>
            </li>
          ))}
        </EndpointList>

        <Workspace onSubmit={send} noValidate>
          <RequestBar>
            <RequestUrl>
              <Method $method={selected.method}>{selected.method}</Method>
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
              {loading ? "Sending…" : wait > 0 ? `Wait ${waitText}` : "Send"}
            </SendButton>
          </RequestBar>

          {isPost && (
            <ContactFields>
              <Field>
                Name
                <input value={form.name} onChange={setField("name")} maxLength={80} autoComplete="name" />
              </Field>
              <Field>
                Email
                <input
                  type="email"
                  value={form.email}
                  onChange={setField("email")}
                  maxLength={254}
                  autoComplete="email"
                />
              </Field>
              <Field className="wide">
                Message
                <textarea rows={3} value={form.message} onChange={setField("message")} maxLength={2000} />
              </Field>
              <Honeypot aria-hidden="true">
                <label>
                  Website
                  <input
                    tabIndex={-1}
                    autoComplete="off"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                  />
                </label>
              </Honeypot>
              <FormNote>This one is real: your message and email address are emailed to me.</FormNote>
            </ContactFields>
          )}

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
