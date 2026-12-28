const Divider = () => (
  <div aria-hidden="true" className="relative mx-auto h-px w-[calc(100%-2.25rem)] max-w-[97.5rem] bg-line lg:w-[calc(100%-5.625rem)]">
    <span className="absolute left-0 top-1/2 -translate-y-1/2 border-y-[3px] border-l-[6px] border-y-transparent border-l-line" />
    <span className="absolute right-0 top-1/2 -translate-y-1/2 border-y-[3px] border-r-[6px] border-y-transparent border-r-line" />
  </div>
)

export default Divider
