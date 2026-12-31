"use client";
import { motion } from "framer-motion";

// Animated drawings of what students build in each module.
// They play when scrolled into view and are hidden from screen readers.

const NAVY = "#0f1424";
const RED = "#f41f11";
const EASE = [0.22, 1, 0.36, 1];

const pop = (delay, y = 22) => ({
    variants: {
        hidden: { opacity: 0, y },
        show: { opacity: 1, y: 0, transition: { duration: 0.6, delay, ease: EASE } },
    },
});

function Scene({ children }) {
    return (
        <motion.svg
            viewBox="0 0 560 330"
            aria-hidden="true"
            className="block w-full h-auto overflow-visible"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.4 }}
        >
            {children}
        </motion.svg>
    );
}

// Module 1: the same website put together on a desktop and a phone
export function WebsiteVisual() {
    return (
        <Scene>
            <motion.g {...pop(0)}>
                <rect x="10" y="10" width="470" height="300" rx="16" fill="#fff" />
                <path d="M10 44V26a16 16 0 0 1 16-16h438a16 16 0 0 1 16 16v18z" fill="#e4e7ee" />
                <circle cx="32" cy="27" r="5" fill={RED} />
                <circle cx="49" cy="27" r="5" fill="#f5b52e" />
                <circle cx="66" cy="27" r="5" fill="#2fb765" />
                <rect x="92" y="19" width="240" height="16" rx="8" fill="#fff" />
            </motion.g>
            <motion.g {...pop(0.35)}>
                <rect x="34" y="60" width="52" height="12" rx="6" fill={RED} />
                {[300, 346, 392].map((x) => (
                    <rect key={x} x={x} y="62" width="34" height="8" rx="4" fill="#c5cad6" />
                ))}
            </motion.g>
            <motion.g {...pop(0.55)}>
                <rect x="34" y="98" width="180" height="16" rx="8" fill={NAVY} />
                <rect x="34" y="122" width="132" height="16" rx="8" fill={NAVY} />
                <rect x="34" y="152" width="166" height="7" rx="3.5" fill="#c5cad6" />
                <rect x="34" y="166" width="140" height="7" rx="3.5" fill="#c5cad6" />
            </motion.g>
            <motion.rect {...pop(0.75)} x="34" y="186" width="84" height="24" rx="12" fill={RED} />
            <motion.g {...pop(0.9)}>
                <rect x="238" y="92" width="220" height="120" rx="12" fill="#ffd9d4" />
                <circle cx="418" cy="122" r="14" fill="#fff" />
                <path d="M238 200l62-58 44 38 34-26 80 46a12 12 0 0 1-12 12H250a12 12 0 0 1-12-12z" fill={RED} />
            </motion.g>
            {[34, 180, 326].map((x, i) => (
                <motion.g key={x} {...pop(1.1 + i * 0.12)}>
                    <rect x={x} y="230" width="132" height="62" rx="10" fill="#eef0f4" />
                    <rect x={x + 12} y="243" width="22" height="22" rx="6" fill={i === 1 ? RED : NAVY} />
                    <rect x={x + 44} y="246" width="70" height="7" rx="3.5" fill="#aeb5c4" />
                    <rect x={x + 44} y="259" width="50" height="7" rx="3.5" fill="#c5cad6" />
                </motion.g>
            ))}
            <motion.g {...pop(1.55, 60)}>
                <rect x="428" y="96" width="122" height="228" rx="22" fill={NAVY} stroke="#fff" strokeWidth="3" />
                <rect x="437" y="105" width="104" height="210" rx="14" fill="#fff" />
                <rect x="448" y="118" width="30" height="8" rx="4" fill={RED} />
                <path d="M518 118h13M518 125h13" stroke={NAVY} strokeWidth="2.5" strokeLinecap="round" />
                <rect x="448" y="138" width="82" height="50" rx="8" fill="#ffd9d4" />
                <path d="M448 182l24-24 18 16 13-10 27 18a6 6 0 0 1-6 6h-70a6 6 0 0 1-6-6z" fill={RED} />
                <rect x="448" y="200" width="78" height="9" rx="4.5" fill={NAVY} />
                <rect x="448" y="214" width="56" height="9" rx="4.5" fill={NAVY} />
                <rect x="448" y="232" width="82" height="18" rx="9" fill={RED} />
                <rect x="448" y="260" width="82" height="19" rx="6" fill="#eef0f4" />
                <rect x="448" y="284" width="82" height="19" rx="6" fill="#eef0f4" />
            </motion.g>
        </Scene>
    );
}

