export default function EmptyState({ icon: Icon, title, text, action }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-ink-200 bg-white px-6 py-16 text-center">
      {Icon && (
        <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-gold-50 text-gold-600">
          <Icon className="h-7 w-7" />
        </div>
      )}
      <h3 className="text-2xl font-semibold text-ink-900">{title}</h3>
      {text && <p className="mt-2 max-w-md text-sm text-ink-500">{text}</p>}
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}
