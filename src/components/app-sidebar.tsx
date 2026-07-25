"use client";

import { BotIcon, LogOutIcon, LanguagesIcon, LayoutDashboardIcon, BuildingIcon, UsersIcon, SettingsIcon } from "lucide-react";
import { signOut } from "next-auth/react";
import {
	Sidebar,
	SidebarContent,
	SidebarFooter,
	SidebarGroup,
	SidebarGroupLabel,
	SidebarHeader,
	SidebarMenu,
	SidebarMenuButton,
	SidebarMenuItem,
} from "@/components/ui/sidebar";
import { NavUser } from "@/components/nav-user";
import { useTranslation } from "@/context/language-context";
import { usePathname } from "next/navigation";

export function AppSidebar() {
	const { t, toggleLanguage, locale } = useTranslation();
	const pathname = usePathname();

	const navItems = [
		{
			title: t("nav.overview"),
			url: "/",
			icon: <LayoutDashboardIcon className="h-4 w-4" />,
			isActive: pathname === "/",
		},
		{
			title: t("nav.properties"),
			url: "/properties",
			icon: <BuildingIcon className="h-4 w-4" />,
			isActive: pathname.startsWith("/properties"),
		},
		{
			title: t("nav.clients"),
			url: "/clients",
			icon: <UsersIcon className="h-4 w-4" />,
			isActive: pathname.startsWith("/clients"),
		},
	];

	const adminItems = [
		{
			title: t("nav.settings"),
			url: "/settings",
			icon: <SettingsIcon className="h-4 w-4" />,
			isActive: pathname.startsWith("/settings"),
		},
	];

	return (
		<Sidebar
			className="static min-h-full *:data-[slot=sidebar-inner]:bg-background"
			collapsible="offcanvas"
			variant="sidebar"
		>
			<SidebarHeader className="relative h-14 justify-center px-2 py-0">
				<a
					className="rounded-lg flex h-10 w-max items-center justify-center px-3 hover:bg-muted dark:hover:bg-muted/50"
					href="/"
				>
					<BotIcon className="mr-2 rtl:ml-2 rtl:mr-0 h-5 w-5 text-primary" />
					<span className="font-serif font-medium text-lg tracking-tight">{t("brand.name")}</span>
				</a>
			</SidebarHeader>

			<SidebarContent>
				{/* Product Group */}
				<SidebarGroup>
					<SidebarGroupLabel className="font-normal">
						{t("nav.product")}
					</SidebarGroupLabel>
					<SidebarMenu>
						{navItems.map((item) => (
							<SidebarMenuItem key={item.url}>
								<SidebarMenuButton isActive={item.isActive} tooltip={item.title} render={<a href={item.url} />}>
									{item.icon}
									<span>{item.title}</span>
								</SidebarMenuButton>
							</SidebarMenuItem>
						))}
					</SidebarMenu>
				</SidebarGroup>

				{/* Administration Group */}
				<SidebarGroup>
					<SidebarGroupLabel className="font-normal">
						{t("nav.administration")}
					</SidebarGroupLabel>
					<SidebarMenu>
						{adminItems.map((item) => (
							<SidebarMenuItem key={item.url}>
								<SidebarMenuButton isActive={item.isActive} tooltip={item.title} render={<a href={item.url} />}>
									{item.icon}
									<span>{item.title}</span>
								</SidebarMenuButton>
							</SidebarMenuItem>
						))}
					</SidebarMenu>
				</SidebarGroup>
			</SidebarContent>

			<SidebarFooter className="gap-0 p-0">
				{/* Language Switcher */}
				<SidebarMenu className="border-t p-2">
					<SidebarMenuItem>
						<SidebarMenuButton
							className="w-full justify-start cursor-pointer hover:bg-muted"
							onClick={toggleLanguage}
						>
							<LanguagesIcon className="mr-2 rtl:ml-2 rtl:mr-0 h-4 w-4 text-primary" />
							<span className="font-medium text-sm">
								{locale === "en" ? "العربية (AR)" : "English (EN)"}
							</span>
						</SidebarMenuButton>
					</SidebarMenuItem>
				</SidebarMenu>

				<NavUser />

				{/* Logout Button */}
				<SidebarMenu className="border-t p-2">
					<SidebarMenuItem>
						<SidebarMenuButton
							className="text-destructive hover:bg-destructive/10 hover:text-destructive w-full cursor-pointer"
							onClick={() => signOut({ callbackUrl: "/login" })}
						>
							<LogOutIcon className="mr-2 rtl:ml-2 rtl:mr-0 h-4 w-4" />
							<span>{t("nav.logout")}</span>
						</SidebarMenuButton>
					</SidebarMenuItem>
				</SidebarMenu>
			</SidebarFooter>
		</Sidebar>
	);
}
