export function useAppMeta(title: string, description: string) {
  useSeoMeta({
    title,
    description,
    ogTitle: title,
    ogDescription: description
  })
}
