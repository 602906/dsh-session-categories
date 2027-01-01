# DSH 会话分类插件

[![DSH](https://img.shields.io/badge/DSH-%5E0.4.0--rc.2-4f6ef7)](https://github.com/602906/dsh-session-categories)
[![Version](https://img.shields.io/badge/version-1.0.0-2ea44f)](https://github.com/602906/dsh-session-categories/releases)
[![License](https://img.shields.io/badge/license-MIT-blue)](LICENSE)

> 给 DeepSeek Harness 的侧栏加一个“分类”目录树：在“工作区”上方整理任意工作区的会话，同一个会话可以同时加入多个分类。

<p align="center">
  <img src="icon.svg" width="72" height="72" alt="会话分类插件图标" />
</p>

DSH 自带的工作区视图按“工作区 → 会话”组织内容，一个会话只能出现在它所属的工作区里。这个插件在它上方增加一层独立的分类树，用于跨工作区整理会话，例如“工作 / 本周”“学习”“待跟进”。

**English:** A sidebar plugin for DeepSeek Harness that adds a nested category tree above the workspace list. Any session can belong to several categories at once. Workspace membership is unchanged, and categories are saved locally in the browser.

## 功能

- **分类目录树**：支持多级子分类、展开/收起、重命名和删除；分类树固定显示在左侧栏“工作区”区域上方。
- **会话多分类**：任意工作区中的会话都可以加入一个或多个顶层或子分类，同一个会话会同时出现在多个分类下。
- **两种归类入口**：会话行尾的标签按钮，或会话 `…`/右键菜单中的“添加到分类…”。
- **快速新建并归类**：在多选面板底部直接输入分类名称并点击“创建并加入”。
- **保留原生工作区浏览**：下方继续显示工作区与会话列表，并保留原生工作区/会话 `…` 菜单（重命名、分叉、归档、置顶、复制 ID、编辑/删除工作区等）。
- **本地持久化**：分类、层级、展开状态和归类结果保存在当前浏览器的 `localStorage`，刷新和重启 DSH 后仍在。
- **无额外依赖、无网络请求、无构建步骤**：插件由普通 JavaScript 组成，不增加模型调用，不上传会话内容。

## 界面示意

```mermaid
flowchart TB
    Sidebar["左侧栏"]
    Sidebar --> Categories["分类"]
    Sidebar --> Workspaces["工作区"]

    Categories --> Work["▾ 工作"]
    Categories --> Study["▾ 学习"]
    Work --> Week["▾ 本周"]
    Work --> FollowUp["待跟进"]
    Week --> SessionA["季度规划"]
    Study --> SessionA
    Study --> SessionB["项目复盘"]

    Workspaces --> WorkspaceA["▾ 项目 A"]
    Workspaces --> WorkspaceB["▾ 项目 B"]
    WorkspaceA --> SessionA
    WorkspaceA --> SessionC["发布检查"]
    WorkspaceB --> SessionB
```

同一个会话（如“季度规划”）同时属于“工作 / 本周”和“学习”，但它仍然只属于原来的工作区“项目 A”。

## 安装

### 从 Release 安装（推荐）

1. 打开 [Releases](https://github.com/602906/dsh-session-categories/releases)，下载最新的 `dsh-session-categories-1.0.0.zip` 和同名 `.sha256` 文件。
2. 把 zip 解压到一个有写入权限的目录，例如 `D:\dsh-plugins\`。
3. 打开 DSH 左侧的 **插件**（Plugins）→ **添加插件**（Add plugin）。
4. 在路径输入框中选择或粘贴解压后**直接包含 `package.json` 的文件夹**，例如：

   ```text
   D:\dsh-plugins\session-categories
   ```

   > 添加插件弹窗接受包名、GitHub 地址或本地目录，**不能直接填 zip 文件**。填 `.zip` 会提示“该路径不存在或不是有效的插件包”。

5. 点击安装并启用。若界面没有立刻更新，刷新页面或重启 DSH。

### 从源码安装

```bash
git clone https://github.com/602906/dsh-session-categories.git
```

然后在 DSH 的“添加插件”里选择克隆下来的目录。

完整的安装、更新、卸载、数据迁移和故障排查步骤见 [安装教程.md](安装教程.md)。

## 使用

1. 在左侧栏“分类”标题右侧点击 `+`，输入名称并回车，创建顶层分类。
2. 把鼠标移到分类行上，点击行尾 `+` 可创建子分类；铅笔用于重命名，垃圾桶用于删除。
3. 把鼠标移到任意会话行上，点击标签按钮打开“将会话加入分类”面板。
4. 勾选一个或多个分类（含子分类），点击“完成”。也可以在该面板底部输入新分类名并点击“创建并加入”。
5. 也可以右键会话，或在会话 `…` 原生菜单里选择“添加到分类…”。
6. 在分类下点击会话即可打开它；取消勾选只移除对应归类，不会移动或删除会话。

更详细的操作说明、键盘/无障碍特性和归档会话说明见 [安装教程.md](安装教程.md)。

## 数据与隐私

- 存储位置：当前浏览器上下文的 `localStorage`。
- 存储键：`dsh.sessionCategories.v1`。
- 保存内容：分类列表、父子关系、会话归类映射、分类展开状态。
- 不写入会话日志，不修改会话文件，不发送网络请求，不上传任何数据。
- 数据只属于当前浏览器、站点来源和 DSH Profile，不会跨设备同步。

清除该键或清除站点数据只会丢失分类，不会删除 DSH 中的会话。

## 设计说明与已知限制

为了把分类树真正放在“工作区”上方，插件替换了 `sidebar.workspaces` 单占位插槽，并在同一块区域里重新渲染分类树、工作区列表和会话列表。

- 原生工作区/会话的右键菜单和 `…` 菜单仍然可用；原生行内快捷按钮以及只挂载在旧工作区浏览器子插槽中的部分第三方行内装饰不会显示。
- 搜索只匹配会话标题和工作区名称，不搜索消息正文。
- 分类数据仅保存在浏览器本地，不跨设备同步。
- 已归档会话默认隐藏，底部可切换显示；已归档行只读，需要通过 `…` 菜单取消归档。
- 侧栏折叠为窄栏时只显示展开按钮，不直接展开分类树。

停用插件后 DSH 会恢复原生工作区浏览器，分类数据仍保留在浏览器中，重新启用后继续使用。

## 开发

项目不使用框架、CDN 或编译步骤，浏览器入口直接通过 `window.__ModuleLoader__` 注册 React 组件。

```text
├─ package.json          插件清单与 DSH 扩展声明
├─ cordis.patch.yml      安装时插入的 Loader 配置
├─ index.js              Host 入口
├─ client.js             Client 入口：分类树、工作区浏览、原生菜单接入
├─ icon.svg              插件图标
├─ locale/               en / zh 标题与描述
├─ README.md             本文件
├─ 安装教程.md           完整中文教程
├─ LICENSE               MIT
└─ scripts/package.py    生成本地安装 zip 与 SHA-256
```

修改后先检查语法：

```bash
npm run check
```

本地重新打包：

```bash
npm run package
```

产物位于 `dist/dsh-session-categories-1.0.0.zip`，同时也生成 `.sha256` 文件。`dist/` 不提交到仓库，发布时作为 GitHub Release 资产上传。

如需开发调试：在 DSH“插件”页面停用并重新启用本插件即可触发重新加载；也可以把本地目录作为“添加插件”的路径使用。

## 兼容性

- DSH：`0.4.0-rc.2` 上安装验证，`engines.dsh` 为 `^0.4.0-rc.2`（兼容同一 `0.4.x` 系列，不包含 `0.5.0`）。
- 平台：DSH 桌面版与 Web 版（Client 模块 `platform: web`）。

## 参与贡献

欢迎通过 [Issues](https://github.com/602906/dsh-session-categories/issues) 反馈问题或需求，或提交 Pull Request。提交前请先运行 `npm run check`，并确认改动没有引入额外依赖或构建步骤。

## 许可证

[MIT](LICENSE) © 2027 602906
