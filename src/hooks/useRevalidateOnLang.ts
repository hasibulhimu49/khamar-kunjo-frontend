import { useEffect, useRef } from "react";
import type { FieldErrors, FieldValues, Path, UseFormTrigger } from "react-hook-form";
import type { Lang } from "@/stores/uiStore";

/** Error messages are built in the active language — re-run validation on shown errors when it changes. */
export default function useRevalidateOnLang<T extends FieldValues>(lang: Lang, errors: FieldErrors<T>, trigger: UseFormTrigger<T>) {
  const last = useRef(lang);
  useEffect(() => {
    if (last.current === lang) return;
    last.current = lang;
    const fields = Object.keys(errors) as Path<T>[];
    if (fields.length) void trigger(fields);
  }, [lang, errors, trigger]);
}
