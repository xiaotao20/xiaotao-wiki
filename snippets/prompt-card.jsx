export const PromptCard = ({ title, text, cursor = false }) => {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    } catch (error) {
      // 剪贴板不可用时保持原样
    }
  }

  const cursorHref =
    "https://cursor.com/link/prompt?text=" + encodeURIComponent(text)

  return (
    <div className="my-4 overflow-hidden rounded-2xl border border-stone-200 bg-stone-50 dark:border-stone-700 dark:bg-stone-900">
      <div className="flex flex-wrap items-center gap-3 border-b border-stone-200 px-4 py-3 dark:border-stone-700">
        <span className="text-sm font-semibold text-stone-900 dark:text-stone-50">
          {title}
        </span>
        <div className="ml-auto flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={copy}
            className="cursor-pointer rounded-lg border border-transparent bg-[#161F34] px-2.5 py-1 text-xs font-medium text-white hover:bg-[#006DDD]"
          >
            {copied ? "已复制" : "复制"}
          </button>
          {cursor ? (
            <a
              href={cursorHref}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-stone-200 bg-white px-2.5 py-1 text-xs font-medium text-stone-900 no-underline hover:bg-stone-100 dark:border-stone-700 dark:bg-black dark:text-stone-50 dark:hover:bg-stone-800"
            >
              在 Cursor 打开
            </a>
          ) : null}
        </div>
      </div>
      <pre className="m-0 overflow-x-auto whitespace-pre-wrap break-words bg-transparent px-4 py-3 font-mono text-[13px] leading-6 text-stone-700 dark:text-stone-200">
        {text}
      </pre>
    </div>
  )
}