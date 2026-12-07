type JsonLdProps = {
  data: Record<string, unknown> | Record<string, unknown>[];
};

/** Render JSON-LD with angle brackets escaped to prevent script injection. */
export function JsonLd({ data }: JsonLdProps) {
  const json = JSON.stringify(data).replace(/</g, "\\u003c");

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: json }}
    />
  );
}
