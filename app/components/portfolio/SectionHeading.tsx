export default function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-2 flex items-end justify-between gap-4">
      <div className="min-w-0">
        <h2 className="text-xl font-bold tracking-tight text-gray-950">{children}</h2>
      </div>
    </div>
  )
}
