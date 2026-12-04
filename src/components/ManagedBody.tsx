import { RichText } from '@payloadcms/richtext-lexical/react'
import type { SerializedEditorState } from '@payloadcms/richtext-lexical/lexical'
export function ManagedBody({ data }: { data?: SerializedEditorState | null }) {
  if (!data) return null
  return <div className="rich-body"><RichText data={data}/></div>
}
