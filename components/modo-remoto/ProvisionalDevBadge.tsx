type ProvisionalDevBadgeProps = {
  label: string;
  show: boolean;
};

export default function ProvisionalDevBadge({ label, show }: ProvisionalDevBadgeProps) {
  if (!show) return null;

  return (
    <p className="mb-6 inline-flex rounded-full border border-amber-500/30 bg-amber-50 px-3 py-1 text-[11px] font-medium text-amber-800">
      {label}
    </p>
  );
}