const Packet = ({ from, to, y, color, delay }) => (
    <motion.circle
        r="6"
        cy={y}
        cx={from}
        fill={color}
        initial={{ x: 0, opacity: 0 }}
        animate={{ x: [0, to - from], opacity: [0, 1, 1, 0] }}
        transition={{ duration: 1.5, delay, repeat: Infinity, repeatDelay: 1.1, ease: "easeInOut" }}
    />
);

// Module 2: data travelling between the three parts of a web application
export function DataFlowVisual() {
    const label = { textAnchor: "middle", fontSize: 19, fontWeight: 700, fill: NAVY };
    return (
        <Scene>
            <motion.g {...pop(0.5, 0)} stroke="#b9bfcc" strokeWidth="2.5" strokeDasharray="2 8" strokeLinecap="round">
                <path d="M150 138H220M150 166H220M340 138H410M340 166H410" />
            </motion.g>
            <Packet from={150} to={220} y={138} color={RED} delay={1} />
            <Packet from={340} to={410} y={138} color={RED} delay={1.7} />
            <Packet from={410} to={340} y={166} color={NAVY} delay={2.4} />
            <Packet from={220} to={150} y={166} color={NAVY} delay={3.1} />

            <motion.g {...pop(0)}>
                <rect x="6" y="84" width="136" height="136" rx="20" fill="#fff" />
                <rect x="24" y="104" width="100" height="96" rx="10" fill="#eef0f4" />
                <path d="M24 122v-8a10 10 0 0 1 10-10h80a10 10 0 0 1 10 10v8z" fill={NAVY} />
                <rect x="36" y="134" width="50" height="8" rx="4" fill={NAVY} />
                <rect x="36" y="149" width="76" height="14" rx="5" fill="#fff" />
                <rect x="36" y="172" width="44" height="16" rx="8" fill={RED} />
                <text x="74" y="256" {...label}>Frontend</text>
            </motion.g>
            <motion.g {...pop(0.2)}>
                <rect x="212" y="66" width="136" height="172" rx="20" fill={NAVY} />
                {[88, 134, 180].map((y, i) => (
                    <g key={y}>
                        <rect x="230" y={y} width="100" height="36" rx="9" fill="#2a3148" />
                        <motion.circle
                            cx="247"
                            cy={y + 18}
                            r="5"
                            fill={i === 1 ? "#ff4437" : "#4ade80"}
                            animate={{ opacity: [1, 0.35, 1] }}
                            transition={{ duration: 1.8, delay: i * 0.4, repeat: Infinity }}
                        />
                        <rect x="264" y={y + 14} width="50" height="8" rx="4" fill="#6b7490" />
                    </g>
                ))}
                <text x="280" y="274" {...label}>Backend</text>
            </motion.g>
            <motion.g {...pop(0.4)}>
                <rect x="418" y="84" width="136" height="136" rx="20" fill="#fff" />
                <path d="M444 118v68c0 9 19 16 42 16s42-7 42-16v-68z" fill={RED} />
                <ellipse cx="486" cy="118" rx="42" ry="15" fill="#ff7a70" />
                <path d="M444 141c0 9 19 16 42 16s42-7 42-16M444 164c0 9 19 16 42 16s42-7 42-16" fill="none" stroke="#fff" strokeWidth="3" />
                <text x="486" y="256" {...label}>Database</text>
            </motion.g>
        </Scene>
    );
}

