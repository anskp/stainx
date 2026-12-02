interface BiTextProps {
  en: string;
  ar: string;
}

export function BiText({ en, ar }: BiTextProps) {
  return (
    <>
      <span className="t-en">{en}</span>
      <span className="t-ar">{ar}</span>
    </>
  );
}
