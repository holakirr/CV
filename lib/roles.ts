import type { Cv, Locale, SkillCategory } from "./cv-api";

export const roles = ["frontend", "fullstack", "backend", "lead"] as const;
export type Role = (typeof roles)[number];

export function rolePath(locale: string, role: Role) {
	return role === "frontend" ? `/${locale}` : `/${locale}/${role}`;
}

export const labels = {
	frontend: "Frontend",
	fullstack: "Fullstack",
	backend: "Backend",
	lead: "Tech Lead",
};

const profiles: Record<Role, { headline: string; first: SkillCategory; ru: string; en: string }> = {
	frontend: {
		headline: "Senior Frontend Engineer · React / TypeScript",
		first: "FRONTEND",
		ru: "Разрабатываю интерфейсы для финтеха и электронной коммерции. В Grid Dynamics сократил время первой загрузки с 10 до 2 секунд. В T1 спроектировал переход на микрофронтенды и BFF. Развиваю открытую библиотеку React-компонентов Snow UI.",
		en: "I build payment flows and design systems for fintech and e-commerce. At Grid Dynamics I cut initial load time from 10 seconds to 2. At T1 I led a migration to micro-frontends and a BFF. I also maintain Snow UI, an open-source React component library.",
	},
	fullstack: {
		headline: "Senior Fullstack Engineer · React / Node.js / TypeScript",
		first: "BACKEND",
		ru: "Более четырёх лет разрабатываю серверную часть продуктов на Node.js и NestJS наряду с интерфейсами на React. Самостоятельно запустил сервис подписок, за который заплатили как минимум 150 человек. Реализовал весь путь от оформления заказа на Next.js до повторных списаний и обработки платежей.",
		en: "I have 4+ years of commercial Node.js and NestJS experience alongside React development. I built and run a subscription product that reached 150+ paying customers. I own the full payment flow, from Next.js checkout to recurring billing and webhook processing.",
	},
	backend: {
		headline: "Backend Engineer · Node.js / NestJS / PostgreSQL",
		first: "BACKEND",
		ru: "У меня более четырёх лет коммерческого опыта с Node.js и NestJS. В своём сервисе подписок реализовал регулярные платежи, идемпотентную обработку вебхуков и фоновые задачи на BullMQ. Подписку оплатили 150+ человек. Сам отвечаю за выпуск версий, мониторинг и резервное копирование.",
		en: "I have 4+ years of commercial experience with Node.js and NestJS. I built recurring billing, idempotent webhooks and BullMQ jobs for a subscription service that reached 150+ paying customers. I manage deployments, monitoring and backups.",
	},
	lead: {
		headline: "Tech Lead · Frontend & Fullstack Engineering",
		first: "SOFT",
		ru: "Вёл проекты с командами из 3–5 разработчиков. В Grid Dynamics руководил выпуском общей UI-библиотеки для международного заказчика. В T1 спроектировал переход на микрофронтенды и BFF, который сократил время развёртывания на 20%. Самостоятельно запустил сервис подписок для 150+ платящих клиентов.",
		en: "I led teams of 3–5 engineers and delivered a shared UI library for an international client at Grid Dynamics. At T1 I led a migration to micro-frontends and a BFF that cut deployment time by 20%. I also built and operate a subscription service that reached 150+ paying customers.",
	},
};

export function forRole(cv: Cv, locale: Locale, role: Role): Cv {
	const profile = profiles[role];
	const ru = locale === "ru";
	const projects = cv.projects.map((project) => {
		if (project.name === "VPN Subscription Service")
			return {
				...project,
				description: ru
					? "С мая 2026 года развиваю сервис подписок. Построил API на NestJS, храню данные в PostgreSQL, обрабатываю фоновые задачи через Redis и BullMQ. Настроил CI/CD, мониторинг и почасовые бэкапы. В API более 600 автотестов."
					: "Since May 2026 I have operated a subscription product with a NestJS API, PostgreSQL and Redis-backed BullMQ workers. I set up CI/CD, monitoring and hourly backups. The API has 600+ automated tests.",
			};
		if (project.name === "Snow UI")
			return {
				...project,
				description: ru
					? "Разрабатываю и публикую в npm более 40 React-компонентов. Поддерживаю документацию в Storybook, библиотеку иконок и установку компонентов через реестр shadcn."
					: "I build and publish 40+ React components on npm, maintain Storybook documentation and an icon library, and distribute the components through a shadcn registry.",
			};
		return project;
	});
	if (!projects.some((project) => project.name === "LendLoop"))
		projects.push({
			name: "LendLoop",
			url: "https://lendloop.holakirr.com",
			demoUrl: null,
			repositoryUrl: null,
			featured: true,
			stack: ["TypeScript", "Next.js", "Clerk", "Convex", "n8n"],
			description: ru
				? "Демо сервиса проката инструментов. На Next.js и Convex реализовал защиту от двойного бронирования, проверку прав на сервере и повторную доставку событий в n8n."
				: "A tool-lending demo built with Next.js, Clerk and Convex. I implemented server-side permissions, transactional reservations to prevent double bookings and retryable n8n workflows.",
		});
	const firstProject = role === "frontend" ? "Snow UI" : "VPN Subscription Service";
	return {
		...cv,
		headline: profile.headline,
		experience: cv.experience.map((job) => {
			if (job.company !== "Grid Dynamics") return job;
			if (role === "lead")
				return {
					...job,
					summary: ru
						? "Руководил командой из пяти инженеров. Ежедневно обсуждал требования и технические решения с заказчиками из США на английском."
						: "Led five engineers and worked daily with US clients in English on requirements and engineering decisions.",
					achievements: job.achievements.map((a) =>
						a.description.includes("UI")
							? {
									description: ru
										? "Вместе с командой выпустил общую библиотеку UI-компонентов и обновил зависимости проекта."
										: "Delivered a shared UI library with the team and modernized dependencies across the project.",
								}
							: a
					),
				};
			if (role === "frontend") return job;
			return {
				...job,
				summary: ru
					? "Разрабатывал сервисы на TypeScript и NestJS вместе с интерфейсами. Работал с распределёнными командами и заказчиками из США."
					: "Built TypeScript and NestJS services alongside the UI, working daily with distributed teams and US clients.",
				achievements: job.achievements.map((a) =>
					a.description.includes("NestJS")
						? {
								description: ru
									? "Дорабатывал платёжные интерфейсы интернет-магазина, обрабатывавшего более 1 млн транзакций в день."
									: "Improved payment flows for an e-commerce platform processing over a million transactions per day.",
							}
						: a
				),
			};
		}),

		description: profile[locale],
		skills: [...cv.skills].sort(
			(a, b) => Number(b.category === profile.first) - Number(a.category === profile.first)
		),
		projects: projects.sort(
			(a, b) => Number(b.name === firstProject) - Number(a.name === firstProject)
		),
	};
}
