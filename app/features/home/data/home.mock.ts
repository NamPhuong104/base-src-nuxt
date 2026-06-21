import type { HomeHighlight } from "../types/home"

export const homeHighlights: HomeHighlight[] = [
  {
    title: "Feature-first structure",
    description: "Business files được gom theo từng feature để dễ scale.",
    tag: "architecture"
  },
  {
    title: "Shared UI rõ ràng",
    description: "Component dùng chung nằm ở shared, không rải rác khắp nơi.",
    tag: "shared"
  },
  {
    title: "Validation có sẵn",
    description: "Dùng vee-validate + zod để form có chuẩn ngay từ đầu.",
    tag: "validation"
  }
]
