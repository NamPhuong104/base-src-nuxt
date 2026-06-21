export const useAppStore = defineStore("app", () => {
  const isReady = useState("app-ready", () => true)

  function setReady(value = true) {
    isReady.value = value
  }

  return {
    isReady,
    setReady
  }
})
