// app/components/NavbarComp.tsx
"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { CATEGORIES } from "@/components/data/categories";

export default function NavbarComp() {
    const pathname = usePathname();

    const isActive = (href: string) =>
        pathname === href
            ? "text-primary font-semibold after:absolute after:-bottom-2 after:left-0 after:h-0.5 after:w-full after:rounded-full after:bg-primary"
            : "opacity-80 hover:opacity-100 hover:text-primary transition-colors";

    return (
        <header className="shadow-lg sticky top-0 z-50 bg-base-100/70 backdrop-blur supports-[backdrop-filter]:bg-base-100/60 border-b border-base-200/60">
            <div className="navbar container mx-auto w-[92%] py-2">
                {/* START */}
                <div className="navbar-start">
                    {/* Mobile menu */}
                    <div className="dropdown">
                        <div
                            tabIndex={0}
                            role="button"
                            aria-label="Open menu"
                            className="btn btn-ghost lg:hidden rounded-xl hover:bg-base-200/60 active:scale-[0.98] transition-all"
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-5 w-5"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                            </svg>
                        </div>

                        <ul
                            tabIndex={0}
                            className="menu menu-sm dropdown-content mt-3 p-2 gap-1 shadow-lg bg-base-100 rounded-2xl w-72 ring-1 ring-base-200/60"
                        >
                            <li>
                                <Link href="/" className="font-medium rounded-lg hover:bg-base-200/60">Home</Link>
                            </li>

                            <li>
                                <details>
                                    <summary className="rounded-lg hover:bg-base-200/60">Categories</summary>
                                    <ul className="p-2 max-h-72 overflow-auto rounded-xl bg-base-100/80 ring-1 ring-base-200/60">
                                        {CATEGORIES.map((category) => (
                                            <li key={category.id}>
                                                <Link className="rounded-lg hover:bg-base-200/60" href={`/category/${category.id}`}>
                                                    {category.name}
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>
                                </details>
                            </li>

                            <li>
                                <Link href="/about" className="rounded-lg hover:bg-base-200/60">About</Link>
                            </li>
                        </ul>
                    </div>

                    {/* Brand */}
                    <Link
                        href="/"
                        className="btn btn-ghost text-xl normal-case px-2 md:px-3 rounded-xl hover:bg-transparent"
                    >
                        <span className="font-extrabold tracking-tight">
                            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Quizzy</span>
                        </span>
                    </Link>
                </div>

                {/* CENTER (desktop) */}
                <div className="navbar-center hidden lg:flex">
                    <ul className="menu menu-horizontal px-1 gap-1">
                        <li className="relative">
                            <Link href="/" className={`rounded-xl px-3 py-2 ${isActive("/")}`}>Home</Link>
                        </li>

                        <li>
                            <details className="rounded-xl">
                                <summary className="rounded-xl px-3 py-2 hover:bg-base-200/60 transition-colors">Categories</summary>
                                <ul className="p-2 max-h-80 overflow-auto rounded-2xl bg-base-100/90 shadow-lg ring-1 ring-base-200/60">
                                    {CATEGORIES.map((cat) => (
                                        <li key={cat.id}>
                                            <Link className="rounded-lg px-3 py-2 hover:bg-base-200/60" href={`/category/${cat.id}`}>
                                                {cat.name}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </details>
                        </li>

                        <li className="relative">
                            <Link href="/about" className={`rounded-xl px-3 py-2 ${isActive("/about")}`}>About</Link>
                        </li>
                    </ul>
                </div>

                {/* END */}
                <div className="navbar-end gap-2">
                    {/* Theme toggle */}
                    <label
                        className="swap swap-rotate btn btn-ghost rounded-xl hover:bg-base-200/60 active:scale-[0.98] transition-all"
                        aria-label="Toggle theme"
                    >
                        <input type="checkbox" className="theme-controller" value="dark" />
                        {/* sun */}
                        {/* sun */}
                        <svg
                            className="swap-off h-5 w-5"
                            xmlns="http://www.w3.org/2000/svg"
                            fill="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                fillRule="evenodd"
                                d="M12 4.5a1 1 0 0 1 1-1h.25a1 1 0 1 1 0 2H13a1 1 0 0 1-1-1zm6.364 2.136a1 1 0 0 1 1.414 0l.177.177a1 1 0 1 1-1.414 1.414l-.177-.177a1 1 0 0 1 0-1.414zM19.5 11a1 1 0 0 1 1 1v.25a1 1 0 1 1-2 0V12a1 1 0 0 1 1-1zm-2.136 6.364a1 1 0 0 1 0 1.414l-.177.177a1 1 0 1 1-1.414-1.414l.177-.177a1 1 0 0 1 1.414 0zM12 19.5a1 1 0 0 1 1 1v.25a1 1 0 1 1-2 0V20.5a1 1 0 0 1 1-1zm-6.364-2.136a1 1 0 0 1 0 1.414l-.177.177a1 1 0 1 1-1.414-1.414l.177-.177a1 1 0 0 1 1.414 0zM4.5 13a1 1 0 0 1-1-1v-.25a1 1 0 1 1 2 0V12a1 1 0 0 1-1 1zm2.136-6.364a1 1 0 0 1-1.414 0l-.177-.177a1 1 0 1 1 1.414-1.414l.177.177a1 1 0 0 1 0 1.414zM12 7.5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9z"
                                clipRule="evenodd"
                            />
                        </svg>

                        {/* moon */}
                        <svg className="swap-on h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M21 12.79A9 9 0 1111.21 3a7 7 0 109.79 9.79z" />
                        </svg>
                    </label>

                    {/* CTA */}
                    <Link
                        href="/category/9"
                        className="btn btn-primary rounded-xl px-4 h-10 min-h-10 shadow-md hover:shadow-lg active:scale-[0.98] transition-all"
                    >
                        Play
                    </Link>
                </div>
            </div>
        </header>
    );
}
