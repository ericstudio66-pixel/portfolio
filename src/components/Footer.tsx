export function Footer() {
  return (
    <footer className="mt-auto border-t border-line bg-white">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-2 px-6 py-10 text-[0.85rem] text-text-muted sm:flex-row sm:items-center sm:justify-between sm:px-10">
        <span>Eric Towanou — Architecture, Urbanisme, Design.</span>
        <span>&copy; {new Date().getFullYear()}</span>
      </div>
    </footer>
  );
}
