export function Footer() {
  return (
    <footer className="border-t bg-background py-6 text-center text-xs text-muted-foreground">
      Quran data from{" "}
      <a
        className="underline hover:text-foreground"
        href="https://github.com/risan/quran-json"
        target="_blank"
        rel="noreferrer"
      >
        risan/quran-json
      </a>{" "}
      (CC-BY-SA 4.0). English translation: Saheeh International.
    </footer>
  );
}
