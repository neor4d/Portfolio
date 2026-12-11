function SectionHeading({ index, eyebrow, title, children }) {
  return (
    <div className="reveal mb-14 grid gap-6 md:grid-cols-12 md:items-end">
      <div className="md:col-span-7">
        <p className="eyebrow">
          {index && <span className="text-zinc-600">{index}</span>}
          {eyebrow}
        </p>
        <h2 className="mt-4 text-3xl font-medium tracking-tight text-zinc-50 md:text-5xl">{title}</h2>
      </div>
      {children && <p className="max-w-md text-zinc-400 md:col-span-5 md:justify-self-end">{children}</p>}
    </div>
  )
}

export default SectionHeading
