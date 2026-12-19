// Gallery catalog data: which group each component is listed under, and how wide its preview may grow.

export const groups = ["Agents", "Oversight", "AI & models", "Apps", "Charts & data", "Inputs", "Layout", "Overlays", "Effects"] as const;
export type Group = (typeof groups)[number];

// First match wins, so exact-name groups come before the prefix and keyword rules.
const rules: [Group, RegExp][] = [
  ["Inputs", /^(Button|IconButton|TextField|TextArea|Checkbox|Switch|Select|NumberInput|DatePicker|DateRangePicker|TimePicker|ColorPicker|TagInput|OtpInput|Rating|ToggleGroup|SegmentedControl|FormField|Combobox|FileUpload|Dropzone|StepperForm|Calendar|ReactionBar)$/],
  ["Overlays", /^(CommandMenu\w*|Dialog|Popover|Tooltip|HoverCard|DropdownMenu|ContextMenu|ProfileMenu|FilterMenu|Toaster|NotificationStack|ModelMenu)$/],
  ["Layout", /^(Card|Separator|ResizablePanelGroup|ScrollArea|Breadcrumb|Pagination|TreeView|Skeleton\w*|EmptyState|EmptyCalendar|Kbd|Avatar|Badge|Spinner|CodeBlock|SideFolder|LayerStack|TabOverload)$/],
  ["Agents", /^(Agent|Handoff|Delegate|Mission|Fleet|Crew|Run|Running|Scheduled|Blocked|Away|Workflow|FanOut|Parallel|Petri|Critical|Plan|Task|Project|Progress|Collaboration|Setup|Team|DeepResearch)/],
  ["Oversight", /^(Approval|Assumption|Autonomy|Permission|Steer|Guardrail|Confidence|Conflict|Threat|Taint|ToolAccess|Review|Decision|Judge|Experiment|Extraction|Feedback|Self|Belief|Rewind|Commit|Diff|InlineDiff|Root|Trace|Inference|Case)/],
  ["Charts & data", /(Chart|Table|Breakdown|Waterfall|Range|Forecast|Usage|Meter|Kpi|Metrics|StatCard|Dashboard|Ticker|WorldMap|RegionDach|Funnel|Planner|Schedule)/],
  ["Effects", /(Gradient|Glow|Blur|Tilt|Cloud|Orbit|Marquee|Reveal|Beam|Wheel|CoverFlow|GridBackground|LogoCluster|Testimonial|Keyboard|Floor)/],
  ["AI & models", /^(Memory|Context|Token|Model|Prompt|Reasoning|Response|Thinking|Voice|Live|Computer|Cited|AiAnswer|Rerank|Fallback|Chat|Inspect|Ghosted|Writing|Tool|Source|Repo)/],
  ["Apps", /^(Integration|Client|App|Outreach|Lead|Enrichment|Smart|Change|Comment|Email|Mail|Message|Tips|Invoice|Billing|Pricing|Flow)/],
];
export const groupOf = (name: string): Group => rules.find(([, rule]) => rule.test(name))?.[0] ?? "Apps";

export const blurbs: Record<Group, string> = {
  Agents: "Watch, steer and coordinate agents while they work.",
  Oversight: "Review, approve and audit what agents decide.",
  "AI & models": "Prompts, answers, context and model choices.",
  Apps: "Product surfaces for the work agents do with people.",
  "Charts & data": "Usage, cost and performance at a glance.",
  Inputs: "Controls for entering and choosing values.",
  Layout: "Building blocks for structure and status.",
  Overlays: "Menus, dialogs and floating layers.",
  Effects: "Decorative motion and surfaces.",
};

// Preview width caps in px. Components not listed use the default stage width; inline ones size to content.
export const inline = new Set(["Button", "Avatar", "Badge", "Spinner", "IconButton", "Kbd"]);
const widthGroups: [number, string[]][] = [
  [440, ["StatCard"]],
  [520, ["Dropzone", "IntegrationSettings"]],
  [560, ["PermissionRequest"]],
  [600, ["RerankList"]],
  [640, ["AgentFindings", "AgentLedger", "AgentTimeSplit", "AwaySummary", "Combobox", "CommandMenuOriginal", "CommitTrail", "CompactBreakdown", "ConflictRadar", "IntegrationPicker", "KpiChart", "MailCompose", "ModelFit", "ModelPicker", "ReasoningSummary", "RunControls", "RunTransit", "RunningNow", "SetupGuide", "ThinkingState", "TokenBudget", "ToolActivity", "VoiceSession", "WritingAssistant"]],
  [680, ["AgentFleet"]],
  [700, ["AgentCursors"]],
  [720, ["AgentActivityLog", "AgentOverlapMap", "MeteringChart", "ResponseStream"]],
  [760, ["AgentLanes"]],
  [780, ["DateRangePicker"]],
  [800, ["ContextMap", "FanOutGrid", "ParallelAttempts", "PromptHistory"]],
  [900, ["AgentBoard", "AgentBranches", "AgentConsensus", "AgentFlameGraph", "AgentHandoff", "AgentTiming", "BlockedOnYou", "BreakdownChart", "DeepResearchProgress", "DiffTimeline", "FallbackChain", "FeedbackMemory", "HandoffRelay", "PromptLibrary", "RepoMap", "SelfReviewLoop", "TaintFlow"]],
  [920, ["AgentRecap"]],
  [960, ["AgentRouter"]],
  [1000, ["AgentCrew", "AgentFinder", "AgentGraph", "AgentInbox", "AgentMailroom", "AgentMetroMap", "AgentOrgChart", "AgentQueue", "AgentRoadmap", "AgentSequence", "AgentStateMachine", "AgentWorkbench", "ApprovalGates", "BillingSchedule", "Calendar", "CaseModel", "ContextRelay", "CostWaterfall", "CriticalPath", "DataTable", "DecisionLoop", "DecisionPipeline", "DecisionTable", "DecisionTree", "DelegateBoard", "FlowBuilder", "GuardrailFunnel", "HandoffSwimlanes", "JudgeBracket", "MemoryGraph", "ModelCascade", "ModelRouter", "PetriNet", "PlanVsActual", "RateLimitPlanner", "ReviewCenter", "RewindBranches", "RootCauseTree", "RunWindow", "ScheduledRuns", "SourceMap", "ThreatModel", "TokenFlow", "ToolAccessMap", "ToolCallsNetwork", "TraceWaterfall", "WorkflowRunTimeline"]],
  [1080, ["AgentLoop"]],
  [1200, ["ExtractionReview"]],
];
export const previewWidth = new Map(widthGroups.flatMap(([width, names]) => names.map(name => [name, width] as const)));
