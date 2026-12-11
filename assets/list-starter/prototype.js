'use strict';

const statusNames = { processing: '待处理', confirmed: '已确认', success: '已完成', closed: '已关闭' };
const routes = ['杭州客运中心 → 乌镇', '杭州东站 → 绍兴', '九堡客运中心 → 临安', '杭州客运中心 → 桐庐', '杭州东站 → 西塘'];
const sampleStates = ['confirmed', 'success', 'closed', 'processing', 'processing'];
const samples = Array.from({ length: 26 }, (_, index) => ({
  id: `DD20261210${String(26 - index).padStart(3, '0')}`,
  route: routes[index % routes.length],
  time: `2026-12-10 ${String(8 + (index % 9)).padStart(2, '0')}:${index % 2 ? '30' : '00'}`,
  amount: [68, 42, 30, 56, 59][index % routes.length],
  status: sampleStates[index % sampleStates.length],
  contact: `示例联系人 ${String.fromCharCode(65 + index)}`,
  note: index === 0 ? '请在发车前到达候车区。' : '',
}));

const get = id => document.getElementById(id);
const styles = getComputedStyle(document.documentElement);
const token = path => styles.getPropertyValue(`--${path.replaceAll('.', '-')}`).trim();
const numberToken = path => Number.parseFloat(token(path));
const table = get('order-table');
const scroll = get('table-scroll');
const drawer = get('order-drawer');
const confirmDialog = get('confirm-dialog');
const columns = [
  { type: 'checkbox', name: '选择', className: 'select-col' },
  { type: 'flex', name: '订单号', field: 'id' },
  { type: 'flex', name: '线路', field: 'route' },
  { type: 'date', name: '发车时间', field: 'time' },
  { type: 'status', name: '订单状态', field: 'status' },
  { type: 'amount', name: '实付金额（元）', field: 'amount', className: 'number' },
  { type: 'action', name: '操作', className: 'action-col' },
];
const queryValue = new URLSearchParams(location.search);
const validStatus = value => Object.hasOwn(statusNames, value) ? value : '';
const state = {
  filters: { query: queryValue.get('query') || '', status: validStatus(queryValue.get('status')) },
  page: 1,
  pageSize: numberToken('component.pagination.defaultPageSize'),
  selected: new Set(),
};
let visible = [];
let activeOrder;
let editing = false;
let confirmation;
let toastTimer;

function make(tag, text, className) {
  const element = document.createElement(tag);
  if (text !== undefined) element.textContent = text;
  if (className) element.className = className;
  return element;
}

function action(label, className, onClick) {
  const button = make('button', label, `button ${className}`);
  button.type = 'button';
  button.addEventListener('click', onClick);
  return button;
}

function checkbox(label, onChange) {
  const control = make('input');
  control.type = 'checkbox';
  control.setAttribute('aria-label', label);
  control.addEventListener('change', onChange);
  return control;
}

function toast(message) {
  get('toast-message').textContent = message;
  get('announce').textContent = message;
  get('toast').hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { get('toast').hidden = true; }, numberToken('component.toast.duration'));
}

function filteredOrders() {
  const { query, status } = state.filters;
  return samples.filter(order => order.id.toLowerCase().includes(query.toLowerCase()) && (!status || order.status === status));
}

function updateSelection() {
  const count = state.selected.size;
  get('batch-bar').hidden = count === 0;
  get('selected-count').textContent = `已选 ${count} 项`;
  get('batch-close').disabled = visible.some(order => state.selected.has(order.id) && order.status !== 'processing');
  selectAll.checked = visible.length > 0 && visible.every(order => state.selected.has(order.id));
  selectAll.indeterminate = count > 0 && !selectAll.checked;
  for (const row of table.tBodies[0].rows) {
    const selected = state.selected.has(row.dataset.order);
    row.classList.toggle('is-selected', selected);
    row.querySelector('input').checked = selected;
  }
}

const selectAll = checkbox('选择本页全部订单', () => {
  state.selected = new Set(selectAll.checked ? visible.map(order => order.id) : []);
  updateSelection();
});

function renderTableHeader() {
  const group = table.querySelector('colgroup');
  const head = table.tHead.insertRow();
  for (const column of columns) {
    group.append(make('col'));
    const header = make('th', undefined, column.className);
    header.scope = 'col';
    if (column.type === 'checkbox') header.append(selectAll);
    else header.textContent = column.name;
    head.append(header);
  }
}

function fitColumns() {
  if (scroll.hidden || !scroll.clientWidth) return;
  const metrics = columns.map(({ type }) => ({
    minimum: numberToken(type === 'truncate' ? 'component.table.columnTruncateMax' : `component.table.columnMin.${type}`),
    weight: numberToken(`component.table.columnGrow.${type}`),
  }));
  const minimum = metrics.reduce((sum, column) => sum + column.minimum, 0);
  const weight = metrics.reduce((sum, column) => sum + column.weight, 0);
  const extra = Math.max(0, scroll.clientWidth - minimum);
  table.style.width = `${minimum + (weight > 0 ? extra : 0)}px`;
  table.querySelectorAll('col').forEach((column, index) => {
    const { minimum: base, weight: grow } = metrics[index];
    const width = weight > 0 ? base + extra * grow / weight : base;
    column.style.width = `${width}px`;
  });
}

