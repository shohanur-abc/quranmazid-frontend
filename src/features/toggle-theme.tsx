"use client"

import { useCallback, useRef, useSyncExternalStore } from "react"
import { flushSync } from "react-dom"

import { cn } from "@/lib/utils"
import { Moon, Sun } from "lucide-react"
import { Button } from "../components/ui/button"
import { useUserPreferencesStore } from "@/store/user-preferences.store"

interface ToggleThemeProps extends React.ComponentPropsWithoutRef<"button"> {
	duration?: number
}

export const ToggleTheme = ({
	className,
	duration = 1000,
	...props
}: ToggleThemeProps) => {
	const { theme, setTheme } = { theme: useUserPreferencesStore(s => s.theme), setTheme: useUserPreferencesStore(s => s.setTheme) }
	const buttonRef = useRef<HTMLButtonElement>(null)
	const mounted = useSyncExternalStore(
		() => () => { },
		() => true,
		() => false
	)
	const isDark = theme === "dark"

	const toggleTheme = useCallback(() => {
		const button = buttonRef.current
		if (!button) return

		const { top, left, width, height } = button.getBoundingClientRect()
		const x = left + width / 2
		const y = top + height / 2
		const viewportWidth = window.visualViewport?.width ?? window.innerWidth
		const viewportHeight = window.visualViewport?.height ?? window.innerHeight
		const maxRadius = Math.hypot(
			Math.max(x, viewportWidth - x),
			Math.max(y, viewportHeight - y)
		)

		const applyTheme = () => {
			const newTheme = isDark ? "light" : "dark"
			setTheme(newTheme)
		}

		if (typeof document.startViewTransition !== "function") {
			applyTheme()
			return
		}

		const transition = document.startViewTransition(() => {
			flushSync(applyTheme)
		})

		const ready = transition?.ready
		if (ready && typeof ready.then === "function") {
			ready.then(() => {
				document.documentElement.animate(
					{
						clipPath: [
							`circle(0px at ${x}px ${y}px)`,
							`circle(${maxRadius}px at ${x}px ${y}px)`,
						],
					},
					{
						duration,
						easing: "ease-in-out",
						pseudoElement: "::view-transition-new(root)",
					}
				)
			})
		}
	}, [isDark, setTheme, duration])

	return (
		<Button
			type="button"
			ref={buttonRef}
			onClick={toggleTheme}
			className={cn('[&_svg]:text-primary bg-primary/10 hover:bg-primary/20', className)}
			variant='ghost'
			size='icon'
			suppressHydrationWarning
			{...props}

		>
			{mounted ? (isDark ? <Sun /> : <Moon />) : <Moon />}
			<span className="sr-only">Toggle theme</span>
		</Button>
	)
}
