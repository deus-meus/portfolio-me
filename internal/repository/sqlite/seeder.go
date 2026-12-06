package sqlite

import (
	"context"
	"database/sql"
	"fmt"
	"os"

	"github.com/deus-meus/portfolio-me/internal/domain"
	"golang.org/x/crypto/bcrypt"
)

func SeedData(db *sql.DB) error {
	ctx := context.Background()

	// 1. Check if profile already seeded
	var profileCount int
	err := db.QueryRowContext(ctx, "SELECT COUNT(*) FROM portfolio_profile").Scan(&profileCount)
	if err != nil {
		return fmt.Errorf("check profile count: %w", err)
	}

	cvHeadline := "Engineering Multi-Tenant Backends & Scalable Real-Time Systems"
	oldBio := "Backend Engineer experienced in building multi-tenant systems (Nonton+ V2), ISP management services (Netapps with MikroTik & FreeRADIUS), and high-concurrency booking applications using NestJS, Node.js, Bun, Go, and Laravel with PostgreSQL, MongoDB, Redis, and Socket.IO. Familiar with Docker, MinIO, Grafana, and Loki."
	cvBio := "Backend Engineer primarily working day-to-day with TypeScript, NestJS, and Node.js alongside MongoDB, Redis, and Socket.IO to build multi-tenant systems (Nonton+ V2) and ISP services (Netapps with MikroTik & FreeRADIUS). Also experienced with PostgreSQL, Bun, Laravel, Go (Golang), Docker, MinIO, Grafana, and Loki."

	if profileCount == 0 {
		profileQuery := `
			INSERT INTO portfolio_profile (
				full_name, role_title, headline, bio, email,
				github_url, linkedin_url, resume_url,
				availability_status, notice_period, location,
				years_experience, peak_rps, sla_uptime, p99_latency
			) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`

		_, err = db.ExecContext(ctx, profileQuery,
			"Narwastu Dwi Nilan Bara' Allo",
			"Backend Engineer",
			cvHeadline,
			cvBio,
			"dwinarwastu02@gmail.com",
			"https://github.com/dwinarwastu",
			"https://linkedin.com/in/dwinarwastu",
			"/resume.pdf",
			"READY FOR INTERVIEWS",
			"1 Month / Immediate",
			"Denpasar, Bali • Open to On-site, Hybrid & Remote (Relocation OK)",
			2,
			"1,000+ TVs",
			"~45% Less Reads",
			"< 20ms",
		)
		if err != nil {
			return fmt.Errorf("seed profile: %w", err)
		}
	} else {
		_, err = db.ExecContext(ctx,
			`UPDATE portfolio_profile SET role_title = ?, headline = ?, bio = ?, p99_latency = ? WHERE role_title = 'Backend Developer' OR bio = ?`,
			"Backend Engineer", cvHeadline, cvBio, "< 20ms", oldBio,
		)
		if err != nil {
			return fmt.Errorf("sync profile with CV: %w", err)
		}
	}

	// 2. Check and sync Admin User from ADMIN_PASS / ADMIN_USER env
	adminPass := os.Getenv("ADMIN_PASS")
	if adminPass == "" {
		adminPass = "admin123"
	}
	adminUser := os.Getenv("ADMIN_USER")
	if adminUser == "" {
		adminUser = "admin"
	}

	hash, err := bcrypt.GenerateFromPassword([]byte(adminPass), bcrypt.DefaultCost)
	if err != nil {
		return fmt.Errorf("hash admin password: %w", err)
	}

	var userCount int
	err = db.QueryRowContext(ctx, "SELECT COUNT(*) FROM users WHERE username = ?", adminUser).Scan(&userCount)
	if err != nil {
		return fmt.Errorf("check user count: %w", err)
	}
	if userCount == 0 {
		_, err = db.ExecContext(ctx, "INSERT INTO users (username, password_hash) VALUES (?, ?)", adminUser, string(hash))
		if err != nil {
			return fmt.Errorf("seed admin user: %w", err)
		}
	} else {
		// Always sync password hash from ADMIN_PASS env if user exists
		_, err = db.ExecContext(ctx, "UPDATE users SET password_hash = ? WHERE username = ?", string(hash), adminUser)
		if err != nil {
			return fmt.Errorf("update admin password: %w", err)
		}
	}

	// 3. Check and seed Case Studies (STAR Format)
	var csCount int
	err = db.QueryRowContext(ctx, "SELECT COUNT(*) FROM case_studies").Scan(&csCount)
	if err != nil {
		return fmt.Errorf("check case studies count: %w", err)
	}

	var hasOldBoilerplate bool
	_ = db.QueryRowContext(ctx, "SELECT EXISTS(SELECT 1 FROM case_studies WHERE slug IN ('hookbridge', 'guardrail', 'notihub-pulseboard'))").Scan(&hasOldBoilerplate)

	var hasFastifyInNontonPlus bool
	_ = db.QueryRowContext(ctx, "SELECT EXISTS(SELECT 1 FROM case_studies WHERE slug='nontonplus-v2-backend' AND (tech_stack LIKE '%Fastify%' OR architecture_flow LIKE '%Fastify%' OR tech_stack LIKE '%PostgreSQL%'))").Scan(&hasFastifyInNontonPlus)

	var hasNavidwirome bool
	_ = db.QueryRowContext(ctx, "SELECT EXISTS(SELECT 1 FROM case_studies WHERE slug='navidwirome')").Scan(&hasNavidwirome)

	var hasPortfolioEngine bool
	_ = db.QueryRowContext(ctx, "SELECT EXISTS(SELECT 1 FROM case_studies WHERE slug='portfolio-engine')").Scan(&hasPortfolioEngine)

	if csCount == 0 || hasOldBoilerplate || hasFastifyInNontonPlus || !hasNavidwirome || !hasPortfolioEngine {
		_, _ = db.ExecContext(ctx, "DELETE FROM case_studies")
		csCount = 0
	}

	if csCount == 0 {
		csRepo := NewCaseStudyRepository(db)

		caseStudies := []domain.CaseStudy{
			{
				Slug:           "nontonplus-v2-backend",
				Title:          "Multi-Tenant Hospitality IPTV Platform & Real-Time Telemetry (Nonton+ V2)",
				DomainCategory: "HOSPITALITY STREAMING & TELEMETRY",
				BadgeLabel:     "ACTIVE PRODUCTION",
				ArchitectureFlow: []string{
					"1,000+ Hotel Room TVs",
					"NestJS REST API",
					"Socket.IO Real-Time",
					"Redis Caching & Pooling",
					"MongoDB Multi-Tenant & MinIO",
				},
				ProblemsChallenges: []string{
					"Serving multiple hotel properties with strict tenant-level data isolation across catalogs, guest interactions, and room playback logs.",
					"Maintaining low-latency database reads and persistent bidirectional Socket.IO telemetry across 1,000+ concurrent hotel room displays.",
				},
				ArchitectureSolution: []string{
					"Architected the core multi-tenant backend from scratch using NestJS and MongoDB with strict tenant isolation between hotel properties.",
					"Implemented Redis caching layers, connection pooling, Socket.IO bidirectional telemetry, MinIO object storage, and Grafana/Loki observability.",
				},
				Metrics: []domain.ImpactMetric{
					{Label: "Database p99", Value: "<20ms Latency", Delta: "~45% fewer DB reads (Redis)"},
					{Label: "Real-Time Fleet", Value: "1,000+ TVs", Delta: "Persistent Socket.IO telemetry"},
					{Label: "Multi-Tenant Core", Value: "NestJS + MongoDB", Delta: "Isolated hotel property data"},
					{Label: "Storage & Logs", Value: "MinIO, Grafana, Loki", Delta: "Object assets & monitoring"},
				},
				TechStack:   []string{"NestJS", "Node.js", "MongoDB", "Redis", "Socket.IO", "MinIO", "Grafana", "Loki"},
				GithubURL:   "https://github.com/dwinarwastu",
				DocsURL:     "https://github.com/dwinarwastu",
				IsPublished: true,
				SortOrder:   1,
			},
			{
				Slug:           "padelhive",
				Title:          "High-Concurrency Padel Court Booking Marketplace & Payment Engine",
				DomainCategory: "COMMERCE & REAL-TIME SCHEDULING",
				BadgeLabel:     "BUN & ELYSIAJS MONOREPO",
				ArchitectureFlow: []string{
					"SvelteKit Client",
					"ElysiaJS HTTP API",
					"Prisma ORM",
					"PostgreSQL ACID Transactions",
					"Midtrans HMAC-SHA512 Webhooks",
				},
				ProblemsChallenges: []string{
					"Preventing race conditions and court slot collisions when multiple users attempt to book the same court time window simultaneously.",
					"Handling the Midtrans payment lifecycle securely with idempotency, HMAC-SHA512 webhook verification, and automated settlement reconciliation.",
				},
				ArchitectureSolution: []string{
					"Architected a high-concurrency sports court booking engine using PostgreSQL ACID transaction isolation and Prisma to lock slots against collisions.",
					"Engineered Midtrans payment gateway webhook processing with cryptographic HMAC-SHA512 verification, idempotency, and automated settlement reconciliation.",
				},
				Metrics: []domain.ImpactMetric{
					{Label: "Runtime & API", Value: "Bun + ElysiaJS", Delta: "Type-safe high-speed backend"},
					{Label: "Slot Safety", Value: "ACID Isolation", Delta: "Zero double-booking collisions"},
					{Label: "Payment Security", Value: "HMAC-SHA512", Delta: "Midtrans webhook verification"},
					{Label: "Reconciliation", Value: "Idempotent Sync", Delta: "Automated settlement tracking"},
				},
				TechStack:   []string{"Bun", "ElysiaJS", "Prisma", "PostgreSQL", "Midtrans", "Docker"},
				GithubURL:   "https://github.com/dwinarwastu/padelhive",
				DocsURL:     "https://github.com/dwinarwastu/padelhive#readme",
				DemoURL:     "https://padelhive.dwin-studio.my.id",
				IsPublished: true,
				SortOrder:   2,
			},
			{
				Slug:           "portfolio-engine",
				Title:          "Portfolio Engine & Go API Playground (HMAC-SHA256 & Rate Limiter)",
				DomainCategory: "GO BACKEND & SECURITY SIMULATOR",
				BadgeLabel:     "GO SINGLE-BINARY SERVER",
				ArchitectureFlow: []string{
					"React Client UI",
					"Go Chi HTTP Router",
					"HMAC-SHA256 Evaluator",
					"Atomic Token Bucket",
					"SQLite (WAL Mode)",
				},
				ProblemsChallenges: []string{
					"Designing a single-binary backend and portfolio platform showcasing Clean Architecture and live sub-millisecond telemetry.",
					"Providing deterministic zero-allocation Webhook HMAC-SHA256 validation and live Token Bucket rate-limit simulation.",
				},
				ArchitectureSolution: []string{
					"Engineered a single-binary Go backend with Clean Architecture, Chi routing, embedded frontend assets, and SQLite WAL mode.",
					"Implemented zero-allocation Webhook HMAC-SHA256 signature verification alongside an interactive Token Bucket rate-limiting simulator.",
				},
				Metrics: []domain.ImpactMetric{
					{Label: "Core Server", Value: "Go + Chi Router", Delta: "Clean Architecture binary"},
					{Label: "API Latency", Value: "Sub-Millisecond", Delta: "SQLite WAL & atomic guards"},
					{Label: "Webhook Check", Value: "HMAC-SHA256", Delta: "Zero-allocation evaluator"},
					{Label: "Rate Limiter", Value: "Token Bucket", Delta: "Live burst control simulator"},
				},
				TechStack:   []string{"Go", "Chi", "SQLite WAL", "React", "TypeScript"},
				GithubURL:   "https://github.com/deus-meus/portfolio-me",
				DocsURL:     "https://github.com/deus-meus/portfolio-me#readme",
				DemoURL:     "https://dwin-studio.my.id",
				IsPublished: true,
				SortOrder:   3,
			},
			{
				Slug:           "navidwirome",
				Title:          "Self-Hosted Music Streaming Server & Audio Media Engine with Go & React 19",
				DomainCategory: "MEDIA STREAMING & AUDIO ENGINE",
				BadgeLabel:     "GO BACKEND & REACT 19",
				ArchitectureFlow: []string{
					"Web & Subsonic Client",
					"Go HTTP Engine (Subsonic API)",
					"SQLite FTS5 & Tag Mutators",
					"Chromaprint & Audio Transcoder",
					"Low-Latency Stream (Opus/Raw)",
				},
				ProblemsChallenges: []string{
					"Standard self-hosted music servers lacked native browser-based audio uploads, disk-level tag editing, and granular user capability controls.",
					"Audio playback over variable or mobile network bandwidth suffered from socket stalls and slow initial buffering latencies.",
				},
				ArchitectureSolution: []string{
					"Extended Go backend with native web audio upload endpoints, disk-level ID3/FLAC metadata mutators, and granular capability-based access controls.",
					"Integrated Chromaprint (fpcalc) audio fingerprinting with AcoustID and MusicBrainz APIs for automated metadata identification.",
					"Engineered low-latency audio delivery with raw/opus 192kbps streaming, metadata preloading, and connection flush routines eliminating socket stalls.",
					"Built modern audiophile web interface (ui-new) using React 19, Tailwind CSS, and Zustand featuring floating mini-player and dual sidebars.",
				},
				Metrics: []domain.ImpactMetric{
					{Label: "Core Engine", Value: "Go 1.22+", Delta: "Subsonic API & SQLite FTS5"},
					{Label: "Streaming", Value: "Opus & Raw Stream", Delta: "Instant Playback Start"},
					{Label: "Audio Tooling", Value: "Chromaprint & Mutator", Delta: "AcoustID & ID3/FLAC"},
					{Label: "Packaging", Value: "Docker & GHCR", Delta: "Multi-Arch Container"},
				},
				TechStack:   []string{"Go", "SQLite FTS5", "React 19", "Tailwind CSS", "Zustand", "Docker", "Subsonic API"},
				GithubURL:   "https://github.com/deus-meus/navidwirome",
				DocsURL:     "https://github.com/deus-meus/navidwirome#readme",
				DemoURL:     "https://navidwirome.dwin-studio.my.id/app/",
				IsPublished: true,
				SortOrder:   4,
			},
		}

		for _, cs := range caseStudies {
			if err := csRepo.Create(ctx, &cs); err != nil {
				return fmt.Errorf("seed case study %s: %w", cs.Slug, err)
			}
		}
	}

	// 4. Check and seed Tech Skills
	var skillCount int
	err = db.QueryRowContext(ctx, "SELECT COUNT(*) FROM tech_skills").Scan(&skillCount)
	if err != nil {
		return fmt.Errorf("check skills count: %w", err)
	}

	var hasNonCVSkill bool
	_ = db.QueryRowContext(ctx, "SELECT EXISTS(SELECT 1 FROM tech_skills WHERE name IN ('Apache Kafka', 'RabbitMQ', 'Kubernetes', 'Fastify', 'Fiber', 'Prometheus', 'BullMQ', 'Jest / Supertest'))").Scan(&hasNonCVSkill)

	var hasLaravelSkill bool
	_ = db.QueryRowContext(ctx, "SELECT EXISTS(SELECT 1 FROM tech_skills WHERE name = 'Laravel')").Scan(&hasLaravelSkill)

	var hasPrismaSkill bool
	_ = db.QueryRowContext(ctx, "SELECT EXISTS(SELECT 1 FROM tech_skills WHERE name = 'Prisma ORM')").Scan(&hasPrismaSkill)

	var hasGoFirst bool
	_ = db.QueryRowContext(ctx, "SELECT EXISTS(SELECT 1 FROM tech_skills WHERE category = 'languages' AND name = 'Go (Golang)' AND sort_order = 1)").Scan(&hasGoFirst)

	if skillCount == 0 || hasNonCVSkill || !hasLaravelSkill || !hasPrismaSkill || hasGoFirst {
		_, _ = db.ExecContext(ctx, "DELETE FROM tech_skills")
		skillCount = 0
	}

	if skillCount == 0 {
		skillRepo := NewSkillRepository(db)

		skills := []domain.Skill{
			// Languages
			{Category: "languages", Name: "TypeScript", IsFeatured: true, SortOrder: 1},
			{Category: "languages", Name: "JavaScript", IsFeatured: true, SortOrder: 2},
			{Category: "languages", Name: "SQL", IsFeatured: true, SortOrder: 3},
			{Category: "languages", Name: "PHP", IsFeatured: true, SortOrder: 4},
			{Category: "languages", Name: "Go (Golang)", IsFeatured: true, SortOrder: 5},
			{Category: "languages", Name: "HTML/CSS", IsFeatured: true, SortOrder: 6},
			// Frameworks
			{Category: "frameworks", Name: "NestJS", IsFeatured: true, SortOrder: 1},
			{Category: "frameworks", Name: "Node.js", IsFeatured: true, SortOrder: 2},
			{Category: "frameworks", Name: "Bun", IsFeatured: true, SortOrder: 3},
			{Category: "frameworks", Name: "ElysiaJS", IsFeatured: true, SortOrder: 4},
			{Category: "frameworks", Name: "Express", IsFeatured: true, SortOrder: 5},
			{Category: "frameworks", Name: "Laravel", IsFeatured: true, SortOrder: 6},
			{Category: "frameworks", Name: "Go Chi", IsFeatured: true, SortOrder: 7},
			{Category: "frameworks", Name: "RESTful APIs", IsFeatured: true, SortOrder: 8},
			// Databases
			{Category: "databases", Name: "MongoDB", IsFeatured: true, SortOrder: 1},
			{Category: "databases", Name: "PostgreSQL", IsFeatured: true, SortOrder: 2},
			{Category: "databases", Name: "Redis", IsFeatured: true, SortOrder: 3},
			{Category: "databases", Name: "SQLite (WAL Mode)", IsFeatured: true, SortOrder: 4},
			{Category: "databases", Name: "Prisma ORM", IsFeatured: true, SortOrder: 5},
			{Category: "databases", Name: "MySQL", IsFeatured: true, SortOrder: 6},
			// Architecture & Real-Time (stored under 'queues' category key for UI/Admin compatibility)
			{Category: "queues", Name: "Multi-Tenant Systems", IsFeatured: true, SortOrder: 1},
			{Category: "queues", Name: "WebSockets", IsFeatured: true, SortOrder: 2},
			{Category: "queues", Name: "Socket.IO", IsFeatured: true, SortOrder: 3},
			{Category: "queues", Name: "Midtrans Webhooks", IsFeatured: true, SortOrder: 4},
			{Category: "queues", Name: "HMAC-SHA256 / SHA512", IsFeatured: true, SortOrder: 5},
			// DevOps & Infrastructure
			{Category: "devops", Name: "Docker", IsFeatured: true, SortOrder: 1},
			{Category: "devops", Name: "Git", IsFeatured: true, SortOrder: 2},
			{Category: "devops", Name: "MinIO", IsFeatured: true, SortOrder: 3},
			{Category: "devops", Name: "MikroTik & FreeRADIUS", IsFeatured: true, SortOrder: 4},
			{Category: "devops", Name: "Linux", IsFeatured: true, SortOrder: 5},
			// Observability & Testing
			{Category: "observability", Name: "Grafana", IsFeatured: true, SortOrder: 1},
			{Category: "observability", Name: "Loki", IsFeatured: true, SortOrder: 2},
			{Category: "observability", Name: "Go Test (AAA)", IsFeatured: true, SortOrder: 3},
		}

		for _, s := range skills {
			if err := skillRepo.Create(ctx, &s); err != nil {
				return fmt.Errorf("seed skill %s: %w", s.Name, err)
			}
		}
	}

	// 5. Check and seed Experiences
	var expCount int
	err = db.QueryRowContext(ctx, "SELECT COUNT(*) FROM experiences").Scan(&expCount)
	if err != nil {
		return fmt.Errorf("check exp count: %w", err)
	}

	var hasNetapps bool
	_ = db.QueryRowContext(ctx, "SELECT EXISTS(SELECT 1 FROM experiences WHERE achievements LIKE '%Netapps%' OR core_focus LIKE '%Netapps%')").Scan(&hasNetapps)

	var hasOldRole bool
	_ = db.QueryRowContext(ctx, "SELECT EXISTS(SELECT 1 FROM experiences WHERE role_title IN ('Programmer (Backend Developer)', 'Programmer Intern'))").Scan(&hasOldRole)

	if expCount < 4 || !hasNetapps || hasOldRole {
		_, _ = db.ExecContext(ctx, "DELETE FROM experiences")
		expCount = 0
	}

	if expCount == 0 {
		expRepo := NewExperienceRepository(db)

		experiences := []domain.Experience{
			{
				RoleTitle:      "Backend Engineer",
				CompanyName:    "PT. Semua Aplikasi Indonesia",
				CompanyTagline: "Nonton+ V2 & Netapps — Hospitality IPTV & ISP Management",
				EmploymentType: "Full-time • On-site",
				Location:       "Denpasar, Bali",
				StartDate:      "Aug 2025",
				EndDate:        "Present",
				IsActive:       true,
				CoreFocus:      "Architected and engineered the core multi-tenant backend for Nonton+ V2 (Hospitality IPTV) using NestJS, MongoDB, Redis caching (~45% read-overhead reduction, <20ms p99), and Socket.IO (1,000+ concurrent displays), plus backend services for Netapps (ISP Management SaaS) integrating MikroTik and FreeRADIUS.",
				Achievements: []domain.ExperienceAchievement{
					{
						Number:      "01.",
						Title:       "Nonton+ V2 Multi-Tenant IPTV",
						Metric:      "NestJS & MongoDB",
						Description: "Architected and engineered the core multi-tenant backend from scratch using NestJS and MongoDB, serving hotel clients with strict tenant-level data isolation.",
					},
					{
						Number:      "02.",
						Title:       "Query & Cache Optimization",
						Metric:      "<20ms p99 • ~45%",
						Description: "Reduced database read-overhead by ~45% and slashed p99 response times to <20ms by implementing high-performance Redis caching layers and connection pooling.",
					},
					{
						Number:      "03.",
						Title:       "Bidirectional Real-Time Telemetry",
						Metric:      "1,000+ Displays",
						Description: "Implemented low-latency bidirectional real-time telemetry and device communication protocols using Socket.IO, maintaining stable persistent connections across 1,000+ concurrent hotel room displays.",
					},
					{
						Number:      "04.",
						Title:       "Netapps ISP Management SaaS",
						Metric:      "MikroTik & RADIUS",
						Description: "Engineered backend services for Netapps (ISP Management SaaS), integrating MikroTik/RADIUS for automated subscriber provisioning and scheduled invoice billing workers with 429 rate-limit retry backoff.",
					},
				},
				TechStack: []string{"NestJS", "Node.js", "MongoDB", "Redis", "Socket.IO", "MikroTik", "FreeRADIUS", "MinIO", "Grafana", "Loki", "Docker"},
				SortOrder: 1,
			},
			{
				RoleTitle:      "Backend Developer Intern",
				CompanyName:    "PT. Semua Aplikasi Indonesia",
				CompanyTagline: "Nonton+ Hospital (V1) — Inpatient Survey & Emergency Nurse-Call",
				EmploymentType: "Internship",
				Location:       "Denpasar, Bali",
				StartDate:      "Feb 2025",
				EndDate:        "Jun 2025",
				IsActive:       false,
				CoreFocus:      "Developed backend RESTful APIs for inpatient survey modules and real-time emergency nurse-call features on the Nonton+ Hospital application using Node.js and Socket.IO.",
				Achievements: []domain.ExperienceAchievement{
					{
						Number:      "01.",
						Title:       "Inpatient Survey & Nurse-Call APIs",
						Metric:      "Node.js & Socket.IO",
						Description: "Developed backend RESTful APIs for inpatient survey modules and real-time emergency nurse-call features on the Nonton+ Hospital application.",
					},
					{
						Number:      "02.",
						Title:       "Telemetry & Socket Reliability",
						Metric:      "Cross-Team Testing",
						Description: "Collaborated with cross-functional teams to test socket connection reliability and telemetry payload parsing across hospital room devices.",
					},
				},
				TechStack: []string{"Node.js", "Socket.IO", "RESTful APIs", "JSON Telemetry"},
				SortOrder: 2,
			},
			{
				RoleTitle:      "Software Engineer Intern",
				CompanyName:    "CV. Natusi",
				CompanyTagline: "RSUD Dr. Wahidin Sudiro Husodo — Emergency Room (IGD) Web System",
				EmploymentType: "Internship",
				Location:       "Mojokerto, Jawa Timur",
				StartDate:      "Jun 2024",
				EndDate:        "Aug 2024",
				IsActive:       false,
				CoreFocus:      "Developed the digital medication and fluid administration tracking module for the emergency room (IGD) website of RSUD Dr. Wahidin Sudiro Husodo using Laravel and MySQL, cutting manual documentation time by ~30%.",
				Achievements: []domain.ExperienceAchievement{
					{
						Number:      "01.",
						Title:       "IGD Medication & Fluid Module",
						Metric:      "Laravel & MySQL",
						Description: "Developed the digital medication and fluid administration tracking module for the emergency room (IGD) website of RSUD Dr. Wahidin Sudiro Husodo.",
					},
					{
						Number:      "02.",
						Title:       "Clinical Workflow Efficiency",
						Metric:      "~30% Time Saved",
						Description: "Streamlined clinical data entry workflows, reducing manual documentation time for medical personnel by ~30% and eliminating manual transcription errors.",
					},
				},
				TechStack: []string{"PHP", "Laravel", "MySQL", "HTML/CSS", "JavaScript"},
				SortOrder: 3,
			},
			{
				RoleTitle:      "Backend Developer Intern",
				CompanyName:    "PT. Anekapay Teknologi Indonesia",
				CompanyTagline: "E-Commerce Catalog Extraction & Payment Workflows",
				EmploymentType: "Internship",
				Location:       "Kediri, Jawa Timur",
				StartDate:      "Jul 2020",
				EndDate:        "Sep 2020",
				IsActive:       false,
				CoreFocus:      "Developed a concurrent web scraper using Go (Golang) to extract product catalogs, pricing, and merchant data from e-commerce platforms and processed JSON pipelines for downstream payment workflows.",
				Achievements: []domain.ExperienceAchievement{
					{
						Number:      "01.",
						Title:       "Concurrent E-Commerce Scraper",
						Metric:      "Go (Golang)",
						Description: "Developed a concurrent web scraper using Go (Golang) to extract product catalogs, pricing, and merchant data from e-commerce platforms.",
					},
					{
						Number:      "02.",
						Title:       "JSON Payment Data Pipelines",
						Metric:      "JSON Pipelines",
						Description: "Structured and parsed raw JSON marketplace data pipelines for downstream payment and commerce workflows.",
					},
				},
				TechStack: []string{"Go (Golang)", "HTTP Client", "JSON Parsing", "RESTful APIs"},
				SortOrder: 4,
			},
		}
		for _, exp := range experiences {
			if err := expRepo.Create(ctx, &exp); err != nil {
				return fmt.Errorf("seed experience: %w", err)
			}
		}
	}

	// 6. Check and seed Credentials
	var credCount int
	err = db.QueryRowContext(ctx, "SELECT COUNT(*) FROM credentials").Scan(&credCount)
	if err != nil {
		return fmt.Errorf("check credentials count: %w", err)
	}

	credRepo := NewCredentialRepository(db)
	if credCount == 0 {
		creds := []domain.Credential{
			{
				Title:           "D3 Informatics Management (Manajemen Informatika)",
				Issuer:          "Politeknik Negeri Malang (Polinema)",
				CredentialID:    "POLINEMA-D3-2025",
				VerificationURL: "https://www.polinema.ac.id",
				IssueDate:       "2025",
				SortOrder:       1,
			},
			{
				Title:           "Software Engineering (Rekayasa Perangkat Lunak)",
				Issuer:          "SMK Telkom Malang",
				CredentialID:    "SMKTELKOM-RPL-2022",
				VerificationURL: "https://smktelkom-mlg.sch.id",
				IssueDate:       "2022",
				SortOrder:       2,
			},
		}
		for _, c := range creds {
			if err := credRepo.Create(ctx, &c); err != nil {
				return fmt.Errorf("seed credential: %w", err)
			}
		}
	}

	var hasUT bool
	err = db.QueryRowContext(ctx, "SELECT EXISTS(SELECT 1 FROM credentials WHERE credential_id = 'UT-S1-SI-2026' OR LOWER(issuer) LIKE '%universitas terbuka%')").Scan(&hasUT)
	if err != nil {
		return fmt.Errorf("check UT credential: %w", err)
	}
	if !hasUT {
		if _, err := db.ExecContext(ctx, "UPDATE credentials SET sort_order = sort_order + 1"); err != nil {
			return fmt.Errorf("shift credential sort_order: %w", err)
		}
		ut := domain.Credential{
			Title:           "Bachelor's Degree in Information Systems",
			Issuer:          "Universitas Terbuka • Indonesia (Online Study)",
			CredentialID:    "UT-S1-SI-2026",
			VerificationURL: "https://www.ut.ac.id",
			IssueDate:       "Sep 2026 – Present",
			SortOrder:       1,
		}
		if err := credRepo.Create(ctx, &ut); err != nil {
			return fmt.Errorf("seed UT credential: %w", err)
		}
	}

	return nil
}
