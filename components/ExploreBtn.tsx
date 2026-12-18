'use client'

import Image from "next/image"
import posthog from "posthog-js"

const ExploreBtn = () => {
  return (
    <button type="button" id="explore-btn" className="mt-7 mx-auto" onClick={() => {
      posthog.capture('chat_sent')
      console.log("Explore clicked")}}>
      <a href="#events">
      Explore Now
      <Image src="/icons/arrow-down.svg" alt="arrow-down" width={24} height={24}></Image>
    </a>
    </button>
  )
}

export default ExploreBtn
