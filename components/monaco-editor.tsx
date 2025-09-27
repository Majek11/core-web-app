"use client"

import { useEffect, useRef } from "react"

interface MonacoEditorProps {
  value: string
  onChange: (value: string) => void
  language?: string
  theme?: string
  height?: string
}

export function MonacoEditor({
  value,
  onChange,
  language = "rust",
  theme = "vs-dark",
  height = "100%",
}: MonacoEditorProps) {
  const editorRef = useRef<HTMLDivElement>(null)
  const monacoRef = useRef<any>(null)

  useEffect(() => {
    const loadMonaco = async () => {
      if (typeof window !== "undefined") {
        // Load Monaco Editor dynamically
        const monaco = await import("monaco-editor")

        if (editorRef.current && !monacoRef.current) {
          // Configure Monaco for Move/Rust syntax
          monaco.languages.register({ id: "move" })
          monaco.languages.setMonarchTokensProvider("move", {
            tokenizer: {
              root: [
                [
                  /\b(module|struct|fun|public|entry|native|friend|has|copy|drop|store|key|acquires|use|as|move_to|move_from|borrow_global|borrow_global_mut|exists|freeze|assert|abort|return|break|continue|while|loop|if|else|let|mut|const|script|address|signer)\b/,
                  "keyword",
                ],
                [/\b(u8|u16|u32|u64|u128|u256|bool|address|signer|vector)\b/, "type"],
                [/\b(true|false)\b/, "constant"],
                [/\b\d+\b/, "number"],
                [/"([^"\\]|\\.)*$/, "string.invalid"],
                [/"/, "string", "@string"],
                [/\/\/.*$/, "comment"],
                [/\/\*/, "comment", "@comment"],
              ],
              string: [
                [/[^\\"]+/, "string"],
                [/"/, "string", "@pop"],
              ],
              comment: [
                [/[^/*]+/, "comment"],
                [/\*\//, "comment", "@pop"],
                [/[/*]/, "comment"],
              ],
            },
          })

          monacoRef.current = monaco.editor.create(editorRef.current, {
            value,
            language: language === "move" ? "move" : language,
            theme,
            automaticLayout: true,
            minimap: { enabled: false },
            scrollBeyondLastLine: false,
            fontSize: 14,
            lineNumbers: "on",
            roundedSelection: false,
            scrollbar: {
              vertical: "visible",
              horizontal: "visible",
            },
            wordWrap: "on",
          })

          monacoRef.current.onDidChangeModelContent(() => {
            onChange(monacoRef.current.getValue())
          })
        }
      }
    }

    loadMonaco()

    return () => {
      if (monacoRef.current) {
        monacoRef.current.dispose()
        monacoRef.current = null
      }
    }
  }, [])

  useEffect(() => {
    if (monacoRef.current && monacoRef.current.getValue() !== value) {
      monacoRef.current.setValue(value)
    }
  }, [value])

  return <div ref={editorRef} style={{ height, width: "100%" }} />
}
