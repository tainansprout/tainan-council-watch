// 頁面資料拿不到時（網址不存在、屆次或議員 id 打錯）改去 to（結尾要有斜線）。
// 正式站沒有 /api：這時用站內換頁（navigateTo）到別頁，那一頁也拿不到資料、整頁壞掉，
// 所以在瀏覽器裡一律整頁重新載入，讓預先產生的 HTML 和 _payload.json 接手。
// 已經在 to 還是拿不到資料（_payload.json 載入失敗）就顯示錯誤頁，不要一直重新載入。
export function leaveBrokenPage (to) {
  if (import.meta.server) {
    return navigateTo(to)
  }
  if (window.location.pathname.replace(/\/?$/, '/') === to) {
    throw createError({ statusCode: 500, statusMessage: '資料載入失敗', fatal: true })
  }
  window.location.replace(to)
  // 換頁完成前不要繼續畫這一頁（沒有資料，畫了會出錯）
  return new Promise(() => {})
}
