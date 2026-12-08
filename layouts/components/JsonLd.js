// Renders structured data on the server so crawlers get it in the initial HTML.
// "<" is escaped so content can never close the <script> tag early.
export default function JsonLd({ data }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
