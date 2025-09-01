// 中文注释：左侧导航树组件，实现递归渲染、可展开/折叠、点击高亮
import React, { useCallback, useMemo, useState } from 'react';

// 中文注释：导航节点类型定义（来自 nav.json 的结构）
export type NavNode = {
  readonly id: number;
  readonly title: string;
  readonly desc?: string | null;
  readonly children: ReadonlyArray<NavNode>;
};

// 中文注释：组件 Props
export type NavTreeProps = {
  readonly nodes: ReadonlyArray<NavNode>;
  // 中文注释：当前高亮选中的节点 id
  readonly selectedId?: number;
  // 中文注释：点击节点时的回调
  readonly onSelect?: (node: NavNode) => void;
  // 中文注释：是否默认全部展开（默认仅展开第一级）
  readonly defaultExpandAll?: boolean;
};

// 中文注释：单个节点项（递归组件）
function NavItem(props: {
  readonly node: NavNode;
  readonly level: number;
  readonly expandedSet: ReadonlySet<number>;
  readonly toggle: (id: number) => void;
  readonly onSelect?: (node: NavNode) => void;
  readonly selectedId?: number;
}): JSX.Element {
  const { node, level, expandedSet, toggle, onSelect, selectedId } = props;
  const hasChildren = node.children && node.children.length > 0;
  const expanded = hasChildren ? expandedSet.has(node.id) : false;

  // 中文注释：缩进样式计算（避免在 CSS 写层级选择器过深）
  const paddingLeft = 4 + level * 12;

  return (
    <div className="nav-item" key={node.id}>
      <div
        className={
          'nav-label' + (selectedId === node.id ? ' selected' : '')
        }
        style={{ paddingLeft }}
        onClick={() => {
          // 中文注释：点击有子节点的标题，先切换展开；点击叶子或任意节点都可选中
          if (hasChildren) toggle(node.id);
          if (onSelect) onSelect(node);
        }}
      >
        <span className="chevron" aria-hidden>
          {hasChildren ? (expanded ? '▾' : '▸') : '•'}
        </span>
        <span className="text">{node.title}</span>
      </div>
      {hasChildren && expanded && (
        <div className="children">
          {node.children.map((child) => (
            <NavItem
              key={child.id}
              node={child}
              level={level + 1}
              expandedSet={expandedSet}
              toggle={toggle}
              onSelect={onSelect}
              selectedId={selectedId}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default function NavTree(props: NavTreeProps): JSX.Element {
  const { nodes, selectedId, onSelect, defaultExpandAll } = props;

  // 中文注释：展开集合使用 Set 管理，避免深层更新时复杂对象比较
  const [expanded, setExpanded] = useState<Set<number>>(() => {
    const initial = new Set<number>();
    if (defaultExpandAll) {
      // 中文注释：默认全部展开
      const dfs = (arr: ReadonlyArray<NavNode>) => {
        for (const n of arr) {
          if (n.children && n.children.length > 0) {
            initial.add(n.id);
            dfs(n.children);
          }
        }
      };
      dfs(nodes);
    } else {
      // 中文注释：默认仅展开第一层，避免一次性渲染过多节点
      for (const n of nodes) if (n.children && n.children.length > 0) initial.add(n.id);
    }
    return initial;
  });

  const expandedSet = useMemo<ReadonlySet<number>>(() => expanded, [expanded]);

  const toggle = useCallback((id: number) => {
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  return (
    <div className="nav-tree">
      {nodes.map((n) => (
        <NavItem
          key={n.id}
          node={n}
          level={0}
          expandedSet={expandedSet}
          toggle={toggle}
          onSelect={onSelect}
          selectedId={selectedId}
        />
      ))}
    </div>
  );
}
