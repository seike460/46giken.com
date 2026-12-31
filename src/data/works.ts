import type { Project, Publication } from "./types";

export const projects: Project[] = [
	{
		name: "minamo",
		oneLiner: "AWS Serverless 向けの型安全な CQRS + Event Sourcing ライブラリ",
		language: "TypeScript",
		href: "https://github.com/seike460/minamo",
	},
	{
		name: "sunaba",
		oneLiner: "AWS Lambda MicroVMs でサンドボックスを動かす SDK・CDK construct・CLI",
		language: "TypeScript",
		href: "https://github.com/seike460/sunaba",
	},
	{
		name: "kotatsu",
		oneLiner: "AWS Lambda MicroVMs のサンドボックス群を管理するセッションゲートウェイ",
		language: "Rust",
		href: "https://github.com/seike460/kotatsu",
	},
	{
		name: "kagemusha",
		oneLiner: "AWS Lambda MicroVMs の中で PID 1 として動くエージェント",
		language: "Rust",
		href: "https://github.com/seike460/kagemusha",
	},
	{
		name: "lambda-zankyo",
		oneLiner: "失敗した同期 Lambda 呼び出しを記録し、ローカルでの再現と再実行を助ける Layer と CLI",
		language: "Rust",
		href: "https://github.com/seike460/lambda-zankyo",
	},
	{
		name: "sekimori",
		oneLiner:
			"TypeScript の Lambda でトレースをつなぎ、X-Ray SDK から OpenTelemetry への移行を助けるツール",
		language: "TypeScript",
		status: "プレリリース",
		href: "https://github.com/seike460/sekimori",
	},
	{
		name: "kagero",
		oneLiner: "AWS Lambda 系サービス向けの、Grafana を中心にしたオブザーバビリティキット",
		language: "TypeScript",
		status: "プレビュー",
		href: "https://github.com/seike460/kagero",
	},
	{
		name: "s3ry",
		oneLiner: "Amazon S3 を対話的に操作するターミナルクライアント",
		language: "Go",
		href: "https://github.com/seike460/s3ry",
	},
];

export const publications: Publication[] = [
	{
		kind: "ポッドキャスト",
		title: "#ツナギメエフエム 第198回（AWS re:Invent）",
		publisher: "ツナギメエフエム",
		date: "2026-12-29",
		href: "https://tsunagi.me/ep198/",
	},
	{
		kind: "執筆",
		title: "AWS re:Invent 2026 参加＆NetAppブース登壇レポート",
		publisher: "株式会社Fusic",
		date: "2026-12-28",
		href: "https://fusic.co.jp/doings/463",
	},
	{
		kind: "執筆",
		title: "AWS Ambassador として振る舞えていたかを振り返る",
		publisher: "Fusic Tech Blog",
		date: "2026-12-25",
		href: "https://tech.fusic.co.jp/posts/aws-ambassador-review-2026/",
	},
	{
		kind: "執筆",
		title: "DatadogとGrafanaに対して、マルチベンダーへOTLPを送信するOpenTelemetry実装",
		publisher: "Fusic Tech Blog",
		date: "2026-12-21",
		href: "https://tech.fusic.co.jp/posts/opentelemetry-collector-otlp-datadog-grafana-cloud/",
	},
	{
		kind: "執筆",
		title: "LGTM スタックの exemplar、span metrics、tail sampling を手元で試してみた",
		publisher: "Fusic Tech Blog",
		date: "2026-12-20",
		href: "https://tech.fusic.co.jp/posts/grafana-lgtm-exemplar-span-metrics-tail-sampling/",
	},
	{
		kind: "動画",
		title: "テレメトリーシグナルが導くパフォーマンス最適化",
		publisher: "PHPerKaigi 2026",
		date: "2026-10-27",
		href: "https://www.youtube.com/watch?v=iZZRdj4l1kE",
	},
	{
		kind: "執筆",
		title: "英語で30分の海外登壇。AWS Community Day Singapore 2026で感じた、コミュニティの力",
		publisher: "株式会社Fusic",
		date: "2026-09-17",
		href: "https://fusic.co.jp/doings/451",
	},
	{
		kind: "執筆",
		title:
			"awslabs/aidlc-workflows で実践するAWS流AI駆動開発 Inception × Construction WSを実践しました",
		publisher: "Fusic Tech Blog",
		date: "2026-03-30",
		href: "https://tech.fusic.co.jp/posts/awslabs-aidlc-workflows-inception-construction-practice/",
	},
	{
		kind: "執筆",
		title:
			"AWS Lambda × TypeScriptで実践するDDD・Clean Architecture・CQRS — Serverlessマイクロサービスの設計パターン",
		publisher: "Fusic Tech Blog",
		date: "2025-12-21",
		href: "https://tech.fusic.co.jp/posts/serverless-ddd-clean-architecture-cqrs/",
	},
	{
		kind: "動画",
		title: "Team-First Serverless Engineering with Laravel & Bref（英語）",
		publisher: "AWS Community Day Hong Kong 2025",
		date: "2025-11-07",
		href: "https://www.youtube.com/watch?v=41JNqwdVmfk",
	},
	{
		kind: "インタビュー",
		title: "メンバーのやる気をMAXにするチーム組成術　コミュニティイベントから学ぶ",
		publisher: "週刊アスキー（提供: ヌーラボ）",
		date: "2025-03-26",
		href: "https://weekly.ascii.jp/elem/000/004/257/4257520/",
	},
	{
		kind: "インタビュー",
		title: "「解散が寂しくなる」ような居心地のいいチーム作りはどうやって実現するのか？",
		publisher: "週刊アスキー（提供: ヌーラボ）",
		date: "2025-03-26",
		href: "https://weekly.ascii.jp/elem/000/004/257/4257523/",
	},
	{
		kind: "執筆",
		title: "BacklogWorld2024で生み出したい熱",
		publisher: "JBUG note",
		date: "2024-12-01",
		href: "https://note.com/jbug/n/n8c95970f6ce9",
	},
	{
		kind: "登壇書き起こし",
		title: "Backlog APIとOpenAIを使ったタスク整理術 “情報の宝庫”を活用して、エンジニアを解き放つ",
		publisher: "ログミー",
		date: "2024-04-10",
		href: "https://logmi.jp/main/technology/330386",
	},
	{
		kind: "インタビュー",
		title: "福岡のITベンダーがスマホ検索の一部機能をAWS Lambdaで実装、その狙いとは",
		publisher: "日経クロステック",
		date: "2023",
		href: "https://xtech.nikkei.com/atcl/nxt/column/18/02355/021700005/",
	},
	{
		kind: "インタビュー",
		title: "勉強会はパーティーだ! ビール片手に楽しくGo言語を学ぶコミュニティ「Fukuoka.go」",
		publisher: "エンジニアフレンドリーシティ福岡",
		date: "2020-08-26",
		href: "https://efc.fukuoka.jp/interview/3704/",
	},
	{
		kind: "ポッドキャスト",
		title: "リモート時代における技術コミュニティ好きのこれから",
		publisher: "Happy Tech Talkers' Podcast",
		date: "2020-07-30",
		href: "https://www.youtube.com/watch?v=Lpm6ekv51jw",
	},
];
