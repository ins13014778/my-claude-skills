# My Claude Code Skills & CLI Tools

> 个人 Claude Code 技能集与 CLI 工具安装指南
> 共 **925 个 Skills** + **206 个 Agents** + 多个 CLI 工具
> 更新日期：2026-05-15

---

## CLI 工具

| 工具 | 用途 | 安装方式 |
|------|------|---------|
| **wx-cli** | 微信本地数据 CLI，支持聊天记录查询、统计分析、搜索、导出、朋友圈等 | `npm install -g @jackwener/wx-cli` |
| **OfficeCLI** | AI Agent 专用 Office 套件，读写 Word/Excel/PPT，无需安装 Office | [GitHub](https://github.com/anthropics/officecli) |
| **Claude Code** | Anthropic 官方 CLI，AI 编程助手 | `npm install -g @anthropic-ai/claude-code` |

### wx-cli 使用

```bash
# 初始化（检测微信数据目录 + 解密密钥）
wx init

# 查看最近会话
wx sessions --limit 20

# 查看聊天记录
wx history "联系人名称" --limit 50

# 聊天统计分析
wx stats "联系人名称"

# 搜索消息
wx search "关键词" --in "联系人"

# 查看联系人
wx contacts --limit 50

# 朋友圈
wx sns-feed
wx sns-notifications

# 导出聊天记录
wx export "联系人" --format json
```

---

## Skills 分类总览

### 1. 知识产权（新增）

| Skill | 来源 | 用途 |
|-------|------|------|
| **patent-disclosure-skill** | [handsomestWei](https://github.com/handsomestWei/patent-disclosure-skill) | 专利挖掘发现与交底书生成全流程 |
| **software-copyright-materials** | [Fokkyp](https://github.com/Fokkyp/SoftwareCopyright-Skill) | 软件著作权申请资料生成 |

#### 安装方式

```bash
# 专利交底书 Skill
git clone https://github.com/handsomestWei/patent-disclosure-skill.git
cp -R patent-disclosure-skill ~/.claude/skills/

# 软件著作权 Skill
git clone https://github.com/Fokkyp/SoftwareCopyright-Skill.git
cp -R SoftwareCopyright-Skill/software-copyright-materials ~/.claude/skills/
```

---

### 2. 网络安全 Skills（~700+）

涵盖渗透测试、威胁分析、安全运维、合规审计等全领域。

<details>
<summary>点击展开完整列表</summary>

#### 分析与取证
- `analyzing-active-directory-acl-abuse` - AD ACL 滥用分析
- `analyzing-android-malware-with-apktool` - Android 恶意软件分析
- `analyzing-api-gateway-access-logs` - API 网关日志分析
- `analyzing-apt-group-with-mitre-navigator` - APT 组织 MITRE 映射
- `analyzing-bootkit-and-rootkit-samples` - Bootkit/Rootkit 样本分析
- `analyzing-browser-forensics-with-hindsight` - 浏览器取证
- `analyzing-cobalt-strike-beacon-configuration` - CS Beacon 配置分析
- `analyzing-disk-image-with-autopsy` - 磁盘镜像取证
- `analyzing-dns-logs-for-exfiltration` - DNS 日志泄露分析
- `analyzing-email-headers-for-phishing-investigation` - 邮件头钓鱼分析
- `analyzing-malware-behavior-with-cuckoo-sandbox` - Cuckoo 沙箱分析
- `analyzing-memory-dumps-with-volatility` - 内存转储分析
- `analyzing-network-traffic-with-wireshark` - Wireshark 流量分析
- `analyzing-ransomware-encryption-mechanisms` - 勒索软件加密分析
- `analyzing-windows-event-logs-in-splunk` - Windows 事件日志 Splunk 分析
- 更多 70+ 分析类 Skills...

#### 检测与监控
- `detecting-aws-cloudtrail-anomalies` - AWS CloudTrail 异常检测
- `detecting-beaconing-patterns-with-zeek` - Zeek 信标模式检测
- `detecting-credential-dumping-techniques` - 凭证转储检测
- `detecting-dcsync-attack-in-active-directory` - DCSync 攻击检测
- `detecting-lateral-movement-in-network` - 横向移动检测
- `detecting-ransomware-encryption-behavior` - 勒索软件行为检测
- `detecting-supply-chain-attacks-in-ci-cd` - 供应链攻击检测
- 更多 80+ 检测类 Skills...

#### 渗透测试
- `performing-active-directory-penetration-test` - AD 渗透测试
- `performing-api-security-testing-with-postman` - API 安全测试
- `performing-cloud-penetration-testing-with-pacu` - 云渗透测试
- `performing-kubernetes-penetration-testing` - K8s 渗透测试
- `performing-web-application-penetration-test` - Web 应用渗透测试
- `performing-network-penetration-test` - 网络渗透测试
- 更多 60+ 渗透测试类 Skills...

#### 漏洞利用
- `exploiting-active-directory-certificate-services-esc1` - AD CS ESC1 利用
- `exploiting-kerberoasting-with-impacket` - Kerberoasting 利用
- `exploiting-sql-injection-vulnerabilities` - SQL 注入利用
- `exploiting-zerologon-vulnerability-cve-2020-1472` - ZeroLogon 利用
- 更多 30+ 漏洞利用类 Skills...

#### 威胁狩猎
- `hunting-for-cobalt-strike-beacons` - CS Beacon 狩猎
- `hunting-for-lateral-movement-via-wmi` - WMI 横向移动狩猎
- `hunting-for-persistence-mechanisms-in-windows` - Windows 持久化狩猎
- 更多 30+ 威胁狩猎类 Skills...

#### 安全实施
- `implementing-zero-trust-network-access` - 零信任网络实施
- `implementing-kubernetes-pod-security-standards` - K8s Pod 安全标准
- `implementing-siem-correlation-rules-for-apt` - SIEM APT 关联规则
- 更多 100+ 安全实施类 Skills...

#### 逆向工程
- `reverse-engineering-android-malware-with-jadx` - Android 恶意软件逆向
- `reverse-engineering-malware-with-ghidra` - Ghidra 恶意软件逆向
- `reverse-engineering-ransomware-encryption-routine` - 勒索软件加密逆向

</details>

---

### 3. 开发框架与语言 Skills（~100+）

| 分类 | Skills |
|------|--------|
| **前端** | `frontend-patterns`, `frontend-slides`, `liquid-glass-design`, `swiftui-patterns` |
| **后端** | `backend-patterns`, `api-design`, `database-migrations`, `deployment-patterns` |
| **Python** | `python-patterns`, `python-testing`, `python-review` |
| **TypeScript** | `typescript-reviewer` |
| **Go** | `golang-patterns`, `golang-testing`, `go-build`, `go-review`, `go-test` |
| **Rust** | `rust-patterns`, `rust-testing`, `rust-build`, `rust-review`, `rust-test` |
| **Java** | `java-coding-standards`, `jpa-patterns`, `springboot-patterns`, `springboot-security`, `springboot-tdd` |
| **Kotlin** | `kotlin-patterns`, `kotlin-testing`, `kotlin-coroutines-flows`, `kotlin-exposed-patterns`, `kotlin-ktor-patterns` |
| **Swift** | `swift-actor-persistence`, `swift-concurrency-6-2`, `swift-protocol-di-testing` |
| **C++** | `cpp-coding-standards`, `cpp-testing`, `cpp-build`, `cpp-review`, `cpp-test` |
| **PHP** | `laravel-patterns`, `laravel-security`, `laravel-tdd`, `laravel-verification` |
| **Perl** | `perl-patterns`, `perl-security`, `perl-testing` |
| **Django** | `django-patterns`, `django-security`, `django-tdd`, `django-verification` |
| **Docker** | `docker-patterns`, `hardening-docker-containers-for-production` |
| **Flutter** | `flutter-reviewer` |
| **Compose** | `compose-multiplatform-patterns` |

---

### 4. AI/Agent 工程 Skills

| Skill | 用途 |
|-------|------|
| `agentic-engineering` | Agent 工程实践 |
| `ai-first-engineering` | AI 优先工程方法 |
| `agent-harness-construction` | Agent 框架构建 |
| `autonomous-loops` | 自主循环 |
| `claude-api` | Claude API / Anthropic SDK 开发 |
| `claude-devfleet` | Claude 开发舰队 |
| `cost-aware-llm-pipeline` | 成本感知 LLM 管道 |
| `deep-research` | 深度研究 |
| `dispatching-parallel-agents` | 并行 Agent 调度 |
| `eval-harness` | 评估框架 |
| `subagent-driven-development` | 子 Agent 驱动开发 |
| `team-builder` | 团队构建器 |
| `prompt-optimizer` | 提示词优化 |

---

### 5. 开发工作流 Skills

| Skill | 用途 |
|-------|------|
| `brainstorming` | 头脑风暴 |
| `blueprint` | 蓝图设计 |
| `coding-standards` | 编码标准 |
| `code-review` | 代码审查 |
| `e2e-testing` | E2E 测试 |
| `tdd-workflow` | TDD 工作流 |
| `test-driven-development` | 测试驱动开发 |
| `writing-plans` | 编写计划 |
| `writing-skills` | 编写技能 |
| `systematic-debugging` | 系统化调试 |
| `verification-loop` | 验证循环 |
| `search-first` | 搜索优先 |
| `iterative-retrieval` | 迭代检索 |

---

### 6. OMC (Oh-My-ClaudeCode) Skills

| Skill | 用途 |
|-------|------|
| `oh-my-claudecode:autopilot` | 自动驾驶模式 |
| `oh-my-claudecode:autoresearch` | 自动研究 |
| `oh-my-claudecode:deep-dive` | 深度探索 |
| `oh-my-claudecode:deep-interview` | 深度访谈 |
| `oh-my-claudecode:deepinit` | 深度初始化 |
| `oh-my-claudecode:hud` | HUD 显示 |
| `oh-my-claudecode:learner` | 学习器 |
| `oh-my-claudecode:plan` | 计划 |
| `oh-my-claudecode:ralph` | Ralph 模式 |
| `oh-my-claudecode:ralplan` | Ralph 计划 |
| `oh-my-claudecode:skill` | 技能管理 |
| `oh-my-claudecode:team` | 团队模式 |
| `oh-my-claudecode:trace` | 追踪 |
| `oh-my-claudecode:ultrawork` | 超级工作模式 |
| `oh-my-claudecode:ultraqa` | 超级 QA 模式 |
| `oh-my-claudecode:verify` | 验证 |
| `oh-my-claudecode:wiki` | Wiki 知识库 |
| 更多 30+ OMC Skills... |

---

### 7. GSD (Get Stuff Done) Skills

| Skill | 用途 |
|-------|------|
| `gsd:new-project` | 新建项目 |
| `gsd:plan-phase` | 规划阶段 |
| `gsd:execute-phase` | 执行阶段 |
| `gsd:debug` | 调试 |
| `gsd:map-codebase` | 代码库映射 |
| `gsd:progress` | 进度跟踪 |
| `gsd:verify-work` | 工作验证 |
| 更多 20+ GSD Skills... |

---

### 8. 飞书/Lark 集成 Skills

| Skill | 用途 |
|-------|------|
| `lark-approval` | 飞书审批 |
| `lark-attendance` | 飞书考勤 |
| `lark-base` | 飞书多维表格 |
| `lark-calendar` | 飞书日历 |
| `lark-doc` | 飞书文档 |
| `lark-drive` | 飞书云盘 |
| `lark-im` | 飞书消息 |
| `lark-mail` | 飞书邮件 |
| `lark-okr` | 飞书 OKR |
| `lark-sheets` | 飞书表格 |
| `lark-task` | 飞书任务 |
| `lark-wiki` | 飞书知识库 |
| 更多 20+ Lark Skills... |

---

### 9. 其他实用 Skills

| Skill | 用途 |
|-------|------|
| `article-writing` | 文章写作 |
| `content-engine` | 内容引擎 |
| `crosspost` | 跨平台发布 |
| `data-scraper-agent` | 数据爬取 Agent |
| `deep-research` | 深度研究 |
| `exa-search` | Exa 搜索 |
| `market-research` | 市场研究 |
| `video-editing` | 视频编辑 |
| `visa-doc-translate` | 签证文档翻译 |
| `energy-procurement` | 能源采购 |
| `customs-trade-compliance` | 海关贸易合规 |
| `carrier-relationship-management` | 承运商关系管理 |

---

## Agency Agents（206 个专业 AI Agent）

来源：[msitarzewski/agency-agents](https://github.com/msitarzewski/agency-agents) | 97k+ Stars | MIT

```bash
git clone https://github.com/msitarzewski/agency-agents.git
cp agency-agents/*/*.md ~/.claude/agents/
```

### 专业领域

| 部门 | 数量 | 包含角色 |
|------|------|---------|
| Engineering | 29 | Frontend、Backend、Mobile、AI、DevOps、Code Reviewer、Security Engineer、SRE 等 |
| Design | - | UI/UX 设计专家 |
| Marketing | - | 营销策略专家 |
| Product | - | 产品管理专家 |
| Sales | - | 销售专家 |
| Strategy | - | 战略规划专家 |
| Testing | - | 测试专家 |
| Finance | - | 财务专家 |
| Academic | - | 学术研究专家 |
| Game Development | - | 游戏开发专家 |
| Spatial Computing | - | 空间计算专家 |

---

## 安装说明

### Claude Code Skills 安装

```bash
# 克隆本仓库
git clone https://github.com/ins13014778/my-claude-skills.git

# 复制 skills 到 Claude 配置目录
cp -R my-claude-skills/skills/* ~/.claude/skills/

# 或单独安装某个 skill
cp -R my-claude-skills/skills/patent-disclosure-skill ~/.claude/skills/
```

### 新增 Skill 安装（专利 & 著作权）

```bash
# 专利交底书
git clone https://github.com/handsomestWei/patent-disclosure-skill.git
cp -R patent-disclosure-skill ~/.claude/skills/

# 软件著作权
git clone https://github.com/Fokkyp/SoftwareCopyright-Skill.git
cp -R SoftwareCopyright-Skill/software-copyright-materials ~/.claude/skills/

# 安装 Python 依赖（可选，用于 DOCX 生成）
pip install -r ~/.claude/skills/patent-disclosure-skill/requirements.txt
```

---

## 环境要求

- **Claude Code** CLI
- **Node.js** 18+ (部分工具需要)
- **Python 3.8+** (部分 skill 需要)
- **Git** (克隆仓库)

---

## 相关链接

| 项目 | 链接 |
|------|------|
| Claude Code | https://github.com/anthropics/claude-code |
| Oh-My-ClaudeCode | https://github.com/nicobailon/oh-my-claudecode |
| wx-cli | https://github.com/jackwener/wx-cli |
| patent-disclosure-skill | https://github.com/handsomestWei/patent-disclosure-skill |
| SoftwareCopyright-Skill | https://github.com/Fokkyp/SoftwareCopyright-Skill |
| OfficeCLI | https://github.com/anthropics/officecli |

---

## License

各 Skill 遵循其原始仓库的开源协议。
