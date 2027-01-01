window.__ModuleLoader__.load({
  id: 'dsh-session-categories',
  factory(require) {
    const React = require('react');
    const e = React.createElement;
    const {
      Fragment, useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore,
    } = React;

    const NS = 'sessionCategories';
    const STORAGE_KEY = 'dsh.sessionCategories.v1';

    const EN = {
      'categories.title': 'Categories',
      'categories.add': 'New category',
      'categories.addChild': 'New subcategory',
      'categories.rename': 'Rename category',
      'categories.delete': 'Delete category',
      'categories.empty': 'No categories yet',
      'categories.emptyHint': 'Click + to create one, then use the tag button on a session to add it here.',
      'categories.namePlaceholder': 'Category name',
      'categories.save': 'Save',
      'categories.cancel': 'Cancel',
      'categories.deleteTitle': 'Delete category',
      'categories.deleteBody': 'Delete “{name}” and {count} nested categories? Sessions are not deleted.',
      'categories.deleteBodyOne': 'Delete “{name}”? Sessions are not deleted.',
      'categories.deleteConfirm': 'Delete',
      'categories.emptyCategoryHint': 'No sessions here. Use a session’s tag button to add one.',
      'workspaces.title': 'Workspaces',
      'workspaces.ungrouped': 'Ungrouped',
      'workspaces.add': 'Add workspace',
      'workspaces.newSession': 'New session in {name}',
      'workspaces.empty': 'No sessions here',
      'session.new': 'New session',
      'session.untitled': 'Untitled',
      'session.classify': 'Add to categories',
      'session.classifyAria': 'Add {title} to categories',
      'session.menu': 'Session actions',
      'session.menuAria': 'Session actions for {title}',
      'workspace.menuAria': 'Workspace actions for {name}',
      'workspace.archiveBadge': 'Archived',
      'search.open': 'Search sessions',
      'search.close': 'Close search',
      'search.placeholder': 'Search sessions',
      'search.noResults': 'No matching sessions',
      'archived.show': 'Show {count} archived',
      'archived.hide': 'Hide {count} archived',
      'picker.title': 'Add to categories',
      'picker.subtitle': 'Choose one or more categories. Workspace membership does not change.',
      'picker.empty': 'No categories yet. Create the first one below.',
      'picker.createPlaceholder': 'New category name',
      'picker.create': 'Create and add',
      'picker.done': 'Done',
      'menu.addToCategory': 'Add to category…',
      'error.addWorkspace': 'Could not add that workspace. Try again.',
      'rail.categories': 'Open categories',
      'rail.workspaces': 'Open workspaces',
    };

    const ZH = {
      'categories.title': '分类',
      'categories.add': '新建分类',
      'categories.addChild': '新建子分类',
      'categories.rename': '重命名分类',
      'categories.delete': '删除分类',
      'categories.empty': '还没有分类',
      'categories.emptyHint': '点击 + 创建分类，再点击会话上的标签按钮把会话加进来。',
      'categories.namePlaceholder': '分类名称',
      'categories.save': '保存',
      'categories.cancel': '取消',
      'categories.deleteTitle': '删除分类',
      'categories.deleteBody': '删除“{name}”及其下 {count} 个子分类？会话不会被删除。',
      'categories.deleteBodyOne': '删除“{name}”？会话不会被删除。',
      'categories.deleteConfirm': '删除',
      'categories.emptyCategoryHint': '这里还没有会话，点击会话上的标签按钮即可添加。',
      'workspaces.title': '工作区',
      'workspaces.ungrouped': '未分组',
      'workspaces.add': '添加工作区',
      'workspaces.newSession': '在“{name}”中新建会话',
      'workspaces.empty': '这里还没有会话',
      'session.new': '新会话',
      'session.untitled': '未命名会话',
      'session.classify': '添加到分类',
      'session.classifyAria': '把“{title}”添加到分类',
      'session.menu': '会话操作',
      'session.menuAria': '“{title}”的会话操作',
      'workspace.menuAria': '“{name}”的工作区操作',
      'workspace.archiveBadge': '已归档',
      'search.open': '搜索会话',
      'search.close': '关闭搜索',
      'search.placeholder': '搜索会话',
      'search.noResults': '没有匹配的会话',
      'archived.show': '显示 {count} 个已归档会话',
      'archived.hide': '隐藏 {count} 个已归档会话',
      'picker.title': '将会话加入分类',
      'picker.subtitle': '可以选择多个分类；会话所属的工作区不会改变。',
      'picker.empty': '还没有分类，先在下边创建一个。',
      'picker.createPlaceholder': '新分类名称',
      'picker.create': '创建并加入',
      'picker.done': '完成',
      'menu.addToCategory': '添加到分类…',
      'error.addWorkspace': '添加工作区失败，请重试。',
      'rail.categories': '展开分类',
      'rail.workspaces': '展开工作区',
    };

    const CSS = `
.scb-root {
  --scb-row-height: 30px;
  position: relative;
  flex: none;
  max-height: 100cqh;
  min-height: 0;
  display: flex;
  flex-direction: column;
  color: var(--dsw-alias-label-primary);
  font-size: 13px;
  line-height: 1.35;
  font-family: inherit;
}
.scb-root *, .scb-dialog * { box-sizing: border-box; }
.scb-scroll {
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
  overflow-x: hidden;
  padding: 0 2px 10px;
  scrollbar-width: thin;
  scrollbar-color: var(--dsw-alias-border-l2) transparent;
}
.scb-section { display: flex; flex-direction: column; gap: 1px; min-width: 0; }
.scb-section + .scb-section {
  margin-top: 10px;
  padding-top: 8px;
  border-top: 1px solid var(--dsw-alias-border-l1);
}
.scb-header {
  display: flex;
  align-items: center;
  gap: 2px;
  min-height: 32px;
  padding: 0 2px;
  flex: none;
}
.scb-heading-btn, .scb-heading-label {
  appearance: none;
  border: 0;
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  font: inherit;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: .02em;
  display: flex;
  align-items: center;
  gap: 4px;
  height: 28px;
  min-width: 0;
  padding: 0 4px;
  border-radius: 6px;
  flex: 1;
  text-align: left;
}
.scb-heading-btn { cursor: pointer; }
.scb-heading-btn:hover { color: var(--dsw-alias-label-primary); background: var(--dsw-alias-bg-layer-2); }
.scb-heading-btn[aria-expanded="true"] .scb-chevron { transform: rotate(90deg); }
.scb-heading-label { cursor: default; }
.scb-header-actions { display: flex; align-items: center; gap: 0; flex: none; }
.scb-header-count {
  margin-left: 2px;
  font-size: 11px;
  font-weight: 500;
  color: var(--dsw-alias-label-secondary);
  font-variant-numeric: tabular-nums;
}
.scb-icon-btn, .scb-action-btn, .scb-rail-btn {
  appearance: none;
  border: 0;
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  border-radius: 6px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  padding: 0;
  flex: none;
}
.scb-icon-btn { width: 26px; height: 26px; }
.scb-action-btn { width: 24px; height: 24px; }
.scb-icon-btn:hover, .scb-action-btn:hover { background: var(--dsw-alias-bg-layer-2); color: var(--dsw-alias-label-primary); }
.scb-icon-btn:disabled { opacity: .45; cursor: default; }
.scb-icon-btn:focus-visible, .scb-action-btn:focus-visible, .scb-rail-btn:focus-visible, .scb-row:focus-visible,
.scb-session:focus-visible, .scb-heading-btn:focus-visible, .scb-btn:focus-visible, .scb-archived-toggle:focus-visible {
  outline: 2px solid var(--dsw-alias-brand-primary);
  outline-offset: -2px;
}
.scb-row {
  display: flex;
  align-items: center;
  gap: 5px;
  min-height: var(--scb-row-height);
  padding: 0 4px;
  border-radius: 6px;
  cursor: pointer;
  user-select: none;
  position: relative;
  min-width: 0;
}
.scb-row:hover, .scb-session:hover { background: var(--dsw-alias-bg-layer-2); }
.scb-row[aria-expanded="true"] > .scb-chevron { transform: rotate(90deg); }
.scb-chevron {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 14px;
  height: 18px;
  flex: none;
  color: var(--dsw-alias-label-secondary);
  transition: transform .12s ease;
}
.scb-row-icon { display: inline-flex; align-items: center; color: var(--dsw-alias-label-secondary); flex: none; }
.scb-label { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.scb-count {
  flex: none;
  font-size: 11px;
  color: var(--dsw-alias-label-secondary);
  background: var(--dsw-alias-bg-layer-2);
  border-radius: 999px;
  padding: 1px 6px;
  line-height: 1.6;
  font-variant-numeric: tabular-nums;
}
.scb-row-actions, .scb-session-actions { display: none; align-items: center; gap: 0; flex: none; }
.scb-row:hover > .scb-row-actions, .scb-row:focus-within > .scb-row-actions,
.scb-session:hover > .scb-session-actions, .scb-session:focus-within > .scb-session-actions { display: flex; }
.scb-row:hover > .scb-count, .scb-row:focus-within > .scb-count { display: none; }
.scb-session {
  display: flex;
  align-items: center;
  gap: 5px;
  min-height: 28px;
  padding: 0 4px 0 6px;
  border-radius: 6px;
  cursor: pointer;
  color: var(--dsw-alias-label-primary);
  font-size: 13px;
  min-width: 0;
}
.scb-session.is-active { background: var(--dsw-alias-bg-layer-2); font-weight: 500; }
.scb-session.is-archived { color: var(--dsw-alias-label-secondary); opacity: .72; cursor: default; }
.scb-session-title { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.scb-session-ws {
  flex: none;
  max-width: 80px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 11px;
  color: var(--dsw-alias-label-secondary);
}
.scb-session-actions { margin-left: 1px; }
.scb-session:hover .scb-session-ws, .scb-session:focus-within .scb-session-ws { display: none; }
.scb-empty {
  padding: 4px 8px 8px 24px;
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  line-height: 1.5;
}
.scb-empty-title { color: var(--dsw-alias-label-primary); margin-bottom: 2px; }
.scb-empty-hint { color: var(--dsw-alias-label-secondary); }
.scb-notice {
  margin: 2px 4px 6px;
  padding: 5px 8px;
  border-radius: 6px;
  font-size: 12px;
  line-height: 1.45;
  color: var(--dsw-alias-state-error-primary);
  background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 10%, transparent);
}
.scb-editor { display: flex; align-items: center; gap: 3px; min-height: 32px; padding: 0 4px; min-width: 0; }
.scb-input {
  flex: 1;
  min-width: 0;
  width: 100%;
  height: 28px;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 6px;
  background: var(--dsw-alias-bg-base);
  color: var(--dsw-alias-label-primary);
  font: inherit;
  padding: 0 8px;
  outline: none;
}
.scb-input::placeholder { color: var(--dsw-alias-label-secondary); opacity: .85; }
.scb-input:focus { border-color: var(--dsw-alias-brand-primary); }
.scb-search-header { gap: 4px; }
.scb-search-icon { display: inline-flex; color: var(--dsw-alias-label-secondary); flex: none; }
.scb-input.scb-search-input { height: 28px; }
.scb-archived-toggle {
  appearance: none;
  border: 0;
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  font: inherit;
  font-size: 12px;
  text-align: left;
  padding: 6px 8px 0;
  cursor: pointer;
  align-self: flex-start;
}
.scb-archived-toggle:hover { color: var(--dsw-alias-label-primary); }
.scb-rail { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 4px 0; }
.scb-rail-btn { width: 36px; height: 36px; border-radius: 8px; }
.scb-rail-btn:hover { background: var(--dsw-alias-bg-layer-2); color: var(--dsw-alias-label-primary); }
.scb-dialog {
  padding: 0;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 12px;
  background: var(--dsw-alias-bg-overlay);
  color: var(--dsw-alias-label-primary);
  width: min(420px, calc(100vw - 32px));
  max-height: min(640px, calc(100vh - 48px));
  box-shadow: 0 20px 60px color-mix(in srgb, var(--dsw-alias-label-primary) 22%, transparent);
  overflow: hidden;
  font-family: inherit;
  font-size: 13px;
  line-height: 1.45;
}
.scb-dialog[open] { display: flex; flex-direction: column; }
.scb-dialog::backdrop { background: color-mix(in srgb, var(--dsw-alias-label-primary) 30%, transparent); }
.scb-dialog-sm { width: min(360px, calc(100vw - 32px)); }
.scb-dialog-header { padding: 16px 18px 8px; flex: none; }
.scb-dialog-title { margin: 0; font-size: 16px; font-weight: 600; line-height: 1.35; }
.scb-dialog-sub { margin: 6px 0 0; font-size: 12px; color: var(--dsw-alias-label-secondary); line-height: 1.5; }
.scb-dialog-body { padding: 6px 18px 12px; overflow-y: auto; min-height: 0; }
.scb-dialog-footer {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  padding: 12px 18px 16px;
  border-top: 1px solid var(--dsw-alias-border-l1);
  flex: none;
}
.scb-btn {
  appearance: none;
  font: inherit;
  font-size: 13px;
  height: 30px;
  padding: 0 12px;
  border-radius: 7px;
  border: 1px solid var(--dsw-alias-border-l2);
  background: transparent;
  color: var(--dsw-alias-label-primary);
  cursor: pointer;
  white-space: nowrap;
}
.scb-btn:hover { background: var(--dsw-alias-bg-layer-2); }
.scb-btn-primary { background: var(--dsw-alias-brand-primary); border-color: var(--dsw-alias-brand-primary); color: var(--dsw-alias-bg-base); }
.scb-btn-primary:hover { background: var(--dsw-alias-brand-primary); filter: brightness(1.06); }
.scb-btn-danger { color: var(--dsw-alias-state-error-primary); border-color: color-mix(in srgb, var(--dsw-alias-state-error-primary) 45%, transparent); }
.scb-check-list { display: flex; flex-direction: column; gap: 1px; margin: 0; padding: 0; list-style: none; }
.scb-check-row { display: flex; align-items: center; gap: 8px; min-height: 30px; padding: 3px 6px; border-radius: 6px; cursor: pointer; min-width: 0; }
.scb-check-row:hover { background: var(--dsw-alias-bg-layer-2); }
.scb-check-row input { width: 15px; height: 15px; margin: 0; accent-color: var(--dsw-alias-brand-primary); flex: none; }
.scb-check-name { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.scb-picker-add { display: flex; gap: 8px; margin-top: 12px; padding-top: 12px; border-top: 1px solid var(--dsw-alias-border-l1); }
.scb-picker-add .scb-input { flex: 1; }
.scb-confirm-text { margin: 0; font-size: 13px; line-height: 1.65; }
.scb-check-empty { margin: 0 0 10px; color: var(--dsw-alias-label-secondary); font-size: 12px; line-height: 1.55; }
@media (hover: none) {
  .scb-row > .scb-row-actions, .scb-session > .scb-session-actions { display: flex; }
  .scb-row > .scb-count, .scb-session-ws { display: none; }
}
@media (pointer: coarse) {
  .scb-input, .scb-btn { font-size: 16px; }
}
@media (prefers-reduced-motion: reduce) {
  .scb-chevron { transition: none; }
}
`;

    function defaultState() {
      return { version: 1, categories: [], assignments: {}, expanded: {} };
    }

    function normalizeState(raw) {
      if (raw === null || typeof raw !== 'object' || Array.isArray(raw)) return defaultState();
      const source = raw;
      const seen = new Set();
      const categories = [];
      if (Array.isArray(source.categories)) {
        for (const item of source.categories) {
          if (item === null || typeof item !== 'object') continue;
          if (typeof item.id !== 'string' || item.id === '' || seen.has(item.id)) continue;
          if (typeof item.name !== 'string' || item.name.trim() === '') continue;
          seen.add(item.id);
          categories.push({
            id: item.id,
            name: item.name.trim().slice(0, 120),
            parentId: typeof item.parentId === 'string' ? item.parentId : null,
          });
        }
      }
      const byId = new Map(categories.map(category => [category.id, category]));
      for (const category of categories) {
        if (category.parentId !== null && !byId.has(category.parentId)) category.parentId = null;
        if (category.parentId === category.id) category.parentId = null;
      }
      for (const category of categories) {
        let current = category;
        const visited = new Set([category.id]);
        while (current.parentId !== null) {
          if (visited.has(current.parentId)) {
            category.parentId = null;
            break;
          }
          visited.add(current.parentId);
          const parent = byId.get(current.parentId);
          if (parent === undefined) break;
          current = parent;
        }
      }
      const assignments = {};
      if (source.assignments !== null && typeof source.assignments === 'object' && !Array.isArray(source.assignments)) {
        for (const [sessionId, rawIds] of Object.entries(source.assignments)) {
          if (!Array.isArray(rawIds)) continue;
          const ids = [...new Set(rawIds.filter(id => typeof id === 'string' && byId.has(id)))];
          if (ids.length > 0) assignments[sessionId] = ids;
        }
      }
      const expanded = {};
      if (source.expanded !== null && typeof source.expanded === 'object' && !Array.isArray(source.expanded)) {
        for (const [id, value] of Object.entries(source.expanded)) {
          if (byId.has(id) && typeof value === 'boolean') expanded[id] = value;
        }
      }
      return { version: 1, categories, assignments, expanded };
    }

    function loadState() {
      try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        return raw === null ? defaultState() : normalizeState(JSON.parse(raw));
      } catch {
        return defaultState();
      }
    }

    function newCategoryId() {
      return `c_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
    }

    function collectDescendants(categories, rootId) {
      const result = new Set();
      const stack = [rootId];
      while (stack.length > 0) {
        const id = stack.pop();
        if (result.has(id)) continue;
        result.add(id);
        for (const category of categories) {
          if (category.parentId === id) stack.push(category.id);
        }
      }
      return result;
    }

    function summaryId(summary) {
      return summary?.sessionId ?? summary?.id;
    }

    function currentSessionId(list) {
      if (list === null || typeof list !== 'object') return undefined;
      for (const id of Array.isArray(list.ids) ? list.ids : Object.keys(list.byId ?? {})) {
        const row = list.byId?.[id];
        if (row !== undefined && (row.retainedBy?.mainView ?? 0) > 0) return summaryId(row) ?? id;
      }
      return undefined;
    }

    function basename(path) {
      if (typeof path !== 'string') return '';
      const trimmed = path.replace(/[\\/]+$/, '');
      const parts = trimmed.split(/[\\/]/);
      return parts[parts.length - 1] ?? '';
    }

    function createPickerStore() {
      let current = null;
      const listeners = new Set();
      const emit = () => { for (const listener of [...listeners]) listener(); };
      return {
        getSnapshot: () => current,
        subscribe: (listener) => {
          listeners.add(listener);
          return () => { listeners.delete(listener); };
        },
        open: (sessionId) => {
          if (current === sessionId) return;
          current = sessionId;
          emit();
        },
        close: () => {
          if (current === null) return;
          current = null;
          emit();
        },
      };
    }

    function IconBase({ size = 14, strokeWidth = 1.4, children }) {
      return e('svg', {
        viewBox: '0 0 16 16', width: size, height: size, fill: 'none', stroke: 'currentColor',
        strokeWidth, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': 'true', focusable: 'false',
      }, children);
    }
    function ChevronIcon({ size = 12 }) {
      return e(IconBase, { size }, e('path', { d: 'M6 3.5 10.5 8 6 12.5' }));
    }
    function PlusIcon({ size = 14 }) {
      return e(IconBase, { size }, e('path', { d: 'M8 3.5v9M3.5 8h9' }));
    }
    function CloseIcon({ size = 13 }) {
      return e(IconBase, { size }, e('path', { d: 'M4 4l8 8M12 4l-8 8' }));
    }
    function CheckIcon({ size = 13 }) {
      return e(IconBase, { size }, e('path', { d: 'M3.5 8.5 6.5 11.5 12.5 4.8' }));
    }
    function SearchIcon({ size = 14 }) {
      return e(IconBase, { size }, e(Fragment, null,
        e('circle', { cx: 7, cy: 7, r: 4 }),
        e('path', { d: 'M10 10l3.5 3.5' }),
      ));
    }
    function TagIcon({ size = 14 }) {
      return e(IconBase, { size }, e(Fragment, null,
        e('path', { d: 'M2.5 2.5h5.2l5.8 5.8-5.2 5.2-5.8-5.8z' }),
        e('circle', { cx: 5.4, cy: 5.4, r: 0.9, fill: 'currentColor', stroke: 'none' }),
      ));
    }
    function FolderIcon({ size = 14, open = false }) {
      return e(IconBase, { size }, open
        ? e('path', { d: 'M2 4.7c0-.5.4-.9.9-.9h3l1.2 1.4h5.8c.5 0 .9.4.9.9v.7H3.3L2 13.2V4.7zM2.2 13l1.4-5.4h10.2L12.4 13H2.2z' })
        : e('path', { d: 'M2 4.5c0-.6.4-1 1-1h3l1.3 1.5H13c.6 0 1 .4 1 1V12c0 .6-.4 1-1 1H3c-.6 0-1-.4-1-1V4.5z' }));
    }
    function EditIcon({ size = 13 }) {
      return e(IconBase, { size }, e(Fragment, null,
        e('path', { d: 'M3 13l.6-2.8L10.8 3 13 5.2l-7.2 7.2L3 13z' }),
        e('path', { d: 'M9.6 4.2 11.8 6.4' }),
      ));
    }
    function TrashIcon({ size = 13 }) {
      return e(IconBase, { size }, e(Fragment, null,
        e('path', { d: 'M3 5h10' }),
        e('path', { d: 'M6 5V3.5h4V5M5 5l.5 8h5L11 5' }),
      ));
    }
    function MoreIcon({ size = 14 }) {
      return e('svg', { viewBox: '0 0 16 16', width: size, height: size, fill: 'currentColor', 'aria-hidden': 'true', focusable: 'false' },
        e('circle', { cx: 3.5, cy: 8, r: 1.1 }),
        e('circle', { cx: 8, cy: 8, r: 1.1 }),
        e('circle', { cx: 12.5, cy: 8, r: 1.1 }),
      );
    }

    function Dialog({ open, onClose, small = false, children }) {
      const ref = useRef(null);
      useEffect(() => {
        const dialog = ref.current;
        if (dialog === null) return;
        if (open) {
          if (!dialog.open) dialog.showModal();
        } else if (dialog.open) {
          dialog.close();
        }
      }, [open]);
      return e('dialog', {
        ref,
        className: `scb-dialog${small ? ' scb-dialog-sm' : ''}`,
        onCancel: (event) => { event.preventDefault(); onClose(); },
        onClick: (event) => { if (event.target === event.currentTarget) onClose(); },
      }, children);
    }

    function SidebarCategoriesBrowser(props) {
      const { t, wide } = props;
      const list = props.useSessions(state => state) ?? { ids: [], byId: {}, projectionsBySession: {} };
      const workspaces = props.useWorkspaces(state => state.items) ?? [];
      const archivedIds = props.useWorkspaces(state => state.archivedSessionIds) ?? [];
      const pinnedIds = props.useWorkspaces(state => state.pinnedSessionIds) ?? [];
      const [state, setState] = useState(loadState);
      const [sectionOpen, setSectionOpen] = useState(true);
      const [wsExpanded, setWsExpanded] = useState({});
      const [searchOpen, setSearchOpen] = useState(false);
      const [query, setQuery] = useState('');
      const [showArchived, setShowArchived] = useState(false);
      const [editing, setEditing] = useState(null);
      const [confirmDelete, setConfirmDelete] = useState(null);
      const [pickerNewName, setPickerNewName] = useState('');
      const [busyWorkspace, setBusyWorkspace] = useState(false);
      const [notice, setNotice] = useState(null);

      const pickerSessionId = useSyncExternalStore(
        props.pickerStore.subscribe, props.pickerStore.getSnapshot, props.pickerStore.getSnapshot,
      );
      const archivedSet = useMemo(() => new Set(archivedIds), [archivedIds]);
      const pinnedRank = useMemo(() => new Map(pinnedIds.map((id, index) => [id, index])), [pinnedIds]);
      const currentId = useMemo(() => currentSessionId(list), [list]);

      useEffect(() => {
        try {
          window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        } catch {
          // Storage can be unavailable in restricted browser contexts; the tree still works in memory.
        }
      }, [state]);

      useEffect(() => {
        setPickerNewName('');
      }, [pickerSessionId]);

      const titleOf = useCallback((summary, fallbackId) => {
        if (summary === undefined || summary === null) return fallbackId ?? '';
        const projected = summary.projections?.values?.title
          ?? list.projectionsBySession?.[fallbackId ?? summaryId(summary)]?.values?.title;
        const candidates = [summary.title, summary.displayTitle, projected];
        for (const candidate of candidates) {
          if (typeof candidate === 'string' && candidate.trim() !== '') return candidate.trim();
        }
        return summary.blank ? t('session.new') : t('session.untitled');
      }, [list, t]);

      const sortRows = useCallback((a, b) => {
        const ar = pinnedRank.has(a.id) ? pinnedRank.get(a.id) : Number.POSITIVE_INFINITY;
        const br = pinnedRank.has(b.id) ? pinnedRank.get(b.id) : Number.POSITIVE_INFINITY;
        if (ar !== br) return ar - br;
        if (b.updatedAt !== a.updatedAt) return b.updatedAt - a.updatedAt;
        return a.id < b.id ? -1 : a.id > b.id ? 1 : 0;
      }, [pinnedRank]);

      const browser = useMemo(() => {
        const rowsById = new Map();
        const groups = [];
        const accounted = new Set();

        const rowFor = (fallbackId, workspaceId, workspaceTitle) => {
          const summary = list.byId?.[fallbackId];
          if (summary === undefined) return null;
          if (summary.origin === 'subagent' || summary.origin === 'side') return null;
          const id = summaryId(summary) ?? fallbackId;
          if (summary.blank === true && id !== currentId) return null;
          const archived = archivedSet.has(id);
          if (archived && !showArchived) return null;
          return {
            id,
            title: titleOf(summary, id),
            blank: summary.blank === true,
            archived,
            running: summary.running === true,
            updatedAt: typeof summary.updatedAt === 'number' ? summary.updatedAt : 0,
            workspaceId: workspaceId ?? null,
            workspaceTitle: workspaceTitle ?? t('workspaces.ungrouped'),
          };
        };

        for (const workspace of workspaces) {
          const label = typeof workspace.title === 'string' && workspace.title.trim() !== ''
            ? workspace.title
            : (basename(workspace.path) || t('workspaces.title'));
          const rows = [];
          for (const id of workspace.sessionIds) {
            accounted.add(id);
            const row = rowFor(id, workspace.workspaceId, label);
            if (row !== null && !rowsById.has(row.id)) {
              rowsById.set(row.id, row);
              rows.push(row);
            }
          }
          rows.sort(sortRows);
          groups.push({
            key: workspace.workspaceId,
            workspaceId: workspace.workspaceId,
            path: workspace.path,
            title: label,
            rows,
          });
        }

        const strayRows = [];
        for (const id of list.ids ?? []) {
          if (accounted.has(id)) continue;
          const row = rowFor(id, null, t('workspaces.ungrouped'));
          if (row !== null) {
            rowsById.set(row.id, row);
            strayRows.push(row);
          }
        }
        strayRows.sort(sortRows);
        if (strayRows.length > 0) {
          groups.push({
            key: '__ungrouped__',
            workspaceId: null,
            path: '',
            title: t('workspaces.ungrouped'),
            rows: strayRows,
          });
        }
        return { groups, rowsById };
      }, [workspaces, list, archivedSet, pinnedRank, currentId, showArchived, titleOf, sortRows, t]);

      const categoryIndex = useMemo(() => {
        const byId = new Map();
        const children = new Map();
        for (const category of state.categories) byId.set(category.id, category);
        for (const category of state.categories) {
          const parent = category.parentId !== null && byId.has(category.parentId) ? category.parentId : null;
          let siblings = children.get(parent);
          if (siblings === undefined) {
            siblings = [];
            children.set(parent, siblings);
          }
          siblings.push(category);
        }
        return { byId, children };
      }, [state.categories]);

      const rowsByCategory = useMemo(() => {
        const result = new Map();
        for (const [sessionId, categoryIds] of Object.entries(state.assignments)) {
          const row = browser.rowsById.get(sessionId);
          if (row === undefined) continue;
          for (const categoryId of categoryIds) {
            if (!categoryIndex.byId.has(categoryId)) continue;
            let rows = result.get(categoryId);
            if (rows === undefined) {
              rows = [];
              result.set(categoryId, rows);
            }
            rows.push(row);
          }
        }
        for (const rows of result.values()) rows.sort(sortRows);
        return result;
      }, [state.assignments, browser.rowsById, categoryIndex, sortRows]);

      const archivedCount = useMemo(() => {
        let count = 0;
        for (const id of list.ids ?? []) {
          if (!archivedSet.has(id)) continue;
          const summary = list.byId?.[id];
          if (summary === undefined || summary.origin === 'subagent' || summary.origin === 'side') continue;
          const sid = summaryId(summary) ?? id;
          if (summary.blank === true && sid !== currentId) continue;
          count += 1;
        }
        return count;
      }, [list, archivedSet, currentId]);

      const searchResults = useMemo(() => {
        const needle = query.trim().toLowerCase();
        if (needle === '') return null;
        const results = [];
        for (const group of browser.groups) {
          for (const row of group.rows) {
            if (row.title.toLowerCase().includes(needle) || group.title.toLowerCase().includes(needle)) {
              results.push({ ...row, workspaceTitle: group.title });
            }
          }
        }
        results.sort(sortRows);
        return results;
      }, [query, browser.groups, sortRows]);

      const pickerTitle = pickerSessionId === null ? '' : titleOf(list.byId?.[pickerSessionId], pickerSessionId);
      const pickerAssigned = pickerSessionId === null ? [] : (state.assignments[pickerSessionId] ?? []);

      const setCategoryExpanded = (categoryId, expanded) => {
        setState(prev => ({ ...prev, expanded: { ...prev.expanded, [categoryId]: expanded } }));
      };

      const toggleCategoryExpanded = (categoryId, depth) => {
        setState(prev => ({
          ...prev,
          expanded: {
            ...prev.expanded,
            [categoryId]: !(prev.expanded[categoryId] ?? depth === 0),
          },
        }));
      };

      const beginAdd = (parentId) => {
        setSectionOpen(true);
        setEditing({ type: 'add', parentId, name: '' });
        if (parentId !== null) setCategoryExpanded(parentId, true);
      };

      const beginRename = (category) => {
        setEditing({ type: 'rename', id: category.id, name: category.name });
      };

      const commitEditing = () => {
        if (editing === null) return;
        const name = editing.name.trim();
        if (name === '') {
          setEditing(null);
          return;
        }
        if (editing.type === 'rename') {
          setState(prev => ({
            ...prev,
            categories: prev.categories.map(category => category.id === editing.id ? { ...category, name } : category),
          }));
        } else {
          const id = newCategoryId();
          setState(prev => ({
            ...prev,
            categories: [...prev.categories, { id, name, parentId: editing.parentId }],
            expanded: editing.parentId === null ? prev.expanded : { ...prev.expanded, [editing.parentId]: true },
          }));
          setCategoryExpanded(id, true);
        }
        setEditing(null);
      };

      const askDelete = (category) => {
        const descendants = collectDescendants(state.categories, category.id);
        setConfirmDelete({ id: category.id, name: category.name, nestedCount: Math.max(0, descendants.size - 1) });
      };

      const deleteConfirmed = () => {
        if (confirmDelete === null) return;
        const target = confirmDelete;
        setConfirmDelete(null);
        setEditing(null);
        setState(prev => {
          const removed = collectDescendants(prev.categories, target.id);
          const categories = prev.categories.filter(category => !removed.has(category.id));
          const assignments = {};
          for (const [sessionId, categoryIds] of Object.entries(prev.assignments)) {
            const kept = categoryIds.filter(categoryId => !removed.has(categoryId));
            if (kept.length > 0) assignments[sessionId] = kept;
          }
          const expanded = Object.fromEntries(
            Object.entries(prev.expanded).filter(([categoryId]) => !removed.has(categoryId)),
          );
          return { ...prev, categories, assignments, expanded };
        });
      };

      const toggleAssignment = (sessionId, categoryId) => {
        setState(prev => {
          const current = prev.assignments[sessionId] ?? [];
          const next = current.includes(categoryId)
            ? current.filter(id => id !== categoryId)
            : [...current, categoryId];
          const assignments = { ...prev.assignments };
          if (next.length === 0) delete assignments[sessionId];
          else assignments[sessionId] = next;
          return { ...prev, assignments };
        });
      };

      const toggleFromPicker = (categoryId) => {
        if (pickerSessionId === null) return;
        const adding = !pickerAssigned.includes(categoryId);
        if (adding) {
          setSectionOpen(true);
          setCategoryExpanded(categoryId, true);
        }
        toggleAssignment(pickerSessionId, categoryId);
      };

      const createCategoryFromPicker = () => {
        const name = pickerNewName.trim();
        if (name === '') return;
        const id = newCategoryId();
        setState(prev => {
          const categories = [...prev.categories, { id, name, parentId: null }];
          const assignments = { ...prev.assignments };
          if (pickerSessionId !== null) {
            const current = assignments[pickerSessionId] ?? [];
            if (!current.includes(id)) assignments[pickerSessionId] = [...current, id];
          }
          return { ...prev, categories, assignments, expanded: { ...prev.expanded, [id]: true } };
        });
        setSectionOpen(true);
        setPickerNewName('');
      };

      const closePicker = () => props.pickerStore.close();

      const openSession = (row) => {
        if (row.archived) return;
        props.openSession(row.id);
      };

      const openSessionMenu = (event, row) => {
        event.preventDefault();
        event.stopPropagation();
        const rect = event.currentTarget.getBoundingClientRect();
        props.openContextMenu(
          { kind: 'session', value: { sessionId: row.id, displayTitle: row.title } },
          { x: rect.right, y: rect.bottom },
        );
      };

      const openWorkspaceMenu = (event, group) => {
        if (group.workspaceId === null) return;
        event.preventDefault();
        event.stopPropagation();
        const rect = event.currentTarget.getBoundingClientRect();
        props.openContextMenu(
          { kind: 'workspace', value: { workspaceId: group.workspaceId, path: group.path, displayTitle: group.title } },
          { x: rect.right, y: rect.bottom },
        );
      };

      const handleAddWorkspace = async () => {
        if (busyWorkspace) return;
        setBusyWorkspace(true);
        setNotice(null);
        try {
          const path = await props.pickDirectory();
          if (path === null || path === undefined || path === '') return;
          const workspace = await props.createWorkspace(path);
          if (workspace?.workspaceId !== undefined) props.startSession(workspace.workspaceId);
        } catch {
          setNotice(t('error.addWorkspace'));
        } finally {
          setBusyWorkspace(false);
        }
      };

      const toggleWorkspaceExpanded = (key) => {
        setWsExpanded(prev => ({ ...prev, [key]: prev[key] === false }));
      };

      const renderEditor = (depth, key) => e('div', {
        key, className: 'scb-editor', style: { paddingLeft: `${4 + depth * 14}px` },
      },
      e('input', {
        className: 'scb-input',
        autoFocus: true,
        value: editing?.name ?? '',
        placeholder: t('categories.namePlaceholder'),
        'aria-label': t('categories.namePlaceholder'),
        onChange: (event) => setEditing(prev => prev === null ? prev : { ...prev, name: event.target.value }),
        onKeyDown: (event) => {
          if (event.key === 'Enter') {
            event.preventDefault();
            commitEditing();
          } else if (event.key === 'Escape') {
            event.preventDefault();
            setEditing(null);
          }
        },
      }),
      e('button', {
        type: 'button', className: 'scb-icon-btn', title: t('categories.save'), 'aria-label': t('categories.save'),
        onClick: commitEditing,
      }, e(CheckIcon)),
      e('button', {
        type: 'button', className: 'scb-icon-btn', title: t('categories.cancel'), 'aria-label': t('categories.cancel'),
        onClick: () => setEditing(null),
      }, e(CloseIcon)));

      const renderSessionRow = (row, depth, options = {}) => e('div', {
        key: `${options.keyPrefix ?? 'session'}:${row.id}`,
        className: `scb-session${row.id === currentId ? ' is-active' : ''}${row.archived ? ' is-archived' : ''}`,
        role: 'treeitem',
        tabIndex: 0,
        style: { paddingLeft: `${6 + depth * 14 + (options.extraIndent ?? 0)}px` },
        'aria-current': row.id === currentId ? 'true' : undefined,
        'aria-disabled': row.archived ? 'true' : undefined,
        title: row.archived ? `${row.title} · ${t('workspace.archiveBadge')}` : row.title,
        onClick: () => openSession(row),
        onKeyDown: (event) => {
          if (event.target !== event.currentTarget) return;
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            openSession(row);
          }
        },
        onContextMenu: (event) => {
          event.preventDefault();
          event.stopPropagation();
          props.openContextMenu(
            { kind: 'session', value: { sessionId: row.id, displayTitle: row.title } },
            { x: event.clientX, y: event.clientY },
          );
        },
      },
      e('span', { className: 'scb-session-title' }, row.title),
      options.showWorkspace === true ? e('span', { className: 'scb-session-ws' }, row.workspaceTitle) : null,
      e('span', { className: 'scb-session-actions' },
        e('button', {
          type: 'button', className: 'scb-action-btn', title: t('session.classify'),
          'aria-label': t('session.classifyAria', { title: row.title }),
          onClick: (event) => { event.stopPropagation(); props.pickerStore.open(row.id); },
        }, e(TagIcon, { size: 13 })),
        e('button', {
          type: 'button', className: 'scb-action-btn', title: t('session.menu'),
          'aria-label': t('session.menuAria', { title: row.title }),
          onClick: (event) => openSessionMenu(event, row),
        }, e(MoreIcon, { size: 14 })),
      ));

      const renderCategory = (category, depth) => {
        const isRenaming = editing?.type === 'rename' && editing.id === category.id;
        const expanded = state.expanded[category.id] ?? depth === 0;
        const children = categoryIndex.children.get(category.id) ?? [];
        const sessions = rowsByCategory.get(category.id) ?? [];
        const addingChild = editing?.type === 'add' && editing.parentId === category.id;

        if (isRenaming) {
          return e(Fragment, { key: category.id }, renderEditor(depth, `editor-rename-${category.id}`));
        }

        const row = e('div', {
          key: `category-row-${category.id}`,
          className: 'scb-row scb-cat-row',
          role: 'treeitem',
          tabIndex: 0,
          'aria-expanded': expanded,
          style: { paddingLeft: `${4 + depth * 14}px` },
          title: category.name,
          onClick: () => toggleCategoryExpanded(category.id, depth),
          onKeyDown: (event) => {
            if (event.target !== event.currentTarget) return;
            if (event.key === 'Enter' || event.key === ' ' || event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
              event.preventDefault();
              if (event.key === 'ArrowRight') setCategoryExpanded(category.id, true);
              else if (event.key === 'ArrowLeft') setCategoryExpanded(category.id, false);
              else toggleCategoryExpanded(category.id, depth);
            }
          },
        },
        e('span', { className: 'scb-chevron' }, e(ChevronIcon)),
        e('span', { className: 'scb-row-icon' }, e(TagIcon, { size: 13 })),
        e('span', { className: 'scb-label' }, category.name),
        e('span', { className: 'scb-count' }, String(sessions.length)),
        e('span', { className: 'scb-row-actions' },
          e('button', {
            type: 'button', className: 'scb-action-btn', title: t('categories.addChild'),
            'aria-label': `${t('categories.addChild')}: ${category.name}`,
            onClick: (event) => { event.stopPropagation(); beginAdd(category.id); },
          }, e(PlusIcon, { size: 13 })),
          e('button', {
            type: 'button', className: 'scb-action-btn', title: t('categories.rename'),
            'aria-label': `${t('categories.rename')}: ${category.name}`,
            onClick: (event) => { event.stopPropagation(); beginRename(category); },
          }, e(EditIcon)),
          e('button', {
            type: 'button', className: 'scb-action-btn', title: t('categories.delete'),
            'aria-label': `${t('categories.delete')}: ${category.name}`,
            onClick: (event) => { event.stopPropagation(); askDelete(category); },
          }, e(TrashIcon)),
        ));

        if (!expanded) return e(Fragment, { key: category.id }, row);

        const content = [];
        if (addingChild) content.push(renderEditor(depth + 1, `editor-add-${category.id}`));
        for (const child of children) content.push(renderCategory(child, depth + 1));
        if (children.length === 0 && sessions.length === 0 && !addingChild) {
          content.push(e('div', {
            key: `category-empty-${category.id}`,
            className: 'scb-empty',
            style: { paddingLeft: `${24 + depth * 14}px` },
          }, t('categories.emptyCategoryHint')));
        }
        for (const session of sessions) {
          content.push(renderSessionRow(session, depth + 1, {
            keyPrefix: `cat-${category.id}`, extraIndent: 12,
          }));
        }
        return e(Fragment, { key: category.id }, row, content);
      };

      const renderWorkspaceGroup = (group) => {
        const expanded = wsExpanded[group.key] !== false;
        const menuTarget = group.workspaceId === null
          ? null
          : { kind: 'workspace', value: { workspaceId: group.workspaceId, path: group.path, displayTitle: group.title } };
        const row = e('div', {
          key: `workspace-${group.key}`,
          className: 'scb-row scb-ws-row',
          role: 'treeitem',
          tabIndex: 0,
          'aria-expanded': expanded,
          style: { paddingLeft: '4px' },
          title: group.title,
          onClick: () => toggleWorkspaceExpanded(group.key),
          onKeyDown: (event) => {
            if (event.target !== event.currentTarget) return;
            if (event.key === 'Enter' || event.key === ' ') {
              event.preventDefault();
              toggleWorkspaceExpanded(group.key);
            }
          },
          onContextMenu: group.workspaceId === null ? undefined : (event) => {
            event.preventDefault();
            event.stopPropagation();
            props.openContextMenu(
              { kind: 'workspace', value: { workspaceId: group.workspaceId, path: group.path, displayTitle: group.title } },
              { x: event.clientX, y: event.clientY },
            );
          },
        },
        e('span', { className: 'scb-chevron' }, e(ChevronIcon)),
        e('span', { className: 'scb-row-icon' }, e(FolderIcon, { open: expanded, size: 14 })),
        e('span', { className: 'scb-label' }, group.title),
        e('span', { className: 'scb-row-actions' },
          group.workspaceId === null ? null : e('button', {
            type: 'button', className: 'scb-action-btn',
            title: t('workspaces.newSession', { name: group.title }),
            'aria-label': t('workspaces.newSession', { name: group.title }),
            onClick: (event) => { event.stopPropagation(); props.startSession(group.workspaceId); },
          }, e(PlusIcon, { size: 13 })),
          menuTarget === null ? null : e('button', {
            type: 'button', className: 'scb-action-btn', title: t('session.menu'),
            'aria-label': t('workspace.menuAria', { name: group.title }),
            onClick: (event) => openWorkspaceMenu(event, group),
          }, e(MoreIcon, { size: 14 })),
        ));

        if (!expanded) return e(Fragment, { key: group.key }, row);
        const itemKeyPrefix = `ws-${group.key}`;
        return e(Fragment, { key: group.key },
          row,
          e('div', { role: 'group' },
            group.rows.length === 0
              ? e('div', { className: 'scb-empty', style: { paddingLeft: '32px' } }, t('workspaces.empty'))
              : group.rows.map(session => renderSessionRow(session, 1, { keyPrefix: itemKeyPrefix })),
          ));
      };

      const rootCategories = categoryIndex.children.get(null) ?? [];
      const addingRoot = editing?.type === 'add' && editing.parentId === null;
      const categoriesContent = [];
      if (addingRoot) categoriesContent.push(renderEditor(0, 'editor-add-root'));
      if (rootCategories.length === 0 && !addingRoot) {
        categoriesContent.push(e('div', { key: 'categories-empty', className: 'scb-empty' },
          e('div', { className: 'scb-empty-title' }, t('categories.empty')),
          e('div', { className: 'scb-empty-hint' }, t('categories.emptyHint'))));
      }
      for (const category of rootCategories) categoriesContent.push(renderCategory(category, 0));

      const categoriesSection = e('section', { className: 'scb-section', 'aria-label': t('categories.title') },
        e('div', { className: 'scb-header' },
          e('button', {
            type: 'button', className: 'scb-heading-btn', 'aria-expanded': sectionOpen,
            onClick: () => setSectionOpen(open => !open),
          },
          e('span', { className: 'scb-chevron' }, e(ChevronIcon)),
          e('span', null, t('categories.title')),
          e('span', { className: 'scb-header-count' }, String(state.categories.length))),
          e('div', { className: 'scb-header-actions' },
            e('button', {
              type: 'button', className: 'scb-icon-btn', title: t('categories.add'), 'aria-label': t('categories.add'),
              onClick: () => beginAdd(null),
            }, e(PlusIcon, { size: 15 })),
          ),
        ),
        sectionOpen ? e('div', { role: 'tree', 'aria-label': t('categories.title') }, categoriesContent) : null,
      );

      const searchHeader = searchOpen
        ? e('div', { className: 'scb-header scb-search-header' },
          e('span', { className: 'scb-search-icon' }, e(SearchIcon, { size: 13 })),
          e('input', {
            className: 'scb-input scb-search-input', autoFocus: true, value: query,
            placeholder: t('search.placeholder'), 'aria-label': t('search.placeholder'),
            onChange: (event) => setQuery(event.target.value),
            onKeyDown: (event) => {
              if (event.key === 'Escape') {
                event.preventDefault();
                setSearchOpen(false);
                setQuery('');
              }
            },
          }),
          e('button', {
            type: 'button', className: 'scb-icon-btn', title: t('search.close'), 'aria-label': t('search.close'),
            onClick: () => { setSearchOpen(false); setQuery(''); },
          }, e(CloseIcon)),
        )
        : e('div', { className: 'scb-header' },
          e('span', { className: 'scb-heading-label' }, t('workspaces.title')),
          e('div', { className: 'scb-header-actions' },
            e('button', {
              type: 'button', className: 'scb-icon-btn', title: t('search.open'), 'aria-label': t('search.open'),
              onClick: () => setSearchOpen(true),
            }, e(SearchIcon)),
            e('button', {
              type: 'button', className: 'scb-icon-btn', title: t('workspaces.add'), 'aria-label': t('workspaces.add'),
              disabled: busyWorkspace, onClick: handleAddWorkspace,
            }, e(PlusIcon, { size: 15 })),
          ),
        );

      const workspaceContent = [];
      if (searchResults !== null) {
        workspaceContent.push(e('div', { key: 'search-results', role: 'tree', 'aria-label': t('search.placeholder') },
          searchResults.length === 0
            ? e('div', { className: 'scb-empty' }, t('search.noResults'))
            : searchResults.map(row => renderSessionRow(row, 0, {
              keyPrefix: 'search', showWorkspace: true, extraIndent: 4,
            }))));
      } else {
        workspaceContent.push(e('div', { key: 'workspace-groups', role: 'tree', 'aria-label': t('workspaces.title') },
          browser.groups.map(renderWorkspaceGroup)));
      }
      if (archivedCount > 0 && searchResults === null) {
        workspaceContent.push(e('button', {
          key: 'archived-toggle', type: 'button', className: 'scb-archived-toggle',
          onClick: () => setShowArchived(value => !value),
        }, showArchived ? t('archived.hide', { count: archivedCount }) : t('archived.show', { count: archivedCount })));
      }

      const workspacesSection = e('section', { className: 'scb-section', 'aria-label': t('workspaces.title') },
        searchHeader,
        notice === null ? null : e('div', { className: 'scb-notice', role: 'alert' }, notice),
        workspaceContent,
      );

      const pickerCategoryList = [];
      const renderPickerOptions = (category, depth) => {
        const children = categoryIndex.children.get(category.id) ?? [];
        const checked = pickerAssigned.includes(category.id);
        pickerCategoryList.push(e('label', {
          key: `pick-${category.id}`, className: 'scb-check-row', style: { paddingLeft: `${6 + depth * 16}px` },
          title: category.name,
        },
        e('input', { type: 'checkbox', checked, onChange: () => toggleFromPicker(category.id) }),
        e('span', { className: 'scb-check-name' }, category.name)));
        for (const child of children) renderPickerOptions(child, depth + 1);
      };
      for (const category of rootCategories) renderPickerOptions(category, 0);

      const pickerDialog = e(Dialog, { open: pickerSessionId !== null, onClose: closePicker },
        e('div', { className: 'scb-dialog-header' },
          e('h2', { className: 'scb-dialog-title' }, t('picker.title')),
          e('p', { className: 'scb-dialog-sub' }, pickerTitle),
          e('p', { className: 'scb-dialog-sub' }, t('picker.subtitle')),
        ),
        e('div', { className: 'scb-dialog-body' },
          state.categories.length === 0
            ? e('p', { className: 'scb-check-empty' }, t('picker.empty'))
            : e('div', { className: 'scb-check-list' }, pickerCategoryList),
          e('div', { className: 'scb-picker-add' },
            e('input', {
              className: 'scb-input', value: pickerNewName, placeholder: t('picker.createPlaceholder'),
              'aria-label': t('picker.createPlaceholder'),
              onChange: (event) => setPickerNewName(event.target.value),
              onKeyDown: (event) => {
                if (event.key === 'Enter') {
                  event.preventDefault();
                  createCategoryFromPicker();
                }
              },
            }),
            e('button', {
              type: 'button', className: 'scb-btn scb-btn-primary', onClick: createCategoryFromPicker,
              disabled: pickerNewName.trim() === '',
            }, t('picker.create')),
          ),
        ),
        e('div', { className: 'scb-dialog-footer' },
          e('button', { type: 'button', className: 'scb-btn scb-btn-primary', onClick: closePicker }, t('picker.done')),
        ),
      );

      const confirmDialog = e(Dialog, { open: confirmDelete !== null, onClose: () => setConfirmDelete(null), small: true },
        e('div', { className: 'scb-dialog-header' },
          e('h2', { className: 'scb-dialog-title' }, t('categories.deleteTitle')),
        ),
        e('div', { className: 'scb-dialog-body' },
          e('p', { className: 'scb-confirm-text' }, confirmDelete === null ? '' : (confirmDelete.nestedCount > 0
            ? t('categories.deleteBody', { name: confirmDelete.name, count: confirmDelete.nestedCount })
            : t('categories.deleteBodyOne', { name: confirmDelete.name }))),
        ),
        e('div', { className: 'scb-dialog-footer' },
          e('button', {
            type: 'button', className: 'scb-btn', onClick: () => setConfirmDelete(null),
          }, t('categories.cancel')),
          e('button', {
            type: 'button', className: 'scb-btn scb-btn-danger', onClick: deleteConfirmed,
          }, t('categories.deleteConfirm')),
        ),
      );

      if (!wide) {
        return e(Fragment, null,
          e('style', null, CSS),
          e('div', { className: 'scb-rail' },
            e('button', {
              type: 'button', className: 'scb-rail-btn', title: t('rail.categories'), 'aria-label': t('rail.categories'),
              onClick: props.expandSidebar,
            }, e(TagIcon, { size: 17 })),
            e('button', {
              type: 'button', className: 'scb-rail-btn', title: t('rail.workspaces'), 'aria-label': t('rail.workspaces'),
              onClick: props.expandSidebar,
            }, e(FolderIcon, { size: 17 })),
          ),
        );
      }

      return e(Fragment, null,
        e('style', null, CSS),
        e('div', { className: 'scb-root' },
          e('div', { className: 'scb-scroll' }, categoriesSection, workspacesSection),
        ),
        pickerDialog,
        confirmDialog,
      );
    }

    return {
      inject: ['slots', 'uiWorkspace', 'workspaces', 'contextMenus', 'locale'],
      apply(ctx) {
        const pickerStore = createPickerStore();

        ctx.effect(() => ctx.locale.register(NS, { en: EN, zh: ZH }), 'session-categories: dictionaries');

        ctx.effect(() => ctx.contextMenus.register({
          id: 'session-categories.add',
          target: 'session',
          order: 350,
          resolve: (target) => [{
            id: 'session-categories.add.action',
            label: ctx.locale.bind(NS)('menu.addToCategory'),
            run: () => { pickerStore.open(target.sessionId); },
          }],
        }), 'session-categories: context menu action');

        ctx.slots.inject('sidebar.workspaces', () => ctx.slots.register({
          name: 'sidebar.workspaces',
          priority: -10,
          locale: NS,
          inject: () => ({
            openSession: (sessionId) => { ctx.uiWorkspace.openSession(sessionId); },
            startSession: (workspaceId) => { ctx.uiWorkspace.startSession(workspaceId); },
            pickDirectory: () => ctx.uiWorkspace.pickDirectory(),
            createWorkspace: (path) => ctx.workspaces.create({ path }),
            openContextMenu: (target, point) => { ctx.contextMenus.open(target, point); },
            pickerStore,
          }),
        }, SidebarCategoriesBrowser));
      },
    };
  },
});
