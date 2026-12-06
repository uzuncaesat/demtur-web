export function JsonLd({ veri }: { veri: object }) {
  return (
    <script
      type="application/ld+json"
      // "<" kaçırılarak metin içindeki olası </script> etiketinin bloğu kapatması engellenir
      dangerouslySetInnerHTML={{ __html: JSON.stringify(veri).replace(/</g, "\\u003c") }}
    />
  );
}
