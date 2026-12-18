export function ContentSourceNotice({ usedFallback }: { usedFallback: boolean }) {
  if (!usedFallback) {
    return null;
  }

  return (
    <p aria-live="polite" className="content-source-notice" role="status">
      Live content is temporarily unavailable. Showing the saved portfolio
      snapshot instead.
    </p>
  );
}
