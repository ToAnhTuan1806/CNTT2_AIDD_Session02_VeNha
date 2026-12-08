/**
 * Phần D. Dòng ba thẻ lọc của màn hình; thẻ đang chọn đặt trong ngoặc vuông.
 * @param {Array} tasks danh sách việc
 * @param {string} current thẻ đang chọn: 'all', 'active' hoặc 'done'
 * @returns {string} ví dụ '[Tất cả (6)] · Đang làm (5) · Đã xong (1)'
 */
function renderTabs(tasks, current) {
  const raw = typeof current === 'string' ? current.trim().toLowerCase() : 'all';
  const active = raw === 'active' || raw === 'done' ? raw : 'all';
  const done = tasks.filter(t => t.done === true).length;
  const tabs = [
    ['all', `Tất cả (${tasks.length})`],
    ['active', `Đang làm (${tasks.length - done})`],
    ['done', `Đã xong (${done})`],
  ];
  return tabs.map(([key, label]) => (key === active ? `[${label}]` : label)).join(' · ');
}
module.exports = { renderTabs };
