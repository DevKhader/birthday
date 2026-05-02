"use client"

import { useState } from "react"

export default function MessageScreen() {
    const [opened, setOpened] = useState(false)

    return (
        <div className="bg-[#fff8fc] p-7 rounded-[60px] drop-shadow-2xl min-w-48 w-full max-w-110 relative flex flex-col items-center gap-4 my-10">
            <div
                className="text-center">
                <h2
                    className="text-2xl md:text-3xl font-semibold text-primary text-center"
                >
                    A Special Message
                </h2>

                <p className="text-primary/70 text-sm">
                    Tap to open
                </p>
            </div>

            <div
                onClick={() => setOpened(!opened)}
                className={`card  relative h-71.25 w-full rounded-[40px] overflow-hidden shadow-inner cursor-pointer transition-all bg-linear-to-b from-white/80 to-pink-200 flex items-center justify-center max-w-71.25`}
            >
                <div className={`cover ${opened ? "opacity-0" : "opacity-100"} pointer-events-none z-10 bg-[#ffedea]!`} />

                <div className="relative px-6 h-56 overflow-y-auto text-foreground">
                    Happy 3rd Birthday, Khansa Gora Bachha! 🎂💖 Even though you’re still too little to read this, you bring so much happiness into our lives with your cute smile, tiny giggles, and adorable mischief — honestly, even when you’re naughty, it’s just too cute! Watching you grow has been such a joy, and you make everything brighter just by being you. To her amazing parents Khabeer Bhaiya and Tayyaba Bhabhi, you’re doing a wonderful job raising such a sweet and happy child — it truly shows. Wishing your family many more beautiful moments together. Lots and lots of love 💕 Happy Birthday, my sweet little princess Khansa! 🎉🎈
                </div>
            </div>
        </div>
    )
}