function orderCell(order, column) {
  const cell = make('td', undefined, column.className);
  switch (column.type) {
    case 'checkbox':
      cell.append(checkbox(`选择 ${order.id}`, event => {
        if (event.target.checked) state.selected.add(order.id);
        else state.selected.delete(order.id);
        updateSelection();
      }));
      break;
    case 'action': {
      const controls = make('div', undefined, 'table-actions');
      controls.append(
        action('查看', 'text-primary', () => openOrder(order, false)),
        action('编辑', 'text-neutral', () => openOrder(order, true)),
      );
      cell.append(controls);
      break;
    }
    case 'status':
      cell.append(make('span', statusNames[order.status], `tag tag-${order.status}`));
      break;
    case 'amount':
      cell.append(make('strong', order.amount.toFixed(2), 'emphasis'));
      break;
    case 'truncate': {
      const value = make('span', order[column.field], 'truncate');
      value.title = order[column.field];
      cell.append(value);
      break;
    }
    default:
      cell.append(make('span', order[column.field], column.field === 'id' ? 'emphasis' : ''));
  }
  return cell;
}

function render() {
  const results = filteredOrders();
  const count = results.length;
  const pages = Math.max(1, Math.ceil(count / state.pageSize));
  state.page = Math.min(state.page, pages);
  const from = (state.page - 1) * state.pageSize;
  visible = results.slice(from, from + state.pageSize);
  const body = table.tBodies[0];
  body.replaceChildren(...visible.map(order => {
    const row = make('tr');
    row.dataset.order = order.id;
    row.append(...columns.map(column => orderCell(order, column)));
    return row;
  }));
  scroll.hidden = count === 0;
  get('empty-state').hidden = count > 0;
  get('pagination').hidden = count === 0;
  get('page-controls').hidden = pages <= 1;
  get('total-count').textContent = `共 ${count} 条`;
  get('previous-page').disabled = state.page === 1;
  get('next-page').disabled = state.page === pages;
  get('page-size').value = String(state.pageSize);
  const pageButtons = Array.from({ length: pages }, (_, index) => {
    const page = index + 1;
    const button = action(String(page), '', () => goToPage(page));
    button.setAttribute('aria-label', `第 ${page} 页`);
    if (page === state.page) button.setAttribute('aria-current', 'page');
    return button;
  });
  get('page-numbers').replaceChildren(...pageButtons);
  updateSelection();
  fitColumns();
}

function confirmAction({ title, message, label, dangerous = false, accept, cancel }) {
  confirmation = { accept, cancel };
  get('confirm-title').textContent = title;
  get('confirm-message').textContent = message;
  const button = get('accept-confirm');
  button.textContent = label;
  button.className = `button ${dangerous ? 'solid-danger' : 'primary'}`;
  confirmDialog.showModal();
}

function finishConfirmation(accepted) {
  const current = confirmation;
  confirmation = undefined;
  confirmDialog.close();
  if (accepted) current?.accept();
  else current?.cancel?.();
}

function protectSelection(continueAction) {
  if (!state.selected.size) {
    continueAction();
    return;
  }
  confirmAction({
    title: '清空当前选择？',
    message: `当前选中了 ${state.selected.size} 条订单。继续后将清空这些选择。`,
    label: '继续',
    accept: () => { state.selected.clear(); continueAction(); },
  });
}

function applyFilters(filters) {
  protectSelection(() => {
    state.filters = filters;
    state.page = 1;
    const url = new URL(location.href);
    for (const [key, value] of Object.entries(filters)) {
      if (value) url.searchParams.set(key, value);
      else url.searchParams.delete(key);
      get(key).value = value;
    }
    history.replaceState(null, '', url);
    render();
  });
}

function goToPage(page) {
  protectSelection(() => { state.page = page; render(); });
}

function statusOptions() {
  return Object.entries(statusNames).map(([value, label]) => {
    const option = make('option', label);
    option.value = value;
    return option;
  });
}

function setFieldError(show) {
  get('contact-error').hidden = !show;
  if (show) get('contact').setAttribute('aria-invalid', 'true');
  else get('contact').removeAttribute('aria-invalid');
}

function openOrder(order, canEdit) {
  activeOrder = order;
  editing = canEdit;
  get('drawer-title').textContent = canEdit ? '编辑订单' : '订单详情';
  const details = [
    ['订单号', order.id], ['订单状态', statusNames[order.status]], ['线路', order.route],
    ['发车时间', order.time], ['实付金额', `${order.amount.toFixed(2)} 元`],
  ];
  if (!canEdit) details.push(['联系人', order.contact], ['备注', order.note || '无']);
  get('order-details').replaceChildren(...details.map(([label, value]) => {
    const item = make('div');
    item.append(make('dt', label), make('dd', value));
    return item;
  }));
  get('contact').value = order.contact;
  get('note').value = order.note;
  get('edit-fields').hidden = !canEdit;
  get('drawer-footer').hidden = !canEdit;
  setFieldError(false);
  drawer.showModal();
}

