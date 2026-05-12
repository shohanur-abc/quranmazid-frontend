'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
// import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent } from '@/components/ui/dropdown-menu'; // Uncomment if needed for "Others"

export default function Navbar(props: React.HTMLAttributes<HTMLElement>) {
    return (
        <nav {...props} className="mx-auto flex h-[66px] max-w-[--container-width] items-center justify-end px-4 tablet:justify-between tablet:px-10 desktop:px-0">
            <Link
                href="/"
                className="flex items-center gap-2.5 max-tablet:hidden"
            >
                <svg
                    width="36"
                    height="36"
                    viewBox="0 0 36 36"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <path
                        d="M6.99183 0H29.0082C32.8696 0 36 3.13043 36 6.99183V29.0082C36 32.8696 32.8696 36 29.0082 36H6.99183C3.13043 36 0 32.8696 0 29.0082V6.99183C0 3.13043 3.13043 0 6.99183 0Z"
                        className="fill-primary"
                    />
                    <path
                        d="M26.0687 24.5654V28.2374C26.0688 28.3545 26.0389 28.4696 25.9818 28.5717C25.9247 28.6739 25.8424 28.7597 25.7427 28.821C25.6429 28.8822 25.5292 28.9168 25.4122 28.9215C25.2953 28.9263 25.1791 28.9009 25.0748 28.8479L18 25.2596"
                        stroke="#E2E2E2"
                        strokeWidth="0.782609"
                    />
                    <path
                        d="M9.92969 24.5654V28.2374C9.92957 28.3545 9.95949 28.4696 10.0166 28.5717C10.0737 28.6739 10.156 28.7597 10.2557 28.821C10.3554 28.8822 10.4692 28.9168 10.5861 28.9215C10.7031 28.9263 10.8193 28.9009 10.9236 28.8479L17.9976 25.2596"
                        stroke="#E2E2E2"
                        strokeWidth="0.782609"
                    />
                    <path
                        opacity="0.35"
                        d="M17.5839 24.1444C17.5839 24.3737 17.7733 24.5591 18.0018 24.5591V25.5405L8.60421 23.6114L7.45143 23.3821C7.093 23.3109 6.77034 23.1177 6.53844 22.8353C6.30654 22.5528 6.17975 22.1987 6.17969 21.8333V10.8729C6.17969 9.90245 7.04838 9.16131 8.00708 9.31392L18.001 10.9026V11.884C17.8908 11.8842 17.7852 11.9279 17.7071 12.0056C17.629 12.0833 17.5847 12.1886 17.5839 12.2988V24.1436V24.1444Z"
                        fill="#E2E2E2"
                    />
                    <path
                        opacity="0.35"
                        d="M18.4171 24.1444C18.4171 24.3737 18.2293 24.5591 18 24.5591V25.5405L27.3976 23.6114L28.5503 23.3821C28.9088 23.3109 29.2314 23.1177 29.4633 22.8353C29.6952 22.5528 29.822 22.1987 29.8221 21.8333V10.8729C29.8221 9.90245 28.9534 9.16131 27.9947 9.31392L18 10.9018V11.8832C18.2285 11.8832 18.4171 12.0687 18.4171 12.298V24.1436V24.1444Z"
                        fill="#E2E2E2"
                    />
                    <path
                        d="M17.5806 24.1443C17.5806 24.3736 17.77 24.5591 17.9986 24.5591V25.5405L9.92986 22.0383L8.60099 21.4623C8.29824 21.3311 8.04048 21.1142 7.85944 20.8383C7.6784 20.5624 7.58197 20.2396 7.58203 19.9096V9.37417C7.58187 9.09963 7.64851 8.82918 7.7762 8.58615C7.9039 8.34312 8.08881 8.13482 8.31498 7.97921C8.54116 7.8236 8.8018 7.72536 9.07441 7.69297C9.34703 7.66058 9.62343 7.69501 9.87977 7.7933L17.9986 10.9026V11.884C17.8883 11.884 17.7824 11.9276 17.7041 12.0053C17.6259 12.083 17.5815 12.1885 17.5806 12.2988V24.1436V24.1443Z"
                        fill="white"
                    />
                    <path
                        d="M28.0252 9.37374V9.37397V19.9095C28.0252 20.4269 27.7175 20.8958 27.2417 21.1032C27.2416 21.1033 27.2415 21.1033 27.2413 21.1034L25.9131 21.6791L25.9129 21.6792L18.3913 24.9439V24.8493C18.4568 24.8131 18.517 24.7678 18.5702 24.7147C18.6452 24.6398 18.7048 24.5509 18.7454 24.453C18.786 24.3551 18.8069 24.2501 18.8069 24.1441V12.2986C18.8069 12.0848 18.7219 11.8798 18.5708 11.7286C18.5173 11.6751 18.4571 11.6299 18.3921 11.5938V11.1708L26.2587 8.15774L26.2589 8.15769C26.4559 8.08214 26.6684 8.05567 26.878 8.08056C27.0875 8.10546 27.2879 8.18098 27.4618 8.3006C27.6356 8.42023 27.7778 8.58036 27.876 8.76718C27.974 8.95384 28.0253 9.16251 28.0252 9.37374Z"
                        fill="#E2E2E2"
                        stroke="#E2E2E2"
                        strokeWidth="0.782609"
                    />
                </svg>

                <div className="select-none space-y-[2px] text-left">
                    <p className="text-dark sm-max:text-base mt-[2px] font-sans text-xl font-bold leading-none">
                        Quran Mazid
                    </p>
                    <p className="w-max text-[10px] tracking-tight text-subtitle-color">
                        Read, Study, and Learn The Quran
                    </p>
                </div>
            </Link>

            {/* Desktop Navigation */}
            <ul className="flex items-center gap-4 tablet:gap-6">
                <NavLink href="/">Home</NavLink>
                <NavLink href="/1">Read Quran</NavLink>
                <NavLink href="/countries/bangladesh/prayer-times-pabna">Prayer Time</NavLink>
                <NavLink href="/ramadan">Ramadan 2026</NavLink>

                {/* Others Dropdown Trigger */}
                <button
                    type="button"
                    className="outline-none"
                // You can replace with shadcn DropdownMenuTrigger
                >
                    <li className="flex items-center gap-2 rounded-full px-4 py-1 text-subtitle cursor-pointer text-subtitle-color duration-150 hover:bg-primary-7 hover:text-primary desktop:text-title">
                        <span className="text-subtitle desktop:text-title">Others</span>
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="14"
                            height="11"
                            viewBox="0 0 15 14"
                            fill="none"
                            className="text-subtitle-color"
                        >
                            <path
                                d="M11.8181 5.22095L8.01479 9.02428C7.56562 9.47345 6.83063 9.47345 6.38146 9.02428L2.57812 5.22095"
                                stroke="currentColor"
                                strokeWidth="1.5"
                                strokeMiterlimit="10"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                    </li>
                </button>
            </ul>

            {/* Right Side Actions */}
            <div className="flex items-center gap-4 tablet:gap-6">
                {/* Theme Toggle Button */}
                <Button
                    variant="ghost"
                    size="icon"
                    className="group size-[34px] min-w-[34px] rounded-full bg-primary-7 text-icon-color hover:bg-primary-7/80 active:scale-90 [&>svg]:size-[18px]"
                    aria-label="Toggle theme"
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="1em"
                        height="1em"
                        viewBox="0 0 24 24"
                        className="text-primary"
                    >
                        <path
                            fill="currentColor"
                            d="m14.712 7.596l-2.289-2.288l2.289-2.289L17 5.308zm5 3l-1.289-1.288l1.289-1.289L21 9.308zM12.075 21q-1.888 0-3.543-.713T5.64 18.336t-1.951-2.893t-.714-3.543q0-2.92 1.68-5.265t4.436-3.27q-.104 2.34.717 4.501q.82 2.161 2.48 3.82q1.66 1.66 3.82 2.481t4.502.717q-.92 2.754-3.268 4.435T12.075 21"
                        />
                    </svg>
                </Button>

                {/* Settings Button */}
                <Button
                    variant="ghost"
                    size="icon"
                    className="group size-[34px] min-w-[34px] rounded-full bg-primary-7 text-icon-color hover:bg-primary-7/80 active:scale-90 [&>svg]:size-[18px]"
                    aria-label="Settings"
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="19"
                        height="18"
                        viewBox="0 0 19 18"
                        fill="none"
                        className="text-primary"
                    >
                        <path
                            d="M15.3953 6.91501C14.0378 6.91501 13.4828 5.95501 14.1578 4.77751C14.5478 4.09501 14.3153 3.22501 13.6328 2.83501L12.3353 2.09251C11.7428 1.74001 10.9778 1.95001 10.6253 2.54251L10.5428 2.68501C9.86781 3.86251 8.75781 3.86251 8.07531 2.68501L7.99281 2.54251C7.65531 1.95001 6.89031 1.74001 6.29781 2.09251L5.00031 2.83501C4.31781 3.22501 4.08531 4.10251 4.47531 4.78501C5.15781 5.95501 4.60281 6.91501 3.24531 6.91501C2.46531 6.91501 1.82031 7.55251 1.82031 8.34001V9.66001C1.82031 10.44 2.45781 11.085 3.24531 11.085C4.60281 11.085 5.15781 12.045 4.47531 13.2225C4.08531 13.905 4.31781 14.775 5.00031 15.165L6.29781 15.9075C6.89031 16.26 7.65531 16.05 8.00781 15.4575L8.09031 15.315C8.76531 14.1375 9.87531 14.1375 10.5578 15.315L10.6403 15.4575C10.9928 16.05 11.7578 16.26 12.3503 15.9075L13.6478 15.165C14.3303 14.775 14.5628 13.8975 14.1728 13.2225C13.4903 12.045 14.0453 11.085 15.4028 11.085C16.1828 11.085 16.8278 10.4475 16.8278 9.66001V8.34001C16.8203 7.56001 16.1828 6.91501 15.3953 6.91501ZM9.32031 11.4375C7.97781 11.4375 6.88281 10.3425 6.88281 9.00001C6.88281 7.65751 7.97781 6.56251 9.32031 6.56251C10.6628 6.56251 11.7578 7.65751 11.7578 9.00001C11.7578 10.3425 10.6628 11.4375 9.32031 11.4375Z"
                            fill="currentColor"
                        />
                    </svg>
                </Button>

                {/* Support Us Button */}
                <Link
                    href="https://irdfoundation.com/sadaqa-jaria"
                    target="_blank"
                    className="max-tablet:hidden"
                >
                    <Button className="h-[38px] min-w-[136px] gap-2 rounded-full bg-primary px-2 text-primary-foreground hover:bg-primary/90">
                        <span className="text-base font-medium">Support Us</span>
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="19"
                            height="18"
                            viewBox="0 0 19 18"
                            fill="none"
                        >
                            <path
                                opacity="0.4"
                                d="M15.2153 6.0675C15.2153 6.18 15.2153 6.29251 15.2078 6.39751C14.0603 5.97001 12.7103 6.23251 11.8103 7.04251C11.2028 6.49501 10.4153 6.18751 9.57531 6.18751C7.73031 6.18751 6.23032 7.69501 6.23032 9.55501C6.23032 11.6775 7.29532 13.23 8.31532 14.235C8.23282 14.2275 8.16532 14.2125 8.10532 14.19C6.16282 13.5225 1.82031 10.7625 1.82031 6.0675C1.82031 3.9975 3.48531 2.32501 5.54031 2.32501C6.76281 2.32501 7.84281 2.91 8.51781 3.8175C9.20031 2.91 10.2803 2.32501 11.4953 2.32501C13.5503 2.32501 15.2153 3.9975 15.2153 6.0675Z"
                                fill="currentColor"
                            />
                            <path
                                d="M13.8217 7.1925C13.0192 7.1925 12.2917 7.58251 11.8417 8.18251C11.3917 7.58251 10.6717 7.1925 9.86171 7.1925C8.49671 7.1925 7.38672 8.30251 7.38672 9.68251C7.38672 10.215 7.46922 10.7025 7.61922 11.1525C8.32422 13.38 10.4917 14.7075 11.5642 15.075C11.7142 15.1275 11.9617 15.1275 12.1192 15.075C13.1917 14.7075 15.3592 13.38 16.0642 11.1525C16.2142 10.695 16.2967 10.2075 16.2967 9.68251C16.2967 8.30251 15.1867 7.1925 13.8217 7.1925Z"
                                fill="currentColor"
                            />
                        </svg>
                    </Button>
                </Link>
            </div>
        </nav>
    );
}

/* Reusable Nav Link Component */
function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
    return (
        <Link href={href}>
            <li className="rounded-full px-4 py-1 text-subtitle cursor-pointer text-subtitle-color duration-150 hover:bg-primary-7 hover:text-primary desktop:text-title">
                {children}
            </li>
        </Link>
    );
}