// Module 3: a SaaS product coming to life
export function ProductVisual() {
    return (
        <Scene>
            <motion.g {...pop(0)}>
                <rect x="10" y="10" width="500" height="296" rx="18" fill="#fff" />
                <path d="M10 28a18 18 0 0 1 18-18h54v296H28a18 18 0 0 1-18-18z" fill={NAVY} />
                <rect x="32" y="30" width="28" height="28" rx="8" fill={RED} />
                {[84, 116, 148, 180].map((y, i) => (
                    <rect key={y} x="30" y={y} width="32" height="10" rx="5" fill={i ? "#475069" : "#fff"} />
                ))}
            </motion.g>
            <motion.g {...pop(0.3)}>
                <rect x="104" y="32" width="120" height="14" rx="7" fill={NAVY} />
                <circle cx="478" cy="39" r="12" fill="#ffd9d4" />
                <circle cx="478" cy="36" r="4" fill={RED} />
                <path d="M470 46a8 6 0 0 1 16 0z" fill={RED} />
            </motion.g>
            <motion.g {...pop(0.45)}>
                <rect x="104" y="66" width="386" height="122" rx="12" fill="#f1f3f7" />
                <path d="M120 96H474M120 127H474M120 158H474" stroke="#dde1e9" strokeWidth="2" />
            </motion.g>
            <motion.path
                d="M122 164C152 158 164 134 194 138S238 152 266 128S316 122 344 106S404 112 470 82"
                fill="none"
                stroke={RED}
                strokeWidth="5"
                strokeLinecap="round"
                variants={{
                    hidden: { pathLength: 0, opacity: 0 },
                    show: { pathLength: 1, opacity: 1, transition: { duration: 1.4, delay: 0.8, ease: "easeInOut" } },
                }}
            />
            <motion.circle {...pop(2.1, 0)} cx="470" cy="82" r="9" fill={RED} stroke="#fff" strokeWidth="4" />
            <motion.g {...pop(0.65)}>
                <rect x="104" y="204" width="184" height="84" rx="12" fill="#f1f3f7" />
                {[226, 250].map((y, i) => (
                    <g key={y}>
                        <circle cx="126" cy={y + 4} r="9" fill={i ? RED : NAVY} />
                        <rect x="144" y={y} width="68" height="8" rx="4" fill="#aeb5c4" />
                        <rect x="238" y={y - 4} width="32" height="16" rx="8" fill={i ? "#c5cad6" : "#2fb765"} />
                        <circle cx={i ? 246 : 262} cy={y + 4} r="6" fill="#fff" />
                    </g>
                ))}
            </motion.g>
            <motion.g {...pop(0.8)}>
                <rect x="304" y="204" width="186" height="84" rx="12" fill="#f1f3f7" />
                {[22, 34, 28, 46, 56].map((h, i) => (
                    <motion.rect
                        key={h}
                        x={322 + i * 32}
                        y={276 - h}
                        width="20"
                        height={h}
                        rx="5"
                        fill={i === 4 ? RED : NAVY}
                        style={{ transformBox: "fill-box", originY: 1 }}
                        variants={{
                            hidden: { scaleY: 0 },
                            show: { scaleY: 1, transition: { duration: 0.6, delay: 1.1 + i * 0.1, ease: EASE } },
                        }}
                    />
                ))}
            </motion.g>
            {/* Launch badge */}
            <motion.g {...pop(2.2, 40)}>
                <circle cx="508" cy="268" r="42" fill={NAVY} stroke="#fff" strokeWidth="5" />
                <g transform="translate(508 268) rotate(45)">
                    <path d="M0-25c10 8 12 20 9 33H-9c-3-13-1-25 9-33z" fill="#fff" />
                    <circle cy="-6" r="4.5" fill={RED} />
                    <path d="M-10-2l-8 12 9-2zM10-2l8 12-9-2z" fill="#aeb5c4" />
                    <path d="M-5 11h10L0 24z" fill="#ff4437" />
                </g>
            </motion.g>
        </Scene>
    );
}
