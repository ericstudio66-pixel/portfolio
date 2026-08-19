type ChipProps = {
  active?: boolean;
  children: React.ReactNode;
  onClick?: () => void;
};

export function Chip({ active, children, onClick }: ChipProps) {
  return (
    <button
      onClick={onClick}
      className={`rounded-full border-[1.5px] border-navy px-5 py-2.5 font-body text-[0.85rem] font-medium uppercase tracking-[0.04em] transition-colors duration-200 ${
        active ? "bg-navy text-white" : "bg-transparent text-navy"
      }`}
    >
      {children}
    </button>
  );
}