function requestDrawerClose() {
  const changed = editing && (get('contact').value !== activeOrder.contact || get('note').value !== activeOrder.note);
  drawer.close();
  if (!changed) return;
  confirmAction({
    title: '放弃修改？',
    message: `订单 ${activeOrder.id} 的修改尚未保存，离开后这些修改将丢失。`,
    label: '放弃修改',
    dangerous: true,
    accept: () => {},
    cancel: () => drawer.showModal(),
  });
}

function navigate(showOrders) {
  const pageName = showOrders ? '订单管理' : '首页';
  get('orders').hidden = !showOrders;
  get('home').hidden = showOrders;
  get('current-crumb').textContent = pageName;
  get('current-tab').textContent = pageName;
  get('close-tab').setAttribute('aria-label', `关闭${pageName}页签`);
  if (showOrders) get('nav-orders').setAttribute('aria-current', 'page');
  else get('nav-orders').removeAttribute('aria-current');
  fitColumns();
}

get('status').append(...statusOptions());
get('page-size').append(...token('component.pagination.sizeOptions').split(/\s*\/\s*/).map(size => {
  const option = make('option', `${size} 条/页`);
  option.value = size;
  return option;
}));
get('query').value = state.filters.query;
get('status').value = state.filters.status;
get('filter-form').addEventListener('submit', event => {
  event.preventDefault();
  applyFilters({ query: get('query').value.trim(), status: get('status').value });
});
for (const id of ['reset-filter', 'empty-reset']) {
  get(id).addEventListener('click', () => applyFilters({ query: '', status: '' }));
}
get('clear-selection').addEventListener('click', () => { state.selected.clear(); updateSelection(); });
get('previous-page').addEventListener('click', () => goToPage(state.page - 1));
get('next-page').addEventListener('click', () => goToPage(state.page + 1));
get('page-size').addEventListener('change', event => {
  const newSize = Number(event.target.value);
  event.target.value = String(state.pageSize);
  protectSelection(() => { state.pageSize = newSize; state.page = 1; render(); });
});
get('batch-close').addEventListener('click', () => {
  const orders = visible.filter(order => state.selected.has(order.id) && order.status === 'processing');
  if (!orders.length || orders.length !== state.selected.size) return;
  confirmAction({
    title: '批量关闭订单？',
    message: `将关闭 ${orders.length} 条待处理订单。关闭后，这些订单将无法继续处理。`,
    label: '确认关闭',
    dangerous: true,
    accept: () => {
      for (const order of orders) order.status = 'closed';
      state.selected.clear();
      render();
      toast(`已关闭 ${orders.length} 条订单`);
    },
  });
});
get('order-form').addEventListener('submit', event => {
  event.preventDefault();
  const contact = get('contact').value.trim();
  if (!contact) {
    setFieldError(true);
    get('contact').focus();
    return;
  }
  activeOrder.contact = contact;
  activeOrder.note = get('note').value.trim();
  drawer.close();
  toast('订单已保存');
});
get('contact').addEventListener('input', () => { if (get('contact').value.trim()) setFieldError(false); });
for (const id of ['close-drawer', 'cancel-edit']) get(id).addEventListener('click', requestDrawerClose);
for (const id of ['close-confirm', 'cancel-confirm']) get(id).addEventListener('click', () => finishConfirmation(false));
get('accept-confirm').addEventListener('click', () => finishConfirmation(true));
drawer.addEventListener('cancel', event => { event.preventDefault(); requestDrawerClose(); });
confirmDialog.addEventListener('cancel', event => { event.preventDefault(); finishConfirmation(false); });
function clickedBackdrop(event, dialog) {
  const box = dialog.getBoundingClientRect();
  return event.target === dialog && (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom);
}
drawer.addEventListener('click', event => { if (!editing && clickedBackdrop(event, drawer)) requestDrawerClose(); });
confirmDialog.addEventListener('click', event => { if (clickedBackdrop(event, confirmDialog)) finishConfirmation(false); });
get('toggle-sidebar').addEventListener('click', event => {
  const collapsed = get('workspace').classList.toggle('is-collapsed');
  event.currentTarget.setAttribute('aria-expanded', String(!collapsed));
  event.currentTarget.setAttribute('aria-label', collapsed ? '展开侧栏' : '收起侧栏');
});
for (const id of ['nav-orders', 'open-orders']) get(id).addEventListener('click', () => navigate(true));
get('close-tab').addEventListener('click', () => navigate(false));
renderTableHeader();
new ResizeObserver(fitColumns).observe(scroll);
render();